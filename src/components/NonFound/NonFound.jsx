import notFoundImg from "../../assets/notFoundImg.png";
import styles from "./NonFound.module.css";
export default function NonFound() {
  return (
    <div
      className="d-flex justify-content-center align-items-center p-3"
      style={{ minHeight: "70vh" }}
    >
      <img
        src={notFoundImg}
        alt="404 Not Found"
        className="img-fluid"
        style={{ maxWidth: "420px", maxHeight: "65vh", objectFit: "contain" }}
      />
    </div>
  );
}
