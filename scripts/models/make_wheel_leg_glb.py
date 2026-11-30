"""The RoboCore AI wheel-leg robot as a small web model, with the parts that move as their own nodes.

    /Applications/Blender.app/Contents/MacOS/Blender -b --python <ABSOLUTE>/make_wheel_leg_glb.py -- \
        <fusion export folder> <board.glb> <out.glb> [preview.png]

Sources (outside this repository, on the machine that holds the robot's design):
  - the part export the simulation model is built from: RoboCore_V2/mech/balance_bot/fusion_wl2/urdf_src_r3
    (meshes.json, transforms.json, massprops.json and one STL per part; CAD axes x right, y forward, z up, in mm;
    written from the Fusion document "RoboCore Wheel-Leg Bot v2.1" by fusion_wl2/r3x_urdf_export.py);
  - the simulation's own build log, ../../urdf/build_log_v3.txt beside it: the body lean that keeps the robot
    balanced at each leg angle, and the lean it settles at when parked on its tail skid;
  - the controller board with its real colours: RoboCore_Board_Twin/web/models/board.glb (from the KiCad files).

What it writes (glTF axes: x = the robot's right, y = up, -z = its front; metres):
  body                 frame, deck, battery tray and holder, servos, tail skid; origin at the body's middle on the hip axis
    board              the RoboCore V2 controller, fitted onto the exported board's place
    crank_L, crank_R   the servo-driven links (with the servo horns); origin on the hip axis; turn about local x
    rocker_L, rocker_R the follower links; origin on their frame pivot; turn about local x by the same angle
    shin_L, shin_R     leg plate + motor; origin on the knee (the crank's far pivot). It only translates: the two links
                       are a parallelogram, so the shin keeps its angle while the knee swings round the hip
      wheel_L, wheel_R wheel + tyre; origin on the axle; turn about local x
  A positive angle about x lifts the body (links' far ends go down), as in the simulation model.
  `body` carries the numbers a viewer needs to pose it truthfully (glTF extras): wheel_radius_mm, hip_range_deg,
  balance_leg_deg + balance_pitch_deg (lean by leg angle, + = nose down), park_leg_deg + park_pitch_deg.
"""
import ast, bpy, json, math, os, re, struct, sys
import numpy as np
from mathutils import Matrix, Vector, kdtree

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
if len(ARGS) < 3:
    sys.exit('usage: Blender -b --python make_wheel_leg_glb.py -- <export folder> <board.glb> <out.glb> [preview.png]')
SRC, BOARD, OUT = (os.path.abspath(a) for a in ARGS[:3])
PREVIEW = os.path.abspath(ARGS[3]) if len(ARGS) > 3 else None
SIM_LOG = os.path.normpath(os.path.join(SRC, '..', '..', 'urdf', 'build_log_v3.txt'))

MM = 0.001
BODY_ORIGIN = np.array([0.0, 0.0, 66.0])     # CAD mm: the body's middle at the hip-axis height (the URDF's base_link)
SMOOTH_DEG = 32


