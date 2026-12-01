import { cn } from "@/lib/utils";

interface IButtonMobileMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  onOpenNavbar: () => void;
  openNavbar: boolean;
}

export const ButtonMobileMenu = ({
  onOpenNavbar,
  openNavbar,
  className,
}: IButtonMobileMenuProps) => {
  return (
    <div className={cn("block", className)} id="mobile-menu">
      <button
        type="button"
        onClick={onOpenNavbar}
        className="group flex p-2 cursor-pointer items-center justify-center"
      >
        <div className="space-y-2">
          <span
            className={`block h-px w-8 rounded-full bg-foreground transition-transform ease-in-out duration-500 ${
              !openNavbar
                ? "-translate-y-1.0"
                : "transition-transform ease-in-out translate-y-2 -rotate-45"
            }`}
          ></span>
          <span
            className={`block h-px w-8 rounded-full bg-foreground transition-opacity ease-in-out duration-500 ${
              openNavbar ? "opacity-0" : "translate-y-1.0 opacity-100"
            } `}
          ></span>
          <span
            className={`block h-px w-8 rounded-full bg-foreground transition-transform ease-in-out duration-500 ${
              !openNavbar
                ? "translate-y-1.0"
                : "transition-transform ease-in-out -translate-y-2 rotate-45"
            }`}
          ></span>
        </div>
      </button>
    </div>
  );
};
