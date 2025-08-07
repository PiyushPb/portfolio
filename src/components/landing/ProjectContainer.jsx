import React from "react";
import { motion } from "framer-motion";
import { MdOutlineArrowOutward } from "react-icons/md";
import Button from "../ui/button";

const variants = {
  white: {
    background: "white",
    text: "dark",
    border: "#d1d1d1",
  },
  dark: {
    background: "dark",
    text: "white",
    border: "#4b4b4b",
  },
  blue: {
    background: "primary",
    text: "white",
    border: "#4b4b4b",
  },
};

// Animation Variants
const containerVariant = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const listVariant = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ProjectContainer({ variant = "white", data, index }) {
  return (
    <motion.section
      variants={containerVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={`w-full h-fit bg-${variants[variant].background} rounded-[1.5rem] p-3 md:p-5`}
    >
      <div className="w-full flex flex-col lg:flex-row gap-5">
        <LeftCard variant={variant} data={data} />
        <RightCard variant={variant} data={data} index={index} />
      </div>
    </motion.section>
  );
}

const LeftCard = ({ data, variant }) => {
  return (
    <motion.div
      variants={containerVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="w-full h-fit md:h-[700px] border-1 rounded-[1.5rem] relative overflow-hidden"
      style={{
        borderColor: variants[variant].border,
      }}
    >
      {data.videoUrl ? (
        <video
          src={data.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
        />
      ) : (
        <img
          src={data.imgUrl}
          alt={data.projectTitle}
          className="w-full h-full object-cover object-center"
        />
      )}
    </motion.div>
  );
};

const RightCard = ({ variant, data, index }) => {
  return (
    <motion.div
      variants={containerVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="w-full h-fit md:h-fit relative overflow-hidden"
    >
      <motion.div
        variants={listVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-col gap-3"
      >
        <motion.div
          variants={itemVariant}
          className="flex flex-row justify-start items-center gap-3"
        >
          <h3
            className={`text-${variants[variant].text} text-[0.9rem] md:text-[3rem] font-semibold`}
          >
            <span>{index + 1}. </span>
            {data.projectTitle}
          </h3>
        </motion.div>

        {data.desc.map((item, idx) => (
          <FeaturesCard key={idx} title={item} variant={variant} />
        ))}
      </motion.div>

      <motion.div variants={itemVariant} className="mt-5 flex flex-row gap-3">
        {data.buttons.map((button, idx) => (
          <Button
            key={idx}
            variant={button.variant}
            label={button.label}
            href={button.href}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

const FeaturesCard = ({ title, variant }) => {
  return (
    <motion.div
      variants={itemVariant}
      className={`p-3 md:p-5 rounded-[1.5rem] border`}
      style={{
        borderColor: variants[variant].border,
        background: "rgba(100, 116, 139, 0.1)",
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <div className="flex flex-row justify-start items-center gap-3">
        <MdOutlineArrowOutward
          className="text-dark hidden md:block"
          style={{
            color: variants[variant].text,
          }}
        />
        <span
          className="text-dark text-[0.9rem] md:text-[1rem]"
          style={{
            color: variants[variant].text,
          }}
        >
          {title}
        </span>
      </div>
    </motion.div>
  );
};

export default ProjectContainer;
