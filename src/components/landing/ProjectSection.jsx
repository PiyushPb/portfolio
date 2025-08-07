import React from "react";
import { projects } from "../../constants/Projects";
import ProjectContainer from "./ProjectContainer";

function ProjectSection() {
  return (
    <>
      <div className="text-white min-h-[100px] bg-primary w-full flex items-center justify-center p-5 rounded-[12px]">
        <h2 className="text-[2rem] font-semibold">Projects i made</h2>
      </div>
      <section className="flex flex-col gap-5">
        {projects.map((project, index) => {
          return (
            <ProjectContainer
              key={index}
              index={index}
              variant={project.variant}
              data={project}
            />
          );
        })}
      </section>
    </>
  );
}

export default ProjectSection;
