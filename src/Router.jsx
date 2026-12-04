import { createBrowserRouter } from "react-router-dom";
import Home from "./components/Home/Home";
import Layout from "./components/Layout/Layout";
import Products from "./components/Products/Products";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Cart from "./components/Cart/Cart";
import Login from "./components/Login/Login";
import Brands from "./components/Brands/Brands"
import Register from "./components/Register/Register";
import Checkout from "./components/Checkout/Checkout";
import Allorders from "./components/Allorders/Allorders";
import NonFound from "./components/NonFound/NonFound";
import RroductedRoutes from "../src/components/ProductedRoutes/ProductedRoutes";
export const Router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <RroductedRoutes>
            {" "}
            <Home />
          </RroductedRoutes>
        ),
      },
      {
        path: "products",
        element: (
          <RroductedRoutes>
            <Products />{" "}
          </RroductedRoutes>
        ),
      },
      {
        path: "brands",
        element: (
          <RroductedRoutes>
            <Brands />{" "}
          </RroductedRoutes>
        ),
      },
      {
        path: "ProductDetails/:id",
        element: (
          <RroductedRoutes>
            <ProductDetails />{" "}
          </RroductedRoutes>
        ),
      },
      {
        path: "cart",
        element: (
          <RroductedRoutes>
            {" "}
            <Cart />
          </RroductedRoutes>
        ),
      },
      {
        path: "checkout/:cartId",
        element: (
          <RroductedRoutes>
            {" "}
            <Checkout />
          </RroductedRoutes>
        ),
      },
      {
        path: "allorders",
        element: (
          <RroductedRoutes>
            {" "}
            <Allorders />
          </RroductedRoutes>
        ),
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "*",
        element: <NonFound />,
      },
    ],
  },
]);
