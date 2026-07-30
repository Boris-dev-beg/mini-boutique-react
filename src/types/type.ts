export type Product = {
  id: number;
  name: string;
  price: number;
  image_url: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type ContextType = [
  Cart: CartItem[],
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>
];