import axios from "axios";
import { CartContext } from "./CartContext";

export function CartContextProvider(props) {
  let headers = {
    token: localStorage.getItem("userToken"),
  };
  async function addProductToCart(productId) {
    return axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        {
          productId: productId,
        },
        { headers: headers },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  async function getProductToCart() {
    return axios
      .get("https://ecommerce.routemisr.com/api/v1/cart", { headers: headers })
      .then((response) => response)
      .catch((error) => error);
  }

  async function deleteProductFromCart(productId) {
    return axios
      .delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
        headers: headers,
      })
      .then((response) => response)
      .catch((error) => error);
  }
  async function updateProductInCart(id, count) {
    return axios
      .put(
        `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
        { count: count },
        {
          headers: headers,
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  return (
    <CartContext.Provider
      value={{ addProductToCart, getProductToCart, deleteProductFromCart ,updateProductInCart }}
    >
      {props.children}
    </CartContext.Provider>
  );
}
