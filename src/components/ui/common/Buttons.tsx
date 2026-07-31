import { ShoppingBasket, Trash2 } from "lucide-react";
import Loader from "./Loader";
import type { CartItem } from "../../../types/type";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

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

export const ShoppingBtn = ({ Cart }: { Cart: CartItem[] }) => {
  // ! State
  const [loading, setLoading] = useState(false);
  const [cartLenght, setCartLenght] = useState<number>(0);

  // ! Functions
  useEffect(() => {
    const setLenght = () => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        if (Cart) {
          const totalQuantity = Cart.reduce(
            (acc, item) => acc + item.quantity,
            0,
          );
          setCartLenght(totalQuantity);
        } else {
          setCartLenght(0);
        }
      }, 500);
    };
    setLenght();
  }, [Cart]);

  // ! Render
  return (
    <NavLink to={"/cart"} className="relative icon-header">
      {loading && <Loader />}
      <ShoppingBasket className="size-7" />
      <b className="bagde">{cartLenght}</b>
    </NavLink>
  );
};
