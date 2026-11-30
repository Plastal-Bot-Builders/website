/**
 * The workbench's scroll-linked details (Plastal-Bot pages). One reading of the scroll position per frame drives
 * all of them, and each one is a CSS variable or two written to an element; Workbench.css does the rest. Nothing
 * runs while the page is still.
 *
 *  1. Scroll light: a soft light travels down both edges of the sheet as the page scrolls, with a pointer and a
 *     percentage on the left ruler and a line behind it showing how far you have come (--wb-y in px, --wb-at 0..1).
 *  2. Footer reveal: the footer's columns rise into place, one after another, and fade in as the footer comes into
 *     view (--wb-foot, 0 to 1).
 *  3. Photographs slide inside their frames: each photo moves slower than the page, by about a tenth of the
 *     distance it travels across the window (50 to 80 px each way on a large photo). It slides through its own
 *     spare picture: a cover-fitted photo that is taller than its frame has picture hidden above and below, and
 *     --wb-pan (px) moves that into view. Nothing is enlarged, so nothing is cropped that the page was showing.
 *     A photo with no spare picture stays still. (Enlarging those to make room was tried on 30 Nov 2026 and cut
 *     people off at the edges of a group photo, so it was taken out.) Every screen size (phones were left out at
 *     first; Fred: "The scroll effects don't seem to be happening on mobile"). Not for visitors who turn motion
 *     off.
 *
 * History: the first version of these (30 Nov 2026) moved photos 9 to 18 px and drew an 18 x 2 px mark; Fred's
 * answer was "The effects are not visible". These are the strengths that can be seen at a glance. Photographs are
 * not recoloured: an accent tint was tried and Fred turned it down ("Don't tint the images").
 *
 * Which pictures count as photographs: cover-fitted images at least 220 x 140 px on screen that are not SVG
 * illustrations, not round portraits, and not in the header, the footer or the home hero. An element can opt out
 * with data-no-slide. The technique (script writes one variable, the stylesheet moves the element) is the common
 * one for scroll-linked pictures; see the note on hermes-agent.nousresearch.com in the project memory.
 */

type Photo = {
  img: HTMLImageElement;
  at: number; // where the page aims the picture inside its frame, 0 (top) to 1 (bottom)
};

const SPEED = 0.045; // a photo travels this share of (window height + its own height), each way
const FURTHEST = 80; // px each way, however tall the photo
const LEAST = 10; // px each way: with less spare picture than this the photo is left alone

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const reachFor = (windowHeight: number, boxHeight: number) => Math.min(FURTHEST, SPEED * (windowHeight + boxHeight));

// How much of a cover-fitted picture is hidden above and below its box, in px.
const spareHeight = (img: HTMLImageElement, width: number, height: number) => {
  if (!img.naturalWidth || !img.naturalHeight) return 0;
  const drawn = img.naturalHeight * Math.max(width / img.naturalWidth, height / img.naturalHeight);
  return Math.max(0, drawn - height);
};

