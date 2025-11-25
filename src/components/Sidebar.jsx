import React, { useEffect, useState } from "react";
import logo from "../assets/images/logo.png";

const Sidebar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Initial check and event listener for resize
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMenuClick = (menu) => {
    if (activeMenu === menu) {
      setActiveMenu(null); // Collapse if already active
    } else {
      setActiveMenu(menu); // Expand the clicked menu
    }
  };

  return (
    <nav className={`sidebar-wrapper ${windowWidth <= 768 ? "" : "pinned"}`}>
      <div className="sidebar-brand">
        <a href="index-2.html" className="logo">
          <img src={logo} alt="Admin Dashboard" />
        </a>
      </div>

      <div className="sidebarMenuScroll">
        <ul className="sidebar-menu">
          <li className={`treeview ${activeMenu === "dashboards" ? "active" : ""}`}>
            <a href="#!" onClick={() => handleMenuClick("dashboards")}>
              <i className="icon-house_siding gradient-orange"></i>
              <span className="menu-text">Dashboards</span>
            </a>
            <ul
              className="treeview-menu"
              style={{
                display: activeMenu === "dashboards" ? "block" : "none",
                transition: "all 0.3s ease",
              }}
            >
              <li>
                <a href="index-2.html" className="active-sub">
                  Dashboard
                </a>
              </li>
              <li><a href="dashboard2.html">Dashboard 2</a></li>
              <li><a href="dashboard3.html">Dashboard 3</a></li>
              <li><a href="layout.html">Layout</a></li>
            </ul>
          </li>

          <li className={`treeview ${activeMenu === "product" ? "active" : ""}`}>
            <a href="#!" onClick={() => handleMenuClick("product")}>
              <i className="icon-settings_input_svideo gradient-teal"></i>
              <span className="menu-text">Product</span>
            </a>
            <ul
              className="treeview-menu"
              style={{
                display: activeMenu === "product" ? "block" : "none",
                transition: "all 0.3s ease",
              }}
            >
              <li><a href="orders.html">Orders</a></li>
              <li><a href="products.html">Products</a></li>
              <li><a href="view-cart.html">Shopping Cart</a></li>
              <li><a href="checkout.html">Billing Details</a></li>
              <li><a href="customers.html">Customers</a></li>
              <li><a href="add-product.html">Add Product</a></li>
              <li><a href="reviews.html">Reviews</a></li>
            </ul>
          </li>

          {/* Add other menu items similarly */}
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
