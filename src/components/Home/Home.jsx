import { Link } from "react-router-dom";
import brandImg from "../../assets/navBarLogo.png";
import style from"./Home.module.css"

export default function Home() {
  const features = [
    {
      icon: "fa-bolt",
      title: "Fast & Smooth Experience",
      desc: "Browse products and manage your cart effortlessly without clutter or delays.",
    },
    {
      icon: "fa-tags",
      title: "Curated Brands",
      desc: "Explore trusted brands and pick what fits your style and daily needs.",
    },
    {
      icon: "fa-shield-halved",
      title: "Clear Checkout Flow",
      desc: "Review your order summary, enter shipping details, and complete payment cleanly.",
    },
    {
      icon: "fa-clock-rotate-left",
      title: "Order Tracking",
      desc: "Keep track of every order you place with dates, totals, and status in All Orders.",
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Pick Your Items",
      desc: "Head over to Products or Brands and add what you want straight to your cart.",
    },
    {
      num: "02",
      title: "Review & Checkout",
      desc: "Check quantities in your cart, review your order summary, and fill in your address.",
    },
    {
      num: "03",
      title: "Track Your Orders",
      desc: "Complete checkout and view your order history anytime inside All Orders.",
    },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="py-5 bg-light border-bottom">
        <div className="container py-3">
          <div className="row align-items-center gy-4">
            <div className="col-12 col-lg-7">
              <span className="badge bg-dark text-white rounded-0 px-3 py-2 mb-3">
                Welcome to Abo Reda Shop
              </span>
              <h1 className="display-5 fw-bold mb-3">
                Simple, Reliable Shopping Built Around You
              </h1>
              <p className="lead text-muted mb-4">
                Abo Reda Shop brings together everyday picks, clear pricing, and
                a straightforward checkout flow so you can shop with confidence
                from start to finish.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="btn btn-dark btn-lg rounded-0 px-4"
                >
                  Browse Products
                </Link>
                <Link
                  to="/brands"
                  className="btn btn-outline-dark btn-lg rounded-0 px-4"
                >
                  Explore Brands
                </Link>
               
              </div>
            </div>

            <div className="col-12 col-lg-5 text-center">
              <div className="p-4 bg-white border shadow-sm">
                <img
                  src={brandImg}
                  alt="Abo Reda Shop"
                  className="img-fluid mx-auto d-block"
                  style={{ maxHeight: "240px", objectFit: "contain" }}
                />
                <div className="mt-3 pt-3 border-top">
                  <div className="fw-bold fs-5">Abo Reda Shop</div>
                  <small className="text-muted">
                    Quality picks • Easy cart • Clear order history
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12 col-lg-8">
              <h2 className="fw-bold mb-3">About Abo Reda Shop</h2>
              <p className="text-muted fs-6 mb-0">
                We built Abo Reda Shop around one clear idea: online shopping
                should be direct, transparent, and easy to use. Every step—from
                exploring items and adjusting quantities to checking out and
                reviewing past orders—is designed to stay clear and hassle-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-5 bg-light border-top border-bottom">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">What Sets Us Apart</h2>
            <p className="text-muted mb-0">
              Practical details that make every visit smoother
            </p>
          </div>

          <div className="row g-4">
            {features.map((item) => (
              <div key={item.title} className="col-12 col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm rounded-0 p-3">
                  <div className="card-body">
                    <div className="mb-3 text-dark">
                      <i className={`fa-solid ${item.icon} fa-2x`}></i>
                    </div>
                    <h5 className="fw-bold">{item.title}</h5>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">How It Works</h2>
            <p className="text-muted mb-0">
              Three quick steps from browsing to order confirmation
            </p>
          </div>

          <div className="row g-4">
            {steps.map((step) => (
              <div key={step.num} className="col-12 col-md-4">
                <div className="p-4 border h-100 bg-white">
                  <span className="display-6 fw-bold text-secondary d-block mb-2">
                    {step.num}
                  </span>
                  <h5 className="fw-bold">{step.title}</h5>
                  <p className="text-muted small mb-0">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-5 bg-dark text-white">
        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div>
            <h3 className="fw-bold mb-1">Ready to start shopping?</h3>
            <p className="text-white-50 mb-0">
              Discover full listings in Products or check your saved cart items.
            </p>
          </div>
          <div className="d-flex gap-2">
            <Link
              to="/products"
              className="btn btn-light rounded-0 px-4 fw-semibold"
            >
              Shop Now
            </Link>
           
          </div>
        </div>
      </section>
    </div>
  );
}