export function startWorkbenchScroll(mark: HTMLElement | null): () => void {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const label = mark ? mark.querySelector<HTMLElement>('span') : null;
  let photos: Photo[] = [];
  let frame = 0;
  let quiet = 0;
  let shown = '';

  // ---- which images are photographs
  const consider = (img: HTMLImageElement) => {
    if (img.dataset.wbSlide || !img.complete || !img.naturalWidth) return; // not loaded yet: its load event brings it back
    const no = () => {
      img.dataset.wbSlide = 'no';
    };
    if (/\.svg($|\?)/i.test(img.currentSrc || img.src)) return no();
    if (img.classList.contains('rounded-full') || img.closest('nav, footer, .rounded-full, .wb-hero-stage, [data-no-slide]')) return no();
    const box = img.getBoundingClientRect();
    if (!box.width) return; // hidden for now (the other theme's copy of a picture)
    const style = getComputedStyle(img);
    if (style.objectFit !== 'cover' || box.width < 220 || box.height < 140) return no();

    // Spare picture above and below the frame, counted from where the page aims the picture ("50% 55%").
    const aim = style.objectPosition.split(' ');
    if (aim.length !== 2 || !aim[0].endsWith('%') || !aim[1].endsWith('%')) return no();
    const at = parseFloat(aim[1]) / 100;
    const spare = spareHeight(img, box.width, box.height);
    if (Math.min(spare * at, spare * (1 - at)) < LEAST) return no(); // nothing hidden to slide through
    img.style.setProperty('--wb-ox', aim[0]);
    img.style.setProperty('--wb-oy', aim[1]);
    img.dataset.wbSlide = 'pan';
    photos.push({ img, at });
  };
  const scan = () => {
    document.querySelectorAll<HTMLImageElement>('#main-content img:not([data-wb-slide])').forEach(consider);
  };
  // Put every picture back exactly as the page had it, and forget which ones were looked at. Run on the way in as
  // well as on the way out: the marks live on the page but the list lives here, so a second start (React runs
  // effects twice in development) would otherwise find every photo already marked and have nothing to move.
  const forget = () => {
    document.querySelectorAll<HTMLImageElement>('img[data-wb-slide]').forEach((img) => {
      delete img.dataset.wbSlide;
      ['--wb-pan', '--wb-ox', '--wb-oy'].forEach((name) => img.style.removeProperty(name));
    });
    photos = [];
  };

  // ---- one pass per frame
  const update = () => {
    frame = 0;
    const view = document.querySelector<HTMLElement>('.app-scroll-view');
    const h = window.innerHeight || 1;

    if (mark && view) {
      const travel = view.scrollHeight - view.clientHeight;
      const at = travel > 0 ? clamp(view.scrollTop / travel, 0, 1) : 0;
      mark.style.setProperty('--wb-y', `${Math.round(16 + at * (h - 32))}px`);
      mark.style.setProperty('--wb-at', at.toFixed(4));
      const text = `${Math.round(at * 100)}%`;
      if (label && text !== shown) {
        shown = text;
        label.textContent = text;
      }
    }

    if (!still) {
      const footer = document.querySelector<HTMLElement>('#main-content .site-footer');
      if (footer) {
        // Fully in place once 60% of the window's height of it is showing, or 80% of the footer if it is shorter
        // than that (a short footer on a tall screen would otherwise never finish arriving). Eased, so the columns
        // set off quickly and settle gently.
        const box = footer.getBoundingClientRect();
        const showing = clamp((h - box.top) / Math.min(h * 0.6, box.height * 0.8), 0, 1);
        footer.style.setProperty('--wb-foot', (1 - Math.pow(1 - showing, 1.7)).toFixed(3));
      }
    }

    photos = photos.filter((photo) => photo.img.isConnected);
    if (still) return;
    // Read every position first, then write, so the browser lays the page out once.
    const moves = photos.map((photo) => {
      const box = photo.img.getBoundingClientRect();
      if (!box.height || box.bottom < -200 || box.top > h + 200) return null;
      // -1 when the frame is just above the window, 0 in the middle, +1 just below it
      const where = clamp((box.top + box.height / 2 - h / 2) / ((h + box.height) / 2), -1, 1);
      return { photo, width: box.width, height: box.height, where };
    });
    moves.forEach((move) => {
      if (!move) return;
      const { photo, width, height, where } = move;
      const spare = spareHeight(photo.img, width, height);
      const reach = Math.min(reachFor(h, height), spare * photo.at, spare * (1 - photo.at));
      photo.img.style.setProperty('--wb-pan', `${(-where * reach).toFixed(1)}px`);
    });
  };
  const request = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  // The page scrolls inside the app's own container, and scroll events don't bubble: catch them on the way down.
  const scrolled = () => {
    if (mark) {
      mark.classList.add('wb-scrollmark--live');
      window.clearTimeout(quiet);
      quiet = window.setTimeout(() => mark.classList.remove('wb-scrollmark--live'), 900);
    }
    request();
  };
  const loaded = (event: Event) => {
    if (event.target instanceof HTMLImageElement) {
      consider(event.target);
      request();
    }
  };
  const main = document.getElementById('main-content');
  const changed = new MutationObserver(() => {
    scan();
    request();
  });
  if (main) changed.observe(main, { childList: true, subtree: true });
  document.addEventListener('scroll', scrolled, { capture: true, passive: true });
  document.addEventListener('load', loaded, true); // image loads don't bubble either
  window.addEventListener('resize', request);
  forget();
  scan();
  request();

  return () => {
    changed.disconnect();
    document.removeEventListener('scroll', scrolled, { capture: true });
    document.removeEventListener('load', loaded, true);
    window.removeEventListener('resize', request);
    window.clearTimeout(quiet);
    if (frame) window.cancelAnimationFrame(frame);
    forget();
  };
}
