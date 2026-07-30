import App from "./src/App";
import { createBrowserRouter } from "react-router-dom";
import Products from "./src/pages/products/Products";
import Cart from "./src/pages/Cart/cart";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Products />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);
