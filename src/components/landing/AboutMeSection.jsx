import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/button";

const cardVariant = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function AboutMeSection() {
  return (
    <section className="w-full min-h-[500px] bg-dark rounded-[1.5rem] p-3 md:p-5 overflow-hidden">
      <div>
        <motion.h2
          className="text-white text-center text-[1.5rem] md:text-[2rem] font-semibold mt-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          I Build With This Mindset
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-20">
          <Card1 />
          <Card2 />
          <Card3 />
          <Card4 />
          <Card5 />
          <Card6 />
          <Card7 />
        </div>
      </div>
    </section>
  );
}

// Animation wrapper for each card
const Reveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
  >
    {children}
  </motion.div>
);

const Card1 = () => {
  return (
    <Reveal>
      <div className="bg-white w-full h-full min-h-[350px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px]">
        <div className="absolute md:top-[-120px] md:right-[-140px] lg:w-[calc(1.5rem+20vw)] w-[calc(1.5rem+80vw)] top-[-80px] right-[-120px]">
          <img src="https://cdn.jsdelivr.net/gh/devstoolkit-bot/projects-CDN/portfolio/assets/shape1.png" />
        </div>
        <div className="z-[1] relative h-full flex items-end">
          <div>
            <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold">
              Data-Driven Decisions
            </h3>
            <p className="text-[1rem] mt-2">
              I build responsive, accessible UIs with React & Next.js that don't
              just look good — they perform.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const Card2 = () => {
  return (
    <Reveal>
      <div className="bg-primary w-full h-full min-h-[350px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px]">
        <div className="z-[1] relative h-full flex items-end">
          <div>
            <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold text-white">
              Backends That Scale
            </h3>
            <p className="text-[1rem] mt-2 text-white">
              Built APIs with Node.js, Express, and MongoDB — always with
              performance and clarity in mind.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const Card3 = () => {
  return (
    <Reveal>
      <div className="bg-white w-full h-full min-h-[350px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px]">
        <div className="z-[1] relative h-full flex items-end">
          <div>
            <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold">
              User Experience First
            </h3>
            <p className="text-[1rem] mt-2">
              Whether it's a dev tool or a business site, I optimize for
              clarity, usability, and flow.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const Card4 = () => {
  return (
    <Reveal>
      <div className="bg-[#f7f7ef4d] w-full h-full min-h-[450px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px]">
        <div className="absolute w-[440px] top-[-160px] right-[-80px] md:top-[-120px] md:right-[-50px] rotate-[15deg]">
          <img src="https://cdn.jsdelivr.net/gh/devstoolkit-bot/projects-CDN/portfolio/assets/arrow-3d.png" />
        </div>
        <div className="z-[1] relative h-full flex items-end">
          <div>
            <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold text-white">
              Reusable, Clean Components
            </h3>
            <p className="text-[1rem] mt-2 text-white">
              Created UI kits and component libraries — built for speed,
              readability, and developer experience.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const Card5 = () => {
  return (
    <Reveal>
      <div className="bg-primary w-full h-full min-h-[350px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px]">
        <div className="z-[1] relative h-full flex items-end">
          <div>
            <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold text-white">
              Built for Users
            </h3>
            <p className="text-[1rem] mt-2 text-white">
              Every product I build starts with understanding users,
              constraints, and edge cases.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const Card6 = () => {
  return (
    <Reveal>
      <div className="bg-white w-full h-full min-h-[350px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px]">
        <div className="absolute md:top-[-100px] md:right-[-100px] lg:w-[calc(1rem+20vw)] w-[calc(1.5rem+80vw)] top-[-120px] right-[-120px]">
          <img src="https://cdn.jsdelivr.net/gh/devstoolkit-bot/projects-CDN@master/portfolio/assets/cross-3d.png" />
        </div>
        <div className="z-[1] relative h-full flex items-end">
          <div>
            <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold">
              Built for Real Use
            </h3>
            <p className="text-[1rem] mt-2">
              Shipped 7+ full-stack projects each tested by real users, real
              feedback, and real-world stress.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const Card7 = () => {
  return (
    <motion.div
      variants={cardVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="bg-[#3b3b3b] border-[1px] border-white/20 w-full h-full min-h-[350px] md:min-h-[400px] rounded-[12px] overflow-hidden relative p-[20px] md:col-span-2"
    >
      <div className="z-[1] relative h-full flex items-end">
        <div>
          <h3 className="text-[2rem] md:text-[2.5rem] leading-[2rem] md:leading-[2.5rem] font-extrabold text-white">
            Open for a new project
          </h3>
          <p className="text-[1rem] mt-2 text-white">
            Shipped 7+ full-stack projects each tested by real users, real
            feedback, and real-world stress.
          </p>
          <Button />
        </div>
      </div>
    </motion.div>
  );
};

export default AboutMeSection;
