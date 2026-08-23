import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// --- Data for the steps ---
const PROCESS_STEPS = [
  {
    id: 1,
    title: "Initial Consultation",
    description:
      "We begin with a discrete and thorough discussion to understand your unique real estate needs and aspirations.",
    largeNumber: "01",
  },
  {
    id: 2,
    title: "Curated Matching",
    description:
      "Our team leverages an exclusive network to match you with properties that meet our rigorous standards for luxury.",
    largeNumber: "02",
  },
  {
    id: 3,
    title: "Exclusive Viewing",
    description:
      "Experience a private, personalized viewing schedule, managed entirely by your dedicated concierge.",
    largeNumber: "03",
  },
  {
    id: 4,
    title: "Finalizing Acquisition",
    description:
      "Seamless legal and financial guidance ensures a flawless transition of ownership, discreetly and efficiently.",
    largeNumber: "04",
  },
];

// --- Timeline Step Component ---
const TimelineStep = ({ step, index, totalSteps }) => {
  // Determine if the step is on the left or right of the line for visual interest
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      // This makes the card slide in gracefully as the user scrolls to it
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }} // Trigger when 40% of the element is visible
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      className={`relative py-12 flex ${
        isLeft ? "justify-start" : "justify-end"
      }`}
    >
      <div
        className={`w-full max-w-sm px-4 md:max-w-md ${
          isLeft ? "md:pr-12" : "md:pl-12"
        }`}
      >
        {/* Large Faded Number (Watermark effect) */}
        <h3
          className={`absolute text-8xl font-serif font-bold text-[#6D1A3C]/5 top-0 ${
            isLeft
              ? "left-0 md:left-auto md:right-0"
              : "right-0 md:right-auto md:left-0"
          }`}
          style={{ zIndex: 0 }}
        >
          {step.largeNumber}
        </h3>

        {/* Content Card */}
        <div className="relative z-10 p-6 bg-white border border-[#6D1A3C]/10 rounded-lg shadow-xl shadow-[#6D1A3C]/5">
          <h4 className="text-xl font-serif text-[#6D1A3C] mb-2">
            {step.title}
          </h4>
          <p className="text-sm text-gray-600">{step.description}</p>
        </div>
      </div>

      {/* The Step Marker (The "Jewel" on the thread) */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-4 border-[#6D1A3C] shadow-md`}
        // Positioning the marker on the vertical line
        style={{
          [isLeft ? "right" : "left"]: "50%",
          transform: `translate${isLeft ? "X" : "X"}(${
            isLeft ? 11 : -11
          }px) translateY(-50%)`,
        }}
      >
        <div className="w-full h-full rounded-full bg-amber-600/50 mix-blend-multiply"></div>
      </div>
    </motion.div>
  );
};

// --- Main Component ---
const HowItWorksTimeline = () => {
  const timelineRef = useRef(null);

  // Hook to track the scroll position of the timeline container
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.2", "end 0.8"], // Start animation when the section is 20% visible, end when 80% is visible
  });

  // Transform scroll progress (0 to 1) into height (0% to 100%) for the filling line
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-20 bg-white" id="how-it-works">
      <div className="max-w-2xl mx-auto text-center px-4 mb-16">
        <h2 className="text-sm uppercase tracking-[0.3em] text-amber-600 font-sans mb-3">
          The Process
        </h2>
        <h1 className="text-4xl font-serif text-[#6D1A3C] leading-snug">
          How We Work to Find Your Home
        </h1>
      </div>

      <div ref={timelineRef} className="relative max-w-xl mx-auto">
        {/* 1. The Fixed/Empty Thread (Background Line) */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200"
          style={{ transform: "translateX(-50%)" }}
        />

        {/* 2. The Golden Thread (Animated Foreground Line) */}
        <motion.div
          style={{
            scaleY,
            transformOrigin: "top",
            transform: "translateX(-50%)",
          }}
          className="absolute left-1/2 top-0 bottom-0 w-px bg-amber-600/70 shadow-lg shadow-amber-600/30"
        />

        {/* 3. The Steps Container */}
        <div className="relative">
          {PROCESS_STEPS.map((step, index) => (
            <TimelineStep
              key={step.id}
              step={step}
              index={index}
              totalSteps={PROCESS_STEPS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksTimeline;
