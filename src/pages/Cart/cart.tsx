import { Box, ShoppingCart, Tag, Trash2 } from "lucide-react";
import PageHeader from "../../components/common/Page_header/PageHeader";
import { TabProductsCart } from "../../data/MockData";
import CartItem from "../../components/card/CartItem";

const HeaderInfo = {
  icon: ShoppingCart,
  title: "Mon Panier",
  desc: "Vos articles sélectionnés",
};

export default function Cart() {
  return (
    <div className="bg-secondary rounded-t-xl">
      <PageHeader headerInfo={HeaderInfo} />
      <div className="bg-surface rounded-t-4xl p-4 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {TabProductsCart.map((product) => (
            <CartItem item={product} key={product.id} />
          ))}
        </div>
        <div className="bg-secondary/10 flex flex-col gap-6 p-4 rounded-lg">
          <div className="flex flex-col gap-3">
            <div className="flex w-full justify-between items-center text-sm font-medium">
              <span className="flex gap-3 items-center">
                <Box className="size-7" />
                <h2>Nombre d'article</h2>
              </span>
              <h2 className="font-bold">3</h2>
            </div>
            <div className="flex w-full justify-between items-center text-sm font-medium">
              <span className="flex gap-3 items-center">
                <Tag className="size-7" />
                <h2>Total</h2>
              </span>
              <h2 className="price text-secondary">43 000 FCFA</h2>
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
