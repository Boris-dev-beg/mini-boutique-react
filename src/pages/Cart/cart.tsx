import PageHeader from "../../components/common/Page_header/PageHeader";
import Cart_Item from "../../components/card/CartItem";
import EmptyCart_card from "../../components/card/EmptyCart_card";
import { Status_Bar } from "../../components/card/Status_bar_card";
import { HeaderInfo_Cart } from "../../data/MockData";
import type { CartItem, ContextType } from "../../types/type";

import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";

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

  const onUpdateQte = (qte: number, prod1: CartItem) => {
    // setCart((prev) =>
    //   prev.map((prod) => {
    //     if (prod.id !== prod1.id) return prod;

    //     if (prod.quantity === qte) return prod;

    //     return {
    //       ...prod,
    //       quantity: qte,
    //     };
    //   }),
    // );
  };

  // ! Render
  return (
    <div className="bg-secondary rounded-t-xl">
      <PageHeader headerInfo={HeaderInfo_Cart} />
      <div className="bg-surface rounded-t-4xl p-4 flex flex-col gap-6">
        {!Cart ? (
          <EmptyCart_card />
        ) : Cart.length === 0 ? (
          <EmptyCart_card />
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
        <Status_Bar
          OnClick={() => setCart([])}
          quantity={quantity}
          total={total}
        />
      </div>
    </div>
  );
}
