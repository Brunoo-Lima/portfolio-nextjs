import { IProject } from "@/@types/IProject";
import { StaggerItem, StaggerList } from "@/utils/animation/stagger";

import { Card } from "./Card";

interface IProjectsListProps {
  projectList: IProject[];
}

export const ProjectsList = ({ projectList }: IProjectsListProps) => {
  return (
    <StaggerList className="flex flex-wrap lg:flex-row flex-col justify-center lg:gap-4 gap-2">
      {projectList.map((project, index) => (
        <StaggerItem key={index}>
          <Card project={project} />
        </StaggerItem>
      ))}
    </StaggerList>
  );
};
