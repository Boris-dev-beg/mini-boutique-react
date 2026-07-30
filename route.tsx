import App from './src/App'
import { createBrowserRouter } from "react-router-dom";
import ProductCard from './src/ProductList/ProductCard';

export const router = createBrowserRouter([
{
    path: '/',
    element: <App />,
    children: [
        {
            index: true,
            element: <ProductCard />
        }
    ]
}
])