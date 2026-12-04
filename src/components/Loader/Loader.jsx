import { ThreeDots } from "react-loader-spinner";
import style from "./Loader.module.css";

export default function Loader() {
  return (
    <div
      className={`d-flex justify-content-center align-items-center ${style.loaderScreen}`}
    >
      <ThreeDots
        visible={true}
        height="64"
        width="64"
        color="#B5502D"
        radius="9"
        ariaLabel="three-dots-loading"
      />
    </div>
  );
}