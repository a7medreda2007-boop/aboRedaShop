import styles from "./ProductDetails.module.css";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader";
import ButtonLoader from "../ButtonLoader/ButtonLoader";
import { CartContext } from "../../context/CartContext/CartContext";
import  toast,{Toaster}  from "react-hot-toast";

export default function ProductDetails() {
  let { addProductToCart } = useContext(CartContext);
  let { id } = useParams();
  let [productDetails, setProductDetails] = useState(null);
  let [isAdding, setIsAdding] = useState(false);

  async function addProduct(productId) {
    setIsAdding(true);
    let response = await addProductToCart(productId);
    try {
      
      console.log(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsAdding(false);
    }
    response.data.status == "success"
      ? toast.success(response.data.message)
      : toast.error(response.data.message);
  }

  function getProductDetails() {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then((response) => {
        setProductDetails(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getProductDetails();
  }, [id]);

  if (!productDetails) {
    return <Loader />;
  }

  return (
    <div className="container my-5">
      <div className="row align-items-center g-4">
        <div className="col-md-4">
          <img
            src={productDetails.imageCover}
            alt={productDetails.title}
            className="w-100 img-fluid"
          />
        </div>
        <div className="col-md-8">
          <h1>{productDetails.title}</h1>
          <p className="text-muted">{productDetails.description}</p>
          <p className="fw-semibold">{productDetails.category?.name}</p>
          <div className="d-flex justify-content-between align-items-center my-3">
            <span className="fw-bold">{productDetails.price} EGP</span>
            <span>
              {productDetails.ratingsQuantity}{" "}
              <i className="fas fa-star text-warning"></i>
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              addProduct(productDetails.id);
            }}
            disabled={isAdding}
            className="btn btn-dark d-inline-flex justify-content-center align-items-center"
          >
            {isAdding ? <ButtonLoader /> : "Add To Cart"}
          </button>
        </div>
      </div>
      <Toaster/>
    </div>
  );
}
