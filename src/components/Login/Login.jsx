import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useContext, useState } from "react";
import { UserContext } from "../../context/userContext/userContext";
import Loader from "../Loader/Loader";
import styles from "./Login.module.css";

export default function Login() {
  let { isLogin, setIsLogin } = useContext(UserContext);
  let [apiError, setApiError] = useState("");
  let [isLoading, setIsLoading] = useState(false);
  let navigate = useNavigate();

  async function handleLogin(valuos) {
    setApiError("");
    setIsLoading(true);
    try {
      let response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        valuos,
      );
      console.log(response);
      if (response.data.message == "success") {
        localStorage.setItem("userToken", response.data.token);
        setIsLogin(response.data.token);
        navigate("/");
      } else {
        setIsLoading(false);
      }
    } catch (err) {
      console.log(err.response?.data?.message);
      console.log(err.response?.data);
      setApiError(err.response?.data?.message || "Something went wrong");
      setIsLoading(false);
    }
  }

  let validation = Yup.object({
    email: Yup.string()
      .required("Email is repuired")
      .email("Enter valid email"),
    password: Yup.string()
      .required("Password is repuired")
      .matches(/^[a-z0-9]{8,16}$/, "password is not valid"),
  });

  let formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validation,
    onSubmit: handleLogin,
  });

  if (isLoading) {
    return <Loader />;
  }

  return (
    <section className="py-3 py-md-5 py-xl-8">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="mb-5">
              <h2 className="display-5 fw-bold text-center">Login</h2>
            </div>
            {apiError ? (
              <div
                className="alert alert-danger d-flex align-items-center"
                role="alert"
              >
                <svg
                  className="bi flex-shrink-0 me-2"
                  role="img"
                  aria-label="Danger:"
                  width={16}
                  height={16}
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                </svg>
                <div>{apiError}</div>
              </div>
            ) : null}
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
                          type="email"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
                          name="email"
                          value={formik.values.email}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="email"
                          placeholder="name@example.com"
                          required
                        />
                        <label htmlFor="email" className="form-label">
                          Email
                        </label>
                        {formik.touched.email && formik.errors.email ? (
                          <div className="text-danger">
                            {formik.errors.email}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="password"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`}
                          name="password"
                          value={formik.values.password}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="password"
                          placeholder="Password"
                          required
                        />
                        <label htmlFor="password" className="form-label">
                          Password
                        </label>
                        {formik.touched.password && formik.errors.password ? (
                          <div className="text-danger">
                            {formik.errors.password}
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
                          Login
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}