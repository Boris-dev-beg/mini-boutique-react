import { Menu } from "lucide-react";
import { ShoppingBtn } from "../../ui/common/Buttons";
import type { ContextType } from "../../../types/type";

export default function Header({Cart}: {Cart: ContextType | undefined}) {
  return (
    <header className="flex items-center justify-between py-5 md:px-10 px-6 gap-4 rounded-lg shadow-xs bg-surface sticky top-0 wrapper">
      {/* Menu Hamburger */}
      <span className="icon-header">
        <Menu className="size-7" />
      </span>
      {/* Title */}
      <Title />
      {/* Shop Icon */}
      <ShoppingBtn Cart={Cart} />
    </header>
  );
}

const Title = () => {
  return (
    <div className="mx-auto flex-1 flex flex-col items-center">
      <h2 className="title">Mini Boutique</h2>
      <p className="page-description">Achetez vos produits préférés</p>
    </div>
  );
};
