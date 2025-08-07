import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/ui/navbar";

function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <footer>footer</footer>
    </>
  );
}

export default MainLayout;
