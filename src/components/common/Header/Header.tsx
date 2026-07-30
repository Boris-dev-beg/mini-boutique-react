import { Menu, ShoppingBasket } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between py-6 md:px-10 px-6 gap-4 rounded-lg shadow-xs bg-surface sticky top-0 wrapper">
      {/* Menu Hamburger */}
      <span className="icon-header">
        <Menu className="size-8" />
      </span>
      {/* Title */}
      <div className="mx-auto flex-1 flex flex-col items-center">
        <h2 className="title">Mini Boutique</h2>
        <p className="page-description">Achetez vos produits préférés</p>
      </div>
      {/* Shop Icon */}
      <span className="relative icon-header">
        <ShoppingBasket className="size-8" />
        <b className="bagde">2</b>
      </span>
    </header>
  );
}
