import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { useState } from "react";

export default function CartItem({
  item,
}: {
  item: {
    image_url: string;
    name: string;
    price: number;
    id: number;
    quantity: number;
  };
}) {
  const [quantity, setQuantity] = useState<number>(item.quantity);
  const price = new Intl.NumberFormat("fr-FR").format(item.price);
  return (
    <div className="cart_card gap-3">
      <div className="flex gap-2 items-center">
        <span className="size-20 rounded-lg overflow-hidden">
        <img
          src={`/${item.image_url}`}
          alt={item.name}
          className="object-cover w-full h-full"
        />
      </span>
      <div className="flex flex-col flex-1 w-full">
        <h1 className="font-bold text-lg">{item.name}</h1>
        <p className="price text-secondary">{price} FCFA</p>
      </div>
      </div>
      <div className="flex gap-3 ">
        <span className="flex gap-3 items-center rounded-md border border-border px-5 py-1">
          <p>{quantity}</p>
          <span className="flex flex-col">
            <ChevronUp onClick={() => setQuantity((qte) => qte + 1)} className="size-5 hover:bg-slate-50 rounded-md" />
            <ChevronDown onClick={() => setQuantity((qte) => qte - 1)} className="size-5 hover:bg-slate-50 rounded-md" />
          </span>
        </span>
        <button className="btn-danger">
          <Trash2 className="size-6" />
        </button>
      </div>
    </div>
  );
}
