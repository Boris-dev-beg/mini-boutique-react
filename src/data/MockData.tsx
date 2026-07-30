import { ShoppingBag, ShoppingCart } from "lucide-react";

export const HeaderInfo_Product = {
  icon: ShoppingBag,
  title: "Nos Produits",
  desc: "Découvrez notre sélection",
};

export const HeaderInfo_Cart = {
  icon: ShoppingCart,
  title: "Mon Panier",
  desc: "Vos articles sélectionnés",
};

export const Tab_bar = [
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