def srgb(hex_colour):
    """'#RRGGBB' as the linear RGBA Blender's shader takes."""
    c = [int(hex_colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1.0]


# The finishes of the real parts, read off the Fusion renders (mech/balance_bot/renders/wl_r3rc_*.png).
FINISH = {
    'orange':   dict(colour='#D8791D', rough=0.52, metal=0.0),   # printed PETG: frame and wheels
    'black':    dict(colour='#1C1D20', rough=0.55, metal=0.0),   # printed PETG: deck, tray, tail skid
    'graphite': dict(colour='#34363B', rough=0.50, metal=0.0),   # printed PETG: links and leg plates
    'rubber':   dict(colour='#0F0F10', rough=0.88, metal=0.0),   # TPU tyres
    'red':      dict(colour='#C9201F', rough=0.42, metal=0.0),   # DG01D-E gearmotors
    'servo':    dict(colour='#C4C8CE', rough=0.40, metal=0.0),   # MG90S case (light grey in the Fusion model)
    'white':    dict(colour='#E4E4E2', rough=0.45, metal=0.0),   # servo horns
    'holder':   dict(colour='#141415', rough=0.60, metal=0.0),   # 3 x 18650 holder
    'steel':    dict(colour='#C3C7CC', rough=0.30, metal=1.0),   # bearings and nuts
}
# Part name starts with -> (finish, triangles to keep or None for all). Hidden or tiny parts are thinned hard.
PARTS = [
    ('Frame',                 'orange',   None),
    ('Wheel 80',              'orange',   None),
    ('Deck',                  'black',    None),
    ('Battery tray',          'black',    None),
    ('Skid',                  'black',    None),
    ('Crank',                 'graphite', None),
    ('Rocker',                'graphite', None),
    ('Leg plate',             'graphite', None),
    ('Tyre 80',               'rubber',   None),
    ('Red motor',             'red',      6000),
    ('Assembly Micro Servo',  'servo',    2500),
    ('MG90S Servo Horn',      'white',    700),
    ('Battery holder',        'holder',   2500),
    ('Bearing',               'steel',    480),
    ('Nut',                   'steel',    280),
]
BOARD_PART = 'RoboCore V2'
BOARD_TRIANGLES = 46000
NODE = {'base_link': 'body', 'crank_r': 'crank_R', 'crank_l': 'crank_L', 'rocker_r': 'rocker_R', 'rocker_l': 'rocker_L',
        'shin_r': 'shin_R', 'shin_l': 'shin_L', 'wheel_r': 'wheel_R', 'wheel_l': 'wheel_L'}
PIVOT = {'crank': 'Hip O1 %s (servo, crank)', 'rocker': 'Hip O2 %s (rocker, 683ZZ)',
         'shin': 'Knee K1 %s (leg plate on crank, 683ZZ)', 'wheel': 'Wheel %s (motor shaft)'}


def say(*a):
    print('[wheel-leg]', *a, flush=True)


def read_stl(path):
    """Corner positions of a binary STL, three rows per triangle."""
    with open(path, 'rb') as f:
        f.seek(80)
        n = struct.unpack('<I', f.read(4))[0]
        raw = f.read(n * 50)
    if len(raw) != n * 50:
        sys.exit(f'STOP: {path} is not a binary STL')
    tri = np.frombuffer(raw, dtype=np.dtype([('n', '<f4', (3,)), ('v', '<f4', (3, 3)), ('a', '<u2')]), count=n)
    return tri['v'].reshape(-1, 3).astype(np.float64)


def weld(corners):
    """Shared vertices and triangles from loose corners (STL repeats every corner)."""
    verts, index = np.unique(np.round(corners, 4), axis=0, return_inverse=True)
    faces = index.reshape(-1, 3)
    keep = (faces[:, 0] != faces[:, 1]) & (faces[:, 1] != faces[:, 2]) & (faces[:, 0] != faces[:, 2])
    return verts, faces[keep]


def material(name):
    m = bpy.data.materials.get(name)
    if m:
        return m
    f = FINISH[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    shader = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    shader.inputs['Base Color'].default_value = srgb(f['colour'])
    shader.inputs['Roughness'].default_value = f['rough']
    shader.inputs['Metallic'].default_value = f['metal']
    return m


def select(objects, active):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = active


def triangles(o):
    return sum(len(p.vertices) - 2 for p in o.data.polygons)


def thin(o, target):
    n = triangles(o)
    if not target or n <= target:
        return
    o.modifiers.new('thin', 'DECIMATE').ratio = target / n
    select([o], o)
    bpy.ops.object.modifier_apply(modifier='thin')


def join(objects, name):
    select(objects, objects[0])
    if len(objects) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = name
    o.data.name = name
    return o


def world_points(objects):
    out = []
    for o in objects:
        co = np.empty(len(o.data.vertices) * 3)
        o.data.vertices.foreach_get('co', co)
        m = np.array(o.matrix_world)
        out.append(co.reshape(-1, 3) @ m[:3, :3].T + m[:3, 3])
    return np.vstack(out)


def fit_board(board_pts, place_pts):
    """The quarter turn about the vertical and the shift that lay the board model onto the exported board's place.
    Both are the same board (KiCad), so the right turn fits to a fraction of a millimetre and the others do not."""
    rng = np.random.default_rng(7)
    target = place_pts[rng.choice(len(place_pts), min(len(place_pts), 5000), replace=False)]
    cloud = board_pts[rng.choice(len(board_pts), min(len(board_pts), 60000), replace=False)]
    best = None
    for quarter in range(4):
        a = quarter * math.pi / 2
        rot = np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]])
        p = cloud @ rot.T
        shift = np.append((place_pts[:, :2].min(0) + place_pts[:, :2].max(0)) / 2 - (p[:, :2].min(0) + p[:, :2].max(0)) / 2,
                          place_pts[:, 2].max() - p[:, 2].max())          # middles together, tallest parts level
        tree = kdtree.KDTree(len(p))
        for i, q in enumerate(p):
            tree.insert(q, i)
        tree.balance()
        for _ in range(8):                                                 # slide until the clouds sit on each other
            near = np.array([tree.find(q - shift)[0] for q in target])
            step = np.mean(target - (near + shift), axis=0)
            shift = shift + step
            if np.linalg.norm(step) < 1e-6:
                break
        miss = float(np.mean([tree.find(q - shift)[2] for q in target]))
        say(f'  board turned {quarter * 90:3d} deg: mean miss {miss * 1000:.2f} mm')
        if best is None or miss < best[0]:
            best = (miss, rot, shift)
    return best


