import { ThreeDots } from "react-loader-spinner";

export default function ButtonLoader() {
  return (
    <div className="d-inline-flex justify-content-center align-items-center">
      <ThreeDots
        visible={true}
        height="20"
        width="35"
        color="#ffffff"
        radius="4"
        ariaLabel="three-dots-loading"
      />
    </div>
  );
}