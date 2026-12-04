import styles from "./Register.module.css";
import axios from "axios";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useContext, useState } from "react";
import { UserContext } from "../../context/userContext/userContext";

export default function Register() {
  let { isLogin, setIsLogin } = useContext(UserContext);

  let [apiError, setApiError] = useState("");
  let navigate = useNavigate();

  async function handleRegister(valuos) {
    try {
      let response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        valuos,
      );
      console.log(response);
      if (response.data.message == "success") {
        localStorage.setItem("userToken", response.data.token);
        setIsLogin(response.data.token);
        navigate("/login");
      }
    } catch (err) {
      console.log(err.response.data.message);
      console.log(err.response.data);
      setApiError(err.response.data.message);
    }
  }

  let validation = Yup.object({
    name: Yup.string().required("Name is repuired").min(3, "Min length is 3"),
    email: Yup.string()
      .required("Email is repuired")
      .email("Enter valid email"),
    phone: Yup.string()
      .required("Phone is repuired")
      .matches(/^01[1250][0-9]{8}$/, "Phone is not valid"),
    password: Yup.string()
      .required("Password is repuired")
      .matches(/^[a-z0-9]{8,16}$/, "password is not valid"),
    rePassword: Yup.string()
      .required("confirm password is repuired")
      .oneOf([Yup.ref("password")], "Passwords must match"),
  });
  let formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: validation,
    onSubmit: handleRegister,
  });

  return (
    <section className="py-3 py-md-5 py-xl-8">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="mb-5">
              <h2 className="display-5 fw-bold text-center">Register</h2>
              <p className="text-center m-0">
                Already have an account?{" "}
                <Link to="/login" className="link-primary text-decoration-none">
                  Login
                </Link>
              </p>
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
                          type="text"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.name && formik.errors.name ? "is-invalid" : ""}`}
                          name="name"
                          value={formik.values.name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="name"
                          placeholder="Name"
                          required
                        />
                        <label htmlFor="name" className="form-label">
                          Name
                        </label>
                        {formik.touched.name && formik.errors.name ? (
                          <div className="text-danger">
                            {formik.errors.name}
                          </div>
                        ) : null}
                      </div>
                    </div>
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
                      <div className="form-floating mb-3">
                        <input
                          type="password"
                          className={`form-control border-0 border-bottom rounded-0 ${formik.touched.rePassword && formik.errors.rePassword ? "is-invalid" : ""}`}
                          name="rePassword"
                          value={formik.values.rePassword}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          id="rePassword"
                          placeholder="Confirm password"
                          required
                        />
                        <label htmlFor="rePassword" className="form-label">
                          Confirm password
                        </label>
                        {formik.touched.rePassword &&
                        formik.errors.rePassword ? (
                          <div className="text-danger">
                            {formik.errors.rePassword}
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
                          REGISTER
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              <div className="col-12 col-lg-2 d-flex align-items-center justify-content-center gap-3 flex-lg-column">
                <div
                  className="bg-dark h-100 d-none d-lg-block"
                  style={{ width: 1, "--bs-bg-opacity": ".1" }}
                />
                <div
                  className="bg-dark w-100 d-lg-none"
                  style={{ height: 1, "--bs-bg-opacity": ".1" }}
                />
                <div>or</div>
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
                  <a
                    href="#!"
                    className="btn bsb-btn-2xl btn-outline-dark rounded-0 d-flex align-items-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      fill="currentColor"
                      className="bi bi-google text-danger"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15.545 6.558a9.42 9.42 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.689 7.689 0 0 1 5.352 2.082l-2.284 2.284A4.347 4.347 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.792 4.792 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.702 3.702 0 0 0 1.599-2.431H8v-3.08h7.545z" />
                    </svg>
                    <span className="ms-2 fs-6 flex-grow-1">
                      Continue with Google
                    </span>
                  </a>
                  <a
                    href="#!"
                    className="btn bsb-btn-2xl btn-outline-dark rounded-0 d-flex align-items-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      fill="currentColor"
                      className="bi bi-apple text-dark"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282Z" />
                    </svg>
                    <span className="ms-2 fs-6 flex-grow-1">
                      Continue with Apple
                    </span>
                  </a>
                  <a
                    href="#!"
                    className="btn bsb-btn-2xl btn-outline-dark rounded-0 d-flex align-items-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={16}
                      height={16}
                      fill="currentColor"
                      className="bi bi-facebook text-primary"
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                    </svg>
                    <span className="ms-2 fs-6 flex-grow-1">
                      Continue with Facebook
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