# ---------------------------------------------------------------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
man = json.load(open(os.path.join(SRC, 'meshes.json')))
tfs = json.load(open(os.path.join(SRC, 'transforms.json')))
joints = json.load(open(os.path.join(SRC, 'massprops.json')))['joints']

pivot = {'body': BODY_ORIGIN}
for side in 'RL':
    for part, label in PIVOT.items():
        pivot[f'{part}_{side}'] = np.array(joints[label % side]['origin_mm'])
say('pivots (CAD mm):', {k: [round(float(x), 2) for x in v] for k, v in pivot.items()})

groups = {name: [] for name in pivot}
board_place = None
for e in man:
    node = NODE[e['link']]
    corners = read_stl(os.path.join(SRC, e['stl']))
    t = np.array(tfs[e['stl']])
    corners = corners @ t[:3, :3].T + t[:3, 3]                     # part axes -> CAD (mm)
    lo, hi, bb = corners.min(0), corners.max(0), e['bbox_mm']
    # Fusion's box may be a little roomier than the part, never smaller: the part must lie inside it.
    if min(lo[0] - bb[0], bb[1] - hi[0], lo[1] - bb[2], bb[3] - hi[1], lo[2] - bb[4], bb[5] - hi[2]) < -0.6:
        sys.exit(f'STOP: {e["occ"]} does not lie where Fusion says: {lo.round(2)}..{hi.round(2)} against {bb}')
    if e['occ'].startswith(BOARD_PART):
        board_place = corners * MM                                 # replaced by the coloured board model below
        continue
    rule = next((r for r in PARTS if e['occ'].startswith(r[0])), None)
    if not rule:
        sys.exit(f'STOP: no finish is set for the part "{e["occ"]}"')
    verts, faces = weld(corners - pivot[node])
    mesh = bpy.data.meshes.new(e['occ'])
    mesh.from_pydata((verts * MM).tolist(), [], faces.tolist())
    mesh.update()
    o = bpy.data.objects.new(e['occ'], mesh)
    o.location = Vector(pivot[node] * MM)
    scene.collection.objects.link(o)
    mesh.materials.append(material(rule[1]))
    before = triangles(o)
    thin(o, rule[2])
    groups[node].append(o)
    say(f'  {node:9s} {e["occ"][:40]:40s} {before:6d} -> {triangles(o):6d} triangles, {rule[1]}')
if board_place is None:
    sys.exit('STOP: the export has no controller board')

nodes = {name: join(parts, name) for name, parts in groups.items()}

# The controller: the coloured board model, laid onto the exported board's place.
before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=BOARD)
bpy.context.view_layer.update()
imported = [o for o in bpy.data.objects if o not in before]
board_parts = [o for o in imported if o.type == 'MESH']
leftovers = [o.name for o in imported if o.type != 'MESH']   # the model's empty root: names, as joining frees objects
miss, rot, shift = fit_board(world_points(board_parts), board_place)
if miss > 0.0006:
    sys.exit(f'STOP: the board model does not fit the exported board (mean miss {miss * 1000:.2f} mm)')
