import styles from "./Nav.module.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/navBarLogo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext/userContext";

export default function Nav() {
  let navigate = useNavigate();
  let { isLogin, setIsLogin } = useContext(UserContext);
  const [showNav, setShowNav] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  function logOut() {
    localStorage.removeItem("userToken");
    setIsLogin(null);
    navigate("/login");
  }

  useEffect(() => {
    let lastScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 80);
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNav(false);
      } else if (currentScrollY < lastScrollY) {
        setShowNav(true);
      }

      lastScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg ${showNav ? styles.navVisible : styles.navHidden} ${isScrolled ? styles.navScrolled : ""}`}
    >
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="aboRedaShop logo" height="40" />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          {isLogin ? (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink
                  end
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to="/"
                >
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to="/products"
                >
                  Products
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to="/brands"
                >
                  Brands
                </NavLink>
              </li>
            </ul>
          ) : null}

          <div className="d-flex align-items-center gap-3 ms-auto">
            {isLogin ? (
              <>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to="/cart"
                >
                  <FontAwesomeIcon
                    icon={faCartShopping}
                    style={{ color: "rgb(255, 212, 59)" }}
                  />
                  <p> cart</p>
                </NavLink>

                <button
                  type="button"
                  className="nav-link btn btn-link text-decoration-none p-0"
                  onClick={logOut}
                >
                  <FontAwesomeIcon
                    icon={faRightFromBracket}
                    style={{ color: "rgb(255, 212, 59)" }}
                  />
                  <p> logout</p>
                </button>
              </>
            ) : (
              <>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to="/login"
                >
                  Login
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  to="/register"
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
