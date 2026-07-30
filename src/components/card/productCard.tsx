import { ShoppingBasket } from "lucide-react";

export default function ProductCard({
  item,
  onClick,
}: {
  onClick: () => void;
  item: {
    image_url: string;
    name: string;
    price: number;
    id: number;
  };
}) {
  const price = new Intl.NumberFormat("fr-FR").format(item.price);
  return (
    <div className="product_card gap-3">
      <span className="size-20 rounded-lg overflow-hidden">
        <img
          src={`/${item.image_url}`}
          alt={item.name}
          className="object-cover w-full h-full"
        />
      </span>
      <div className="flex flex-col flex-1 w-full">
        <h1 className="font-bold text-lg">{item.name}</h1>
        <p className="price">{price} FCFA</p>
      </div>
      <button className="btn-primary" onClick={onClick}>
        <ShoppingBasket className="size-6" />
        <h2>Ajouter</h2>
      </button>
    </div>
  );
}
