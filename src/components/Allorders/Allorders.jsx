import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";

function getUserIdFromToken(token) {
  try {
    if (!token) return null;
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return null;
    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(base64));
    return decoded?.id || decoded?._id || decoded?.userId || null;
  } catch {
    return null;
  }
}

export default function Allorders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  async function getUserOrders() {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const token = localStorage.getItem("userToken");
      const userId = getUserIdFromToken(token);

      if (!userId) {
        setErrorMsg("Could not identify user account.");
        return;
      }

      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
      );

      const list = Array.isArray(data) ? data : data?.data || [];
      setOrders(list);
    } catch (error) {
      console.log(error);
      setErrorMsg("Failed to load orders.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getUserOrders();
  }, []);

  const orderedList = [...orders].reverse();

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="mb-4 fw-bold">All Orders</h2>

        {isLoading ? (
          <Loader />
        ) : errorMsg ? (
          <div className="alert alert-danger">{errorMsg}</div>
        ) : orderedList.length === 0 ? (
          <div className="alert alert-secondary">No orders found yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Order ID</th>
                  <th scope="col">Date</th>
                  <th scope="col">Total Price</th>
                  <th scope="col">Payment</th>
                </tr>
              </thead>
              <tbody>
                {orderedList.map((order, index) => (
                  <tr key={order._id || order.id}>
                    <td>{index + 1}</td>
                    <td>
                      <code>{order._id || order.id}</code>
                    </td>
                    <td>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )
                        : "-"}
                    </td>
                    <td>
                      <strong>{order.totalOrderPrice ?? 0} EGP</strong>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          order.isPaid ? "bg-success" : "bg-warning text-dark"
                        }`}
                      >
                        {order.isPaid
                          ? "Paid"
                          : order.paymentMethodType || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
