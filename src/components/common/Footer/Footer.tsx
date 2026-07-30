import { ShoppingBag, ShoppingCart } from "lucide-react";
import { NavLink } from "react-router-dom";

const Tab_bar = [
  {
    icon: ShoppingBag,
    label: "Produits",
    href: "/"
  },
  {
    icon: ShoppingCart,
    label: "Panier",
    href: "/cart"
  },
];
const LinkStyle = ({ isActive }: { isActive: boolean }) => (isActive ? "text-primary flex flex-col items-center justify-center w-full" : " text-text-muted flex flex-col items-center justify-center hover:text-primary w-full")

export default function Footer() {
  return (
    <footer className="wrapper flex items-center justify-between lg:justify-evenly gap-2 md:gap-40 md:px-20 py-5 bg-surface shadow-md rounded-md sticky bottom-0">
      {Tab_bar.map((elt) => {
        const Icon = elt.icon;
        return (
          <NavLink
            to={elt.href}
            key={elt.label}
            className={LinkStyle}
          >
            <Icon className="size-6" />
            <h2 className="text-sm">{elt.label}</h2>
          </NavLink>
        );
      })}
    </footer>
  );
}
