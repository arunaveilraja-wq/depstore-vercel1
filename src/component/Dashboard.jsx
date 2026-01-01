// import React, { useState } from "react";
// import "./Dashboard.css";
// import Navbar from "./Navbar";
// import Navbar1 from "./Navbar1";
// import Product from "./Product";
// import Masala from "./Masala";
// import Biscuts from "./Biscuts";
// import Electronic from "./Electronic";

// const Dashboard = () => {
//   const [activeCategory, setActiveCategory] = useState("product");

//   const renderCategory = () => {
//     switch (activeCategory) {
//       case "product":
//         return<Product/>;
//       case "masala":
//         return <Masala />;
//       case "biscuts":
//         return <Biscuts />;
//       case "electronic":
//         return <Electronic />;
//       default:
//         return <Product category={activeCategory}/>;
//     }
//   };

//   return (
//     <div className="dashboard">
    
//         <Navbar1 activeCategory={activeCategory}  setActiveCategory={setActiveCategory} /> 

//         <div className="main-content">{renderCategory()}</div>
      
//     </div>
//   );
// };

// export default Dashboard;


import React from "react";
import "./Dashboard.css";
import Navbar from "./Navbar";
import Navbar1 from "./Navbar1";

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Keep top navbars if App renders them, otherwise you can remove these */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome — choose a category from the Products menu.</p>
      </div>

      <div className="main-content">
        {/* Dashboard content — you can place highlights, quick links, or promotional cards here */}
        <p>Use the Products menu to view all items.</p>
      </div>
    </div>
  );
};

export default Dashboard;