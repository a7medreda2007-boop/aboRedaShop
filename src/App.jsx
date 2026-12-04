import "./App.css";
import { UserContextProvider } from "./context/userContext/userContextPrvider";
import { CartContextProvider } from "./context/CartContext/CartContextProvider.jsx";
import { RouterProvider } from "react-router-dom";
import { Router } from "./Router.jsx";
import {Toaster} from 'react-hot-toast';

function App() {
  return (
    <>
    <CartContextProvider>
      <UserContextProvider>
        <RouterProvider router={Router} />
        <Toaster/>
      </UserContextProvider>
      </CartContextProvider>

    </>
  );
}

export default App;
