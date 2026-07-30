import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

const LinkStyle = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "text-primary flex flex-col items-center justify-center w-full"
    : " text-text-muted flex flex-col items-center justify-center hover:text-primary w-full";

export const FooterLink = ({
  elt,
}: {
  elt: {
    icon: LucideIcon;
    label: string;
    href: string;
  };
}) => {
  const Icon = elt.icon;
  return (
    <NavLink to={elt.href} key={elt.label} className={LinkStyle}>
      <Icon className="size-6" />
      <h2 className="text-sm">{elt.label}</h2>
    </NavLink>
  );
};
