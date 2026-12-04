import { UserContext } from "./userContext";
import { useEffect, useState } from "react";
export function UserContextProvider(props) {
  let [isLogin, setIsLogin] = useState(null);
  useEffect(() => {
    if (localStorage.getItem("userToken") !== null) {
      setIsLogin(localStorage.getItem("userToken"));
    }
  }, []);
  return (
    <UserContext.Provider value={{ isLogin, setIsLogin }}>
      {props.children}
    </UserContext.Provider>
  );
}
