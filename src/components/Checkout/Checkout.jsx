import axios from "axios";
import { useFormik } from "formik";
import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as Yup from "yup";
import { CartContext } from "../../context/CartContext/CartContext";

export default function Chickout() {
  let { cartId } = useParams();
  let { getProductToCart } = useContext(CartContext);
  let [cartItems, setCartItems] = useState([]);

  let headers = { token: localStorage.getItem("userToken") };

  async function getCartSummary() {
    try {
      let response = await getProductToCart();
      setCartItems(response?.data?.data?.products || []);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getCartSummary();
  }, []);

  async function handleChickout(formData) {
    console.log(formData);
    try {
      let { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
        { shippingAddress: formData },
        { headers: headers, params: { url: window.location.origin } },
      );
      console.log(data);
      if (data?.status === "success" && data?.session?.url) {
        window.location.href = data.session.url;
      }
    } catch (error) {
      console.log(error);
    }
  }

  let validation = Yup.object({
    details: Yup.string()
      .required("Name is repuired")
      .min(3, "Min length is 3"),

    phone: Yup.string()
      .required("Phone is repuired")
      .matches(/^01[1250][0-9]{8}$/, "Phone is not valid"),
    city: Yup.string().required("City is repuired"),
  });
  let formik = useFormik({
    initialValues: {
      details: "",

      city: "",
      phone: "",
    },
    validationSchema: validation,
    onSubmit: handleChickout,
  });

  return (
    <section className="py-3 py-md-5 py-xl-8">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="mb-5">
              <h2 className="display-5 fw-bold text-center">Chickout</h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <div className="row gy-5 justify-content-center">
              <div className="col-12 col-lg-5">
                <form onSubmit={formik.handleSubmit}>
                  <div className="row gy-3 overflow-hidden">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.details && formik.errors.details ? "is-invalid" : ""}`}
                          name="details"
                          value={formik.values.details}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="details"
                          placeholder="Name"
                          required
                        />
                        <label htmlFor="details" className="form-label">
                          Name
                        </label>
                        {formik.touched.details && formik.errors.details ? (
                          <div className="text-danger">
                            {formik.errors.details}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="tel"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.phone && formik.errors.phone ? "is-invalid" : ""}`}
                          name="phone"
                          value={formik.values.phone}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="phone"
                          placeholder="Phone"
                          required
                        />
                        <label htmlFor="phone" className="form-label">
                          Phone
                        </label>
                        {formik.touched.phone && formik.errors.phone ? (
                          <div className="text-danger">
                            {formik.errors.phone}
                          </div>
                        ) : null}
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="text"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.city && formik.errors.city ? "is-invalid" : ""}`}
                          name="city"
                          value={formik.values.city}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="city"
                          placeholder="city"
                          required
                        />
                        <label htmlFor="city" className="form-label">
                          city
                        </label>
                        {formik.touched.city && formik.errors.city ? (
                          <div className="text-danger">
                            {formik.errors.city}
                          </div>
                        ) : null}
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="d-grid">
                        <button
                          className="btn btn-lg btn-dark rounded-0 fs-6"
                          type="submit"
                        >
                          Chickout
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              <div className="col-12 col-lg-2 d-flex align-items-center justify-content-center">
                <div
                  className="bg-dark h-100 d-none d-lg-block"
                  style={{ width: 1, "--bs-bg-opacity": ".1" }}
                />
                <div
                  className="bg-dark w-100 d-lg-none"
                  style={{ height: 1, "--bs-bg-opacity": ".1" }}
                />
              </div>
              <div className="col-12 col-lg-5 d-flex align-items-center">
                <div className="d-flex gap-3 flex-column w-100">
                  <h5 className="fw-bold mb-1">Order Summary</h5>
                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="d-flex align-items-center gap-3 border-bottom pb-2"
                    >
                      <img
                        src={item.product?.imageCover}
                        alt={item.product?.title}
                        width="55"
                        height="55"
                        style={{ objectFit: "cover" }}
                      />
                      <div className="flex-grow-1">
                        <div className="fw-semibold">{item.product?.title}</div>
                        <small className="text-muted">Qty: {item.count}</small>
                      </div>
                      <strong>{item.price} EGP</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
