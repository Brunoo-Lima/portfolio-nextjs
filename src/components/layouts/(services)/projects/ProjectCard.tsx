import { ArrowUpRightIcon } from "lucide-react";

import { IClient } from "@/@types/IClient";
import { ProjectEmptyCard } from "@/components/ui/project-empty-card";
// import Image from 'next/image';

interface IProjectCardProps {
  client: IClient;
}

export const ProjectCard = ({ client }: IProjectCardProps) => {
  return (
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-border bg-card">
        {/* <Image
          src="/projects/pilates.webp"
          alt="Landing page Studio Pilates"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        /> */}

        <ProjectEmptyCard />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-widest text-muted">
            {client.type}
          </span>

          <h3 className="mt-2 text-2xl font-semibold">{client.title}</h3>
        </div>

        <div className="flex size-11 items-center justify-center rounded-full border border-border transition-colors group-hover:bg-on-accent group-hover:text-foreground">
          <ArrowUpRightIcon size={20} />
        </div>
      </div>

      <p className="mt-3 text-sm text-muted">
        {/* Uma experiência digital que transmite leveza, equilíbrio e bem-estar. */}
        {client.description}
      </p>
    </a>
  );
};
