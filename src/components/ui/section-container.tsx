import { cn } from "@/lib/utils";

interface ISectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const SectionContainer = ({
  children,
  className,
  ...props
}: ISectionContainerProps) => {
  return (
    <section
      className={cn(
        "lg:container lg:px-12 md:px-10 px-8 mx-auto md:mt-9 md:mb-36 pt-20 pb-24",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
};
