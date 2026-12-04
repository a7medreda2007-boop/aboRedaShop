import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";
import style from './Brands.module.css';
export default function Brands() {
  let [brands, setBrands] = useState([]);
  let [isLoading, setIsLoading] = useState(true);

  async function getBrands() {
    await axios
      .get("https://ecommerce.routemisr.com/api/v1/brands")
      .then((response) => {
        console.log(response.data.data);
        setBrands(response.data.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false);
      });
  }

  useEffect(() => {
    getBrands();
  }, []);
  return (
    <div className="container">
      {!isLoading ? (
        <div>
          {brands.map((brand) => (
            <div className=" w-25 " key={brand._id}>
              <img src={brand.image} alt={brand.name} />
              <samp>{brand.name}</samp>
            </div>
          ))}
        </div>
      ) : (
        <Loader />
      )}
    </div>
  );
}
