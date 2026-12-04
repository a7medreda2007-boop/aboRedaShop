// import React from "react";
import { Outlet } from "react-router-dom";
import  Nav  from "../Nav/Nav";
import  Footer  from "../Footer/Footer";
// import  Register  from "../Register/Register";

export default function Layout(){
    return(
        <>
        <Nav/>
        <main>
            <Outlet/>
        </main>
        <Footer/>
        </>
    )
}