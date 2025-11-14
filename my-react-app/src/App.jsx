import React, { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import PlaceOrder from "./pages/placeOrder/PlaceOrder";
import Footer from "./components/footer/Footer";
import LogInPopUp from "./components/logInPopUp/LogInPopUp";

const App = () => {

  const [showLogIn,setShowLogIn] = useState(false);

  return (
    <>
    {showLogIn?<LogInPopUp setShowLogIn={setShowLogIn}/>:<></>}
      <div className="app">
        <Navbar setShowLogIn={setShowLogIn} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