move = Matrix.Translation(Vector(shift)) @ Matrix(rot.tolist()).to_4x4()
for o in board_parts:
    world = move @ o.matrix_world
    o.parent = None
    o.matrix_world = world
board = join(board_parts, 'board')
for name in leftovers:
    if name in bpy.data.objects:
        bpy.data.objects.remove(bpy.data.objects[name])
select([board], board)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
full = triangles(board)
thin(board, BOARD_TRIANGLES)
# Its origin goes to the body's origin, so the node carries no offset of its own.
board.data.transform(Matrix.Translation(-Vector(BODY_ORIGIN * MM)))
board.location = Vector(BODY_ORIGIN * MM)
say(f'  board: {len(board_parts)} parts, {full} -> {triangles(board)} triangles, {len(board.data.materials)} finishes, fits to {miss * 1000:.2f} mm')

for o in list(nodes.values()):
    select([o], o)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(SMOOTH_DEG))

bpy.context.view_layer.update()
body = nodes['body']
family = {'board': 'body'}
for side in 'RL':
    family.update({f'crank_{side}': 'body', f'rocker_{side}': 'body', f'shin_{side}': 'body', f'wheel_{side}': f'shin_{side}'})
nodes['board'] = board
for child, parent in family.items():
    c, p = nodes[child], nodes[parent]
    c.parent = p
    c.matrix_parent_inverse = p.matrix_world.inverted()
bpy.context.view_layer.update()

# The numbers a viewer needs, from the simulation's own build log.
log = open(SIM_LOG).read()
found = re.search(r'balance pitch by leg angle .*?: (\{.*?\})', log)
park = re.search(r'park settle \(legs (-?[\d.]+) deg.*?body pitch (-?[\d.]+) deg', log)
if not found or not park:
    sys.exit(f'STOP: the balance figures were not found in {SIM_LOG}')
balance = sorted(ast.literal_eval(found.group(1)).items())
tyre = next(e for e in man if e['occ'].startswith('Tyre 80'))
body['wheel_radius_mm'] = round((tyre['bbox_mm'][5] - tyre['bbox_mm'][4]) / 2, 3)
body['hip_range_deg'] = [-40.0, 40.0]
body['balance_leg_deg'] = [float(k) for k, _ in balance]
body['balance_pitch_deg'] = [float(v) for _, v in balance]
body['park_leg_deg'] = float(park.group(1))
body['park_pitch_deg'] = float(park.group(2))
say('extras on body:', {k: (list(body[k]) if hasattr(body[k], '__len__') else body[k]) for k in body.keys()})

total = sum(triangles(o) for o in nodes.values())
select(list(nodes.values()), body)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True, export_apply=True, export_yup=True,
                          export_cameras=False, export_lights=False, export_extras=True,
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
                          export_draco_position_quantization=14, export_draco_normal_quantization=10)
say(f'wrote {OUT}: {total} triangles, {os.path.getsize(OUT) / 1024:.0f} KB')

if PREVIEW:
    # A plain picture to check the build by eye: front-left, a little above.
    cam_data = bpy.data.cameras.new('cam')
    cam_data.lens = 70
    cam = bpy.data.objects.new('cam', cam_data)
    scene.collection.objects.link(cam)
    cam.location = Vector((0.36, 0.42, 0.24))
    aim = Vector((0.0, 0.0, 0.045))
    cam.rotation_euler = (aim - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.camera = cam
    sun_data = bpy.data.lights.new('sun', 'SUN')
    sun_data.energy = 3.0
    sun = bpy.data.objects.new('sun', sun_data)
    sun.rotation_euler = (math.radians(50), 0, math.radians(35))
    scene.collection.objects.link(sun)
    world = bpy.data.worlds.new('world')
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.85, 0.87, 0.9, 1)
    world.node_tree.nodes['Background'].inputs[1].default_value = 1.1
    scene.world = world
    for engine in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT', 'BLENDER_WORKBENCH'):
        try:
            scene.render.engine = engine
            break
        except TypeError:
            continue
    scene.render.resolution_x, scene.render.resolution_y = 1200, 900
    scene.render.filepath = PREVIEW
    bpy.ops.render.render(write_still=True)
    say(f'preview {PREVIEW} ({scene.render.engine})')
