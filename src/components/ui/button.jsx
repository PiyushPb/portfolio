import React from "react";
import { MdOutlineArrowOutward } from "react-icons/md";

// Variant styles
const variants = {
  white: {
    background: "white",
    text: "black",
    hoverBg: "#f0f0f0",
  },
  dark: {
    background: "#1a1a1a",
    text: "white",
    hoverBg: "#333",
  },
  blue: {
    background: "#3157FF",
    text: "white",
    hoverBg: "#1e40af",
  },
};

function Button({ variant = "blue", label = "See resume", href = "#" }) {
  const styles = variants[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-fit h-fit mt-2 flex flex-row items-center group no-underline"
    >
      <div
        className="px-4 py-2 rounded-full flex items-center transition-colors duration-300"
        style={{
          background: styles.background,
          color: styles.text,
        }}
      >
        <span>{label}</span>
      </div>
      <div
        className="w-fit h-fit rounded-full p-3 relative transition-all duration-300 left-[-10px] group-hover:left-0"
        style={{
          background: styles.background,
          color: styles.text,
        }}
      >
        <MdOutlineArrowOutward />
      </div>
    </a>
  );
}

export default Button;
