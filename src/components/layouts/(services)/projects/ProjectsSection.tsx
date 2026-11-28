import { clientList } from "@/mocks/clientList";

import { ProjectCard } from "./ProjectCard";

export const ProjectsSection = () => {
  return (
    <section className="md:mt-9 md:mb-36 pt-20 pb-24 sm:overflow-hidden container mx-auto md:px-12 px-8">
      <h2 className="text-4xl md:text-5xl leading-[1.03] font-service-secondary">
        Projetos entregues
      </h2>

      <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {clientList.map((client) => (
          <ProjectCard key={client.id} client={client} />
        ))}
      </div>
    </section>
  );
};
