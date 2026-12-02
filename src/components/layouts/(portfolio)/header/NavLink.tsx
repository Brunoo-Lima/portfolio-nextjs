import { Link } from "@/i18n/navigation";

interface INavLinkProps {
  href: string;
  label: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const NavLink = ({ label, href, onClick }: INavLinkProps) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block py-2 pl-3 pr-4 text-foreground tablet:text-base rounded tablet:p-0 hover:text-primary transition duration-300 hover:cursor-pointer relative link-menu font-secondary"
    >
      {label}
    </Link>
  );
};
