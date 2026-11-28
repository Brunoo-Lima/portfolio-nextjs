export const ProjectEmptyCard = () => {
  return (
    <div
      className="absolute inset-0 opacity-70 transition duration-500 group-hover:scale-[1.02] w-full"
      aria-hidden="true"
    >
      <div className="absolute -right-12 -top-24 size-80 rounded-full border border-primary-end" />
      <div className="absolute -right-2 -top-14 size-64 rounded-full border border-primary-end" />
      <div className="absolute right-10 top-0 h-full w-px bg-primary-hover/10" />
      <div className="absolute right-0 top-1/2 h-px w-2/3 bg-primary-hover/10" />
      <div className="absolute bottom-8 right-12 grid size-40 place-items-center rounded-full border border-primary-end bg-on-accent/10 sm:right-24 sm:size-56">
        <div className="grid size-28 place-items-center rounded-full border border-primary-end text-3xl text-primary sm:size-40 sm:text-5xl">
          P
        </div>
      </div>
    </div>
  );
};
