import { LucideIcon } from "lucide-react";

import { ITech } from "@/@types/ITech";
import { StaggerItem, StaggerList } from "@/utils/animation/stagger";

import { Card } from "./Card";

interface ITechCategoryProps {
  icon: LucideIcon;
  label: string;
  items: ITech[];
}

export const TechCategory = ({
  icon: Icon,
  label,
  items,
}: ITechCategoryProps) => {
  return (
    <>
      <div className="flex items-center gap-x-3 pt-12 first:pt-0">
        <Icon className="text-indigo-300" />
        <h3 className="text-xl font-semibold">{label}</h3>
      </div>

      <StaggerList
        stagger={0.06}
        className="grid md:grid-cols-3 grid-cols-1 gap-4 w-full grid__tech"
      >
        {items.map((tech) => (
          <StaggerItem key={tech.id}>
            <Card tech={tech} />
          </StaggerItem>
        ))}
      </StaggerList>
    </>
  );
};
