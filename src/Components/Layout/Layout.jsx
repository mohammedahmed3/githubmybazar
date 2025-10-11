import React from "react";
import { Outlet } from "react-router-dom";
import Logo from "../common/Logo";
import Header from "../Header";

const Layout = () => {
  return (
    <>
      <Header Logo={Logo} />
      <main className="mt-[4.1rem] sm:mt-[4.2rem] md:mt-[4.2rem]">
        <Outlet />
      </main>


    </>
  );
};

export default Layout;
