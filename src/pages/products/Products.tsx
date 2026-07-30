import PageHeader from "../../components/common/Page_header/PageHeader";
import { HeaderInfo_Product } from "../../data/MockData";
import ProductCard from "../../components/card/productCard";
import { useEffect, useState } from "react";
import type { CartItem, ContextType, Product } from "../../types/type";
import { useOutletContext } from "react-router-dom";
import LoadingCard from "../../components/ui/common/LoadingCard";

const fetchPRoducts = async () => {
  try {
    const response = await fetch("./src/data/DB.json");

    if (!response.ok) throw new Error("Error while fetching products");

    const data = await response.json();
    return data.products;
  } catch (err) {
    console.error("Error:", err);
  }
};

export default function Products() {
  // ! State
  const [Products, setProducts] = useState<Product[]>([]);
  const [Cart, setCart] = useOutletContext<ContextType>();
  const [loading, setLoading] = useState<boolean>(false);
  const [productToAdd, setProductToAdd] = useState<CartItem>();

  useEffect(() => {
    if (productToAdd) {
      setCart((prev: CartItem[]) => {
        // ! Si le panier n'est pas vide
        if (prev) {
          // ! Verification si le produit est deja dans le panier
          const isIN = prev.find((prod) => prod.id === productToAdd.id);
          if (isIN) {
            // ? Si il est deja present : Mettre a jour sa quantite
            const newTab = prev.map((prod) =>
              prod.id === productToAdd.id
                ? { ...prod, quantity: prod.quantity + 1 }
                : prod,
            );
            return newTab;
          } else {
            // ? S'il n'existe pas : le Creer
            return [...prev, { ...productToAdd }];
          }
        }
        // ! Sinon
        return [{ ...productToAdd }];
      });
    }
  }, [productToAdd, setCart]);

  console.log(Cart);

  // ! Functions
  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      const data = await fetchPRoducts();
      setProducts(data);
      setLoading(false);
    };
    getProducts();
  }, []);

  // ! Render
  if (loading) return <LoadingCard />;

  return (
    <div className="bg-primary-light rounded-t-xl">
      <PageHeader headerInfo={HeaderInfo_Product} />
      <div className="bg-surface rounded-t-4xl p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {Products.map((product) => (
          <ProductCard
            item={product}
            onClick={() => setProductToAdd({ ...product, quantity: 1 })}
            key={product.id}
          />
        ))}
      </div>
    </div>
  );
}
