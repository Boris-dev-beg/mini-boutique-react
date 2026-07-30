import { ShoppingBag } from "lucide-react";
import PageHeader from "../../components/common/Page_header/PageHeader";
import { TabProducts } from "../../data/MockData";
import ProductCard from "../../components/card/productCard";

const HeaderInfo = {
  icon: ShoppingBag,
  title: "Nos Produits",
  desc: "Découvrez notre sélection",
};

export default function Products() {
  return (
    <div className="bg-primary-light rounded-t-xl">
      <PageHeader headerInfo={HeaderInfo} />
      <div className="bg-surface rounded-t-4xl p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {TabProducts.map((product) => (
          <ProductCard item={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}
