import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import UserLogin from "./component/Userlogin";
import ForgotPassword from "./component/ForgotPass";
import Dashboard from "./component/Dashboard";
import ProtectedRoute from "./component/ProtectedRoute";
import Product from "./component/Product";
import Cart from "./component/Cart";
import { CartProvider } from "./component/CartContext";
import PurchaseHistory from "./component/PurchaseHistory";
import UserSignup from "./component/UserSignup";
import OrderConfirmation from "./component/OrderConfirmation";
import Categories from "./component/Categories";
import Home from "./component/Home";
import About from "./component/About";
import Navbar from "./component/Navbar";
import Navbar1 from "./component/Navbar1";
import PaymentPage from "./component/PaymentPage";
import Masala from "./component/Masala";
import Biscuts from "./component/Biscuts";
import Electronic from "./component/Electronic";
import MakeUp from "./component/MakeUp";
import HomeClean from "./component/HomeClean";

const App = () => {
  const location = useLocation();
  const hideNavbarRoutes = ["/","/signup",  "/forgot-password"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <CartProvider>
      
      {!shouldHideNavbar && (
        <>
          <Navbar />
          <Navbar1 />
        </>
      )}
      <main>
      
        <Routes>
             
         
           <Route path="/" element={<UserLogin />} />
          <Route path="/signup" element={<UserSignup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
         
            <Route path="/home" element={<Home />} />
            <Route
            path="/categories/:categoryName"
            element={
              <ProtectedRoute>
                <Categories />
              </ProtectedRoute>
            }
          />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/about" element={<About />} />
          
          <Route path="/product" element={<Product />} />

           <Route path="/masala" element={<Masala />} />
            <Route path="/biscuts" element={<Biscuts />} />
             <Route path="/electronic" element={<Electronic />} />
          
           <Route path="/makeup" element={<MakeUp />} />
           <Route path="/homeclean" element={<HomeClean />} />


          <Route path="/cart" element={<Cart />} />
          <Route path="/orderConfirmation" element={<OrderConfirmation />} />
          <Route path="/purchaseHistory" element={<PurchaseHistory />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
        
      </main>
    </CartProvider>
  );
};
export default App;
