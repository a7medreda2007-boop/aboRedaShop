import { createContext } from "react";
const headers = {
  token: localStorage.getItem("userToken"),
};
export let CartContext = createContext("userToken")
