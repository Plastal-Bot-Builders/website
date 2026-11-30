import React from 'react';
import { SignalTrace } from '../../components/ui/Instruments';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import { asset } from '../../utils/asset';
import ThemedImage from '../../theme/ThemedImage';
import { SEOConfig } from '../../components/SEO';
import FadeContent from '../../components/ui/FadeContent';
import { ProgrammeBack, ProgrammeLabel } from '../../components/Programmes/ProgrammeCrumb';

/**
 * The 5-Day Robotics & AI Bootcamp: PLANNED for 2027, not run yet. Moved here from the Programmes page's
 * "Upcoming" tab on 30 Nov 2026 with its text as it was, so that planned and completed programmes are never read
 * as the same thing.
 */
const RoboticsAiBootcamp: React.FC = () => {
  const days = [
    {
      day: "Day 1",
      title: "Introduction to Robotics & Electronics",
      topics: ["Robotics fundamentals", "Basic electronics", "Circuit simulation", "TinkerCad hands-on"],
      tools: [
        { icon: "/resources/Icons/tinkercad.svg" },
        { icon: "/resources/Icons/arduino.svg" },
        { icon: "/resources/Icons/RaspberryPi.svg" },
        { icon: "/resources/Icons/esp32.svg" }
      ]
    },
    {
      day: "Day 2",
      title: "CAD Modeling and Prototyping",
      topics: ["CAD basics", "Robot component design", "3D modeling", "Assembly techniques"],
      tools: [
        { icon: "/resources/Icons/tinkercad.svg" },
        { icon: "/resources/Icons/Fusion360.svg" }
      ]
    },
    {
      day: "Day 3",
      title: "Programming & AI Fundamentals",
      topics: ["Python basics", "Machine Learning intro", "Arduino programming", "AI concepts"],
      tools: [
        { icon: "/resources/Icons/tinkercad.svg" },
        { icon: "/resources/Icons/tensorflow.svg" },
        { icon: "/resources/Icons/googlecolab.svg" }
      ]
    },
    {
      day: "Day 4",
      title: "Advanced Robotics & Automation",
      topics: ["Computer Vision", "ROS2 basics", "Robot navigation", "Automation"],
      tools: [
        { icon: "/resources/Icons/tinkercad.svg" },
        { icon: "/resources/Icons/yolo.svg" },
        { icon: "/resources/Icons/Ros.svg" },
        { icon: "/resources/Icons/Gazebo.svg" }
      ]
    },
    {
      day: "Day 5",
      title: "Project Development & Showcase",
      topics: ["Group projects", "Project presentation", "Live demos", "Certificate ceremony"],
      tools: [{ name: "All previous tools", icon: null }]
    }
  ];

  return (
    <>
      <SEOConfig
        title="5-Day Robotics & AI Bootcamp (planned for 2027) | Plastal-Bot Builders"
        description="A hands-on week of robotics and AI that Plastal-Bot Builders is planning for 2027. Dates and venue are not set yet; register your interest and we will tell you first."
        image="/resources/Photos/fredmpelembe.jpeg"
      />
      <section className="scroll-smooth focus:scroll-auto">
        <Header />
        {/* Hero Section */}
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0} delay={0.1}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
            <ProgrammeBack />
            <div className="flex flex-col md:flex-row items-center gap-8 mt-5">
              <div className="w-full md:w-1/2">
                <ProgrammeLabel status="planned" when="2027 · dates and venue not set" />
                <h1 className="type-h1 mb-4">
                  <span className="text-hex">Plastal-Bot</span> 5-Day Robotics & AI Bootcamp
                </h1>
                <SignalTrace />
                <p className="mb-4 text-sm sm:text-base md:text-lg lg:text-lg xl:text-lg">
                  We're planning an intensive, hands-on week of robotics and AI: learn tools like Tinkercad,
                  Fusion 360 and ROS 2 while you build real projects.
                </p>
                <p className="mb-6 text-sm sm:text-base md:text-lg lg:text-lg xl:text-lg">
                  Dates and venue are still being set. Register your interest and we'll tell you first when
                  registration opens.
                </p>
                <InterestButtons />
              </div>
              <div className="w-full md:w-1/2">
                <ThemedImage
                  alt="Illustration of an orange industrial robot arm reaching out its hand"
                  src="resources/Illustrations/Robotarmbro.svg"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </FadeContent>

        {/* Daily Schedule */}
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0} delay={0.2}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-2">Planned Daily Schedule</h2>
            <p className="mb-8 opacity-85">The programme may still change as we prepare it.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse">
                <thead className="sticky top-0 table-head">
                  <tr className="text-left">
                    <th className="p-4 font-bold table-cell">Day & Title</th>
                    <th className="p-4 font-bold table-cell">Topics</th>
                    <th className="p-4 font-bold table-cell">Tools</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((day, index) => (
                    <tr key={index} className="table-row">
                      <td className="p-4">
                        <h3 className="text-hex text-xl font-bold">{day.day}</h3>
                        <p className="font-medium">{day.title}</p>
                      </td>
                      <td className="p-4">
                        <ul className="list-disc list-inside space-y-2">
                          {day.topics.map((topic, i) => (
                            <li key={i}>{topic}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4">
                        <p className="mb-2">Tools:</p>
                        <div className="flex flex-wrap gap-3">
                          {day.tools.map((tool, i) =>
                            tool.icon ? (
                              <img
                                key={i}
                                src={asset(tool.icon)}
                                alt={toolName(tool.icon)}
                                title={toolName(tool.icon)}
                                className="w-8 h-8 hover:scale-110 transition-transform"
                              />
                            ) : null
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeContent>

        {/* Key Takeaways */}
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0} delay={0.3}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl font-bold mb-8">What You'll Learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Practical Skills', desc: 'Hands-on experience with industry-standard tools and technologies' },
                { title: 'Project Experience', desc: 'Complete a real-world robotics project from concept to implementation' },
                { title: 'Technical Knowledge', desc: 'Master fundamentals of robotics, electronics, and AI integration' },
                { title: 'Career Growth', desc: 'Certificate and portfolio piece to showcase your capabilities' }
              ].map((item, index) => (
                <div key={index} className="p-6 rounded-lg interactive-card">
                  <h3 className="text-hex text-xl font-bold mb-4">{item.title}</h3>
                  <p className="opacity-90">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeContent>

        {/* CTA Section */}
        <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0} delay={0.4}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-4">
            <h2 className="text-3xl font-bold mb-6">Want a Place?</h2>
            <p className="mb-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg lg:text-lg xl:text-lg">
              Places will be limited. Register your interest now and we'll contact you as soon as the dates
              are set and registration opens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <InterestButtons center />
              <Button label="Ask a Question" href="/support" />
            </div>
          </div>
        </FadeContent>

        <Footer />
      </section>
    </>
  );
};

/*
 * The bootcamp is planned for 2027 with no dates yet, so instead of registering on /events (no event to register
 * for) people register their interest with us directly. Same WhatsApp number and inbox as the RoboCore pilot page
 * (src/components/RoboCore/shared.ts).
 */
const BOOTCAMP_INTEREST =
  "Hello Plastal-Bot Builders, I'd like to register my interest in the 5-Day Robotics & AI Bootcamp in 2027. " +
  'My name is … and I am a … (student / parent / teacher).';
const INTEREST_WHATSAPP = `https://wa.me/260975608103?text=${encodeURIComponent(BOOTCAMP_INTEREST)}`;
const INTEREST_EMAIL = `mailto:plastalbotbuilders@gmail.com?subject=${encodeURIComponent(
  'Bootcamp 2027: register my interest'
)}&body=${encodeURIComponent(BOOTCAMP_INTEREST)}`;

const InterestButtons: React.FC<{ center?: boolean }> = ({ center }) => (
  <div className={`flex flex-col sm:flex-row gap-4 ${center ? 'justify-center items-center' : 'items-start'}`}>
    <a
      href={INTEREST_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="custom-button text-center"
      style={{ textDecoration: 'none' }}
    >
      Register interest on WhatsApp
    </a>
    <a href={INTEREST_EMAIL} className="custom-button text-center" style={{ textDecoration: 'none' }}>
      Register by email
    </a>
  </div>
);

/** The bootcamp tools, named from their icon files, for alt text and hover titles. */
const TOOL_NAMES: Record<string, string> = {
  Fusion360: 'Fusion 360',
  Gazebo: 'Gazebo',
  RaspberryPi: 'Raspberry Pi',
  Ros: 'ROS 2',
  arduino: 'Arduino',
  esp32: 'ESP32',
  googlecolab: 'Google Colab',
  tensorflow: 'TensorFlow',
  tinkercad: 'Tinkercad',
  yolo: 'YOLO',
};
const toolName = (icon: string) => TOOL_NAMES[icon.replace(/^.*\//, '').replace(/\.\w+$/, '')] ?? 'Tool';

export default RoboticsAiBootcamp;
