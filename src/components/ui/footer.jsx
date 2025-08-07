import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";

const socialLinks = [
  {
    id: 1,
    title: "Linkedin",
    url: "https://www.linkedin.com/in/piyushpardeshi/",
  },
  {
    id: 2,
    title: "Github",
    url: "https://github.com/piyushPb/",
  },
];

function Footer() {
  return (
    <footer className="w-full min-h-[100px] bg-white p-5 rounded-[12px] flex justify-center items-center">
      <div>
        <ul className="flex gap-5">
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
