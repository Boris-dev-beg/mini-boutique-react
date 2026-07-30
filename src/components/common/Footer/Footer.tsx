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
const LinkStyle = ({ isActive }: { isActive: boolean }) => (isActive ? "text-primary flex flex-col items-center justify-center" : " text-text-muted flex flex-col items-center justify-center hover:text-primary")

export default function Footer() {
  return (
    <footer className="wrapper flex items-center justify-between lg:justify-evenly px-10 sm:px-15 py-5 bg-surface shadow-md rounded-md">
      {Tab_bar.map((elt) => {
        const Icon = elt.icon;
        return (
          <NavLink
            to={elt.href}
            key={elt.label}
            className={LinkStyle}
          >
            <Icon className="size-9" />
            <h2>{elt.label}</h2>
          </NavLink>
        );
      })}
    </footer>
  );
}
