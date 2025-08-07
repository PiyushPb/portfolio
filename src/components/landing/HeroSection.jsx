import React from "react";
import Navbar from "../ui/navbar";
import { motion } from "framer-motion";
import { MdOutlineArrowOutward } from "react-icons/md";

// List of features
const myFeatures = [
  "Engineer who solves real problems not just builds features",
  "Strong foundations in DSA, full-stack systems, and DevOps",
  "Shipped 7 production-grade apps across multiple stacks",
  "Open-source contributor with real usage & feedback",
  "Actively seeking an SDE1 role ready to contribute on Day 1",
];

// Container animation for stagger effect
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

// Animation for individual feature cards
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function HeroSection() {
  return (
    <section className="w-full min-h-[100vh] bg-white rounded-[1.5rem] p-3 md:p-5">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Navbar />
      </motion.div>

      {/* Reveal animation for heading */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-[calc(1.5rem+10vw)] leading-[calc(1.5rem+10vw)] md:text-[calc(1.5rem+10vw)] font-bold text-left md:text-center text-dark mt-10 "
      >
        Piyush Pardeshi
      </motion.h1>

      <div className="w-full mt-10 flex flex-col lg:flex-row gap-5">
        <LeftCard />
        <RightCard />
      </div>
    </section>
  );
}

const LeftCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full h-[400px] md:h-[700px] rounded-[1.5rem] p-10 relative bg-dark overflow-hidden"
    >
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute md:h-[calc(1.5rem+100vw)] w-[calc(1.5rem+100vw)] md:w-[calc(1.3rem+80vw)] lg:w-[calc(1rem+40vw)] top-[-20px] lg:top-[-130px] right-[-100px] lg:right-[-220px] z-[0] rotate-[-12deg]"
      >
        <img
          src="https://cdn.jsdelivr.net/gh/devstoolkit-bot/projects-CDN/portfolio/assets/clyro-3d.png"
          className="rotate-[-12deg]"
        />
      </motion.div>

      <div className="z-[1] relative bottom-0 h-full flex items-end">
        <div>
          <h2 className="text-white font-bold text-[1.5rem] md:text-[2rem] lg:text-[3rem]">
            Shipped Production Systems. Built Tools That Devs Use. Now I'm
            looking to build at scale.
          </h2>
          <p className="text-white text-[0.8rem] md:text-[1.5rem] mt-4">
            Currently working on{" "}
            <a
              href="https://github.com/devstoolkit/clyro"
              className="underline"
              target="_blank"
              rel="noreferrer"
            >
              clyro-ui
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const RightCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="w-full h-fit md:h-[700px] border-1 border-gray-300 rounded-[1.5rem] p-5 md:p-10 relative overflow-hidden"
    >
      <div className="absolute bottom-[-150px] right-[-60px] w-[700px]">
        <img src="https://cdn.jsdelivr.net/gh/devstoolkit-bot/projects-CDN/portfolio/assets/shape4.png" />
      </div>

      <motion.div
        className="flex flex-col gap-3"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        transition={{ delayChildren: 1 }}
      >
        {myFeatures.map((feature, index) => (
          <FeaturesCard key={index} title={feature} />
        ))}
      </motion.div>
    </motion.div>
  );
};

const FeaturesCard = ({ title }) => {
  return (
    <motion.div
      layout
      variants={cardVariants}
      className="p-3 md:p-5 rounded-[1.5rem] border border-white/20"
      style={{
        background: "rgba(100, 116, 139, 0.1)",
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <div className="flex flex-row justify-start items-center gap-3">
        <MdOutlineArrowOutward className="text-dark hidden md:block" />
        <span className="text-dark text-[0.9rem] md:text-[1rem]">{title}</span>
      </div>
    </motion.div>
  );
};

export default HeroSection;
