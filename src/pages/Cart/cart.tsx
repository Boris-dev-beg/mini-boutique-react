import { Box, ShoppingCart, Tag, Trash2 } from "lucide-react";
import PageHeader from "../../components/common/Page_header/PageHeader";
import Cart_Item from "../../components/card/CartItem";
import { NavLink, useOutletContext } from "react-router-dom";
import type { CartItem, ContextType } from "../../types/type";
import { useEffect, useMemo, useState } from "react";

const HeaderInfo = {
  icon: ShoppingCart,
  title: "Mon Panier",
  desc: "Vos articles sélectionnés",
};

export default function Cart() {
  // ! State
  const [Cart, setCart] = useOutletContext<ContextType>();
  const [quantity, setQuantity] = useState<number>(0);
  const [total, setTotal] = useState<string>("0");

  // ! Functions
  const removeItem = (product: CartItem) => {
    setCart((prev) => prev.filter((prod) => prod.id !== product.id));
  };
  useEffect(() => {
    const setQte = () => {
      if (Cart) {
        setQuantity(Cart.length);

        let Total = 0;
        Cart.forEach((item) => (Total += item.price * item.quantity));

        // ! Formatage du prix
        const TotalPrice = new Intl.NumberFormat("fr-FR").format(Total);

        setTotal(TotalPrice);
      }
    };
    setQte();
    console.log("Rendu...");
  }, [Cart]);

  const onUpdateQte = useMemo(() => {
    return (qte: number, prod1: CartItem) => {
      setCart((prev) =>
        prev.map((prod) =>
          prod.id === prod1.id ? { ...prod, quantity: qte } : prod,
        ),
      );
      console.log("Rendu Qte...");
    };
  }, [setCart]);

  // ! Render
  return (
    <div className="bg-secondary rounded-t-xl">
      <PageHeader headerInfo={HeaderInfo} />
      <div className="bg-surface rounded-t-4xl p-4 flex flex-col gap-6">
        {!Cart ? (
          <EmptyCart />
        ) : Cart.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
              {Cart.map((product) => (
                <Cart_Item
                  item={product}
                  onUpdateQte={(qte: number) => onUpdateQte(qte, product)}
                  onClick={() => removeItem(product)}
                  key={product.id}
                />
              ))}
            </div>
          </>
        )}
        <div className="bg-secondary/10 flex flex-col gap-6 p-4 rounded-lg">
          <div className="flex flex-col gap-3">
            <div className="flex w-full justify-between items-center text-sm font-medium">
              <span className="flex gap-3 items-center">
                <Box className="size-7" />
                <h2>Nombre d'article</h2>
              </span>
              <h2 className="font-bold">{quantity}</h2>
            </div>
            <div className="flex w-full justify-between items-center text-sm font-medium">
              <span className="flex gap-3 items-center">
                <Tag className="size-7" />
                <h2>Total</h2>
              </span>
              <h2 className="price text-secondary">{total} FCFA</h2>
            </div>
          </div>
          <button className="btn-danger flex gap-2 items-center justify-center mx-20 py-3">
            <Trash2 />
            <h2>Vider le panier</h2>
          </button>
        </div>
      </div>
    </div>
  );
}

const EmptyCart = () => {
  return (
    <div className="flex flex-col w-full items-center">
      <h2 className="text-xl font-bold">Pas de produits dans votre panier</h2>
      <NavLink
        to={"/"}
        className="text-secondary font-semibold hover:font-black hover:underline"
      >
        Ajouter un ?
      </NavLink>
    </div>
  );
};
