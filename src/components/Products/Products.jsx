import styles from "./Products.module.css";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";
import { Link } from "react-router-dom";
import ButtonLoader from "../ButtonLoader/ButtonLoader";
import { CartContext } from "../../context/CartContext/CartContext";
import toast, { Toaster } from "react-hot-toast";
export default function Products() {
  let { addProductToCart } = useContext(CartContext);
  let [products, setProducts] = useState([]);
  let [isLoading, setIsLoading] = useState(true);
  let [isAdding, setIsAdding] = useState(false);
  let [addingProductId, setAddingProductId] = useState(null);
  async function addProduct(productId) {
    setAddingProductId(productId);
    try {
      let response = await addProductToCart(productId);
      console.log(response);
      response?.data?.status == "success"
        ? toast.success(response.data.message)
        : toast.error(response?.data?.message || "Failed to add product");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setAddingProductId(null);
    }
  }
  async function getProducts() {
    await axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then((response) => {
        console.log(response.data.data);
        setProducts(response.data.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      });
  }

  useEffect(() => {
    getProducts();
  }, []);
  return (
    <div className="container">
      {!isLoading ? (
        <div>
          {products.map((productInfo) => (
            <div className=" w-25 " key={productInfo.id}>
              <Link to={`/productDetails/${productInfo.id}`}>
                <img src={productInfo.imageCover} alt="" className="w-100" />
                <p>{productInfo.category.name}</p>
                <p>{productInfo.title.split(" ").slice(0, 3)}</p>
                <div className="d-flix justify-content-between">
                  <span>{productInfo.price} EGP</span>
                  <span>
                    {productInfo.ratingsQuantity}{" "}
                    <i className="fas fa-star text-warning"></i>
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => {
                  addProduct(productInfo.id);
                }}
                disabled={addingProductId === productInfo.id}
                className="btn btn-dark d-inline-flex justify-content-center align-items-center"
              >
                {addingProductId === productInfo.id ? (
                  <ButtonLoader />
                ) : (
                  "Add To Cart"
                )}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <Loader />
      )}
      <Toaster />
    </div>
  );
}
