import { ShoppingBasket, Trash2 } from "lucide-react";
import Loader from "./Loader";
import type { ContextType } from "../../../types/type";
import { useEffect, useState } from "react";

export const DeletAllBtn = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="btn-danger flex gap-2 items-center justify-center mx-20 py-3"
    >
      <Trash2 />
      <h2>Vider le panier</h2>
    </button>
  );
};

export const ShoppingBtn = ({ Cart }: { Cart: ContextType | undefined }) => {
  // ! State
  const [loading, setLoading] = useState(false);
  const [cartLenght, setCartLenght] = useState<number>(Cart ? Cart.length : 0);

  // ! Functions
  useEffect(() => {
    const setLenght = () => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setCartLenght(Cart ? Cart.length : 0);
      }, 500);
    };
    setLenght();
  }, [Cart]);

  // ! Render
  return (
    <span className="relative icon-header">
      {loading && <Loader />}
      <ShoppingBasket className="size-7" />
      <b className="bagde">{cartLenght}</b>
    </span>
  );
};
