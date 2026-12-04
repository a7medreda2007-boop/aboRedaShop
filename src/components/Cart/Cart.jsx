import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Cart.module.css";
import { CartContext } from "../../context/CartContext/CartContext";
import Loader from "../Loader/Loader";
export default function Cart() {
  let [cartProduct, setCartProduct] = useState(null);
  let { getProductToCart, deleteProductFromCart, updateProductInCart } =
    useContext(CartContext);
  let [cartInfo, setCartInfo] = useState(null);
  let [isLoading, setIsLoading] = useState(true);
  let [cartId , setCartId] =useState(null)
  async function getProduct() {
    setIsLoading(true);
    try {
      let response = await getProductToCart();
      console.log(response);
      setCartProduct(response?.data?.data);
      setCartInfo(response?.data);
      setCartId(response.data.cartId)
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  async function deleteProduct(id) {
    try {
      let response = await deleteProductFromCart(id);
      console.log(response);
      setCartProduct(response?.data?.data);
      setCartInfo(response?.data);
      setCartId(response.data.cartId)
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  async function updateProduct(id, count) {
    try {
      let response = await updateProductInCart(id, count);
      console.log(response);
      setCartProduct(response?.data?.data);
      setCartInfo(response?.data);
      setCartId(response.data.cartId)
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getProduct();
  }, []);
  return (
    <section className="h-100 gradient-custom">
      <div className="container py-5">
        {isLoading ? (
          <Loader />
        ) : (cartInfo?.data?.products?.length ?? 0) > 0 ? (
          <div className="row d-flex justify-content-center my-4">
            <div className="col-md-8">
              <div className="card mb-4">
                <div className="card-header py-3">
                  <h5 className="mb-0">
                    {`${cartInfo?.numOfCartItems ?? 0} ${(cartInfo?.numOfCartItems ?? 0) === 1 ? "item" : "items"}`}
                  </h5>
                </div>
                {cartProduct?.products?.map((product) => {
                  return (
                    <div key={product._id}>
                      <div className="card-body">
                        <div className="row">
                          <div className="col-lg-3 col-md-12 mb-4 mb-lg-0">
                            {/* Image */}
                            <div
                              className="bg-image hover-overlay hover-zoom ripple rounded"
                              data-mdb-ripple-color="light"
                            >
                              <img
                                src={product.product.imageCover}
                                className="w-100"
                              />
                             
                            </div>
                            {/* Image */}
                          </div>

                          <div className="col-lg-5 col-md-6 mb-4 mb-lg-0">
                            {/* Data */}
                            <p>
                              <strong>{product.product.title}</strong>
                            </p>
                            
                            <button
                              onClick={() => {
                                deleteProduct(product.product.id);
                              }}
                              type="button"
                              data-mdb-button-init
                              data-mdb-ripple-init
                              className="btn btn-danger btn-sm me-1 mb-2"
                              data-mdb-tooltip-init
                              title="Remove item"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>

                          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
                            {/* Quantity */}
                            <div
                              className="d-flex mb-4"
                              style={{ maxWidth: "300px" }}
                            >
                              <button
                                data-mdb-button-init
                                data-mdb-ripple-init
                                className="btn btn-primary px-3 me-2"
                                onClick={() => {
                                  updateProduct(
                                    product.product.id,
                                    product.count - 1,
                                  );
                                }}
                              >
                                <i className="fas fa-minus"></i>
                              </button>
                              <span>{product.count}</span>
                              <button
                                data-mdb-button-init
                                data-mdb-ripple-init
                                className="btn btn-primary px-3 ms-2"
                                onClick={() => {
                                  updateProduct(
                                    product.product.id,
                                    product.count + 1,
                                  );
                                }}
                              >
                                <i className="fas fa-plus"></i>
                              </button>
                            </div>
                            {/* Quantity */}

                            {/* Price */}
                            <p className="text-start text-md-center">
                              <strong>{product.price} EGP</strong>
                            </p>
                            {/* Price */}
                          </div>
                        </div>
                        <hr className="my-4" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="card mb-4 mb-lg-0">
                <div className="card-body">
                  <p>
                    <strong>We accept</strong>
                  </p>
                  <img
                    className="me-2"
                    width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/visa.svg"
                    alt="Visa"
                  />
                  <img
                    className="me-2"
                    width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/amex.svg"
                    alt="American Express"
                  />
                  <img
                    className="me-2"
                    width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/mastercard.svg"
                    alt="Mastercard"
                  />
                  <img
                    className="me-2"
                    width="75px"
                    src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                    alt="PayPal acceptance mark"
                  />
                </div>
              </div>
            </div>
            
              <div className="col-md-4">
                <div className="card mb-4">
                  <div className="card-header py-3">
                    <h5 className="mb-0">Summary</h5>
                  </div>
                  <div className="card-body">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                        <div>
                          <strong>Total amount</strong>
                        </div>
                        <span>
                          <strong>{cartInfo?.data?.totalCartPrice} EGP</strong>
                        </span>
                      </li>
                    </ul>

                    <Link to={`/checkout/${cartId}`} ><button
                      type="button"
                      data-mdb-button-init
                      data-mdb-ripple-init
                      className="btn btn-primary btn-lg btn-block"
                    >
                      Go to checkout
                    </button></Link>
                  </div>
                </div>
              </div>
           
          </div>
        ) : (
          <div className="text-center py-5">
            <i className="fa-solid fa-face-frown fa-4x"></i>{" "}
            <p className="fs-3 mb-0">Nothing in your cart yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
