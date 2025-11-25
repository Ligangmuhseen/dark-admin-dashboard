import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import logo from "../assets/images/logo.png";

const Layout = () => {
  const [isSidebarToggled, setIsSidebarToggled] = useState(false);

  const handleToggleSidebar = () => {
    setIsSidebarToggled((prev) => !prev);
  };
  return (
    <div className={`page-wrapper ${isSidebarToggled ? "toggled" : ""}`}>
    <Sidebar/>
    
      {/* <!-- *************
       ************ Main container start *************
       ************* --> */}
      <div className="main-container">
        {/* <!-- Page header starts --> */}
        <div className="page-header">
          {/* <!-- Breadcrumb container start --> */}
          <div className="breadcrumb-container">
            {/* <!-- Toggle sidebar start --> */}
            <div className="toggle-sidebar" onClick={handleToggleSidebar}>
              <i className="icon-menu"></i>
            </div>
            {/* <!-- Toggle sidebar end --> */}

            {/* <!-- App brand start --> */}
            <div className="app-brand-sm">
              <a href="index-2.html" className="d-xl-none d-lg-block">
                <img
                  src={logo}
                  className="logo"
                  alt="Costech Logo"
                />
              </a>
            </div>
            {/* <!-- App brand end --> */}

            {/* <!-- Breadcrumb start --> */}
            <ol className="breadcrumb d-xl-flex d-none">
              <li className="breadcrumb-item">
                <i className="icon-house_siding"></i>
                <a href="index-2.html">Home</a>
              </li>
              <li
                className="breadcrumb-item breadcrumb-active"
                aria-current="page"
              >
                Dashboard
              </li>
            </ol>
            {/* <!-- Breadcrumb end --> */}
          </div>
          {/* <!-- Breadcrumb container end --> */}

          {/* <!-- Header actions ccontainer start --> */}
          <div className="header-actions-container">
            {/* <!-- Search container start --> */}
            <div className="search-container d-lg-block d-none">
              {/* <!-- Search input group start --> */}
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  id="searchAny"
                  placeholder="Search..."
                />
                <button className="btn" type="button">
                  <i className="icon-search"></i>
                </button>
              </div>
              {/* <!-- Search input group end --> */}
            </div>
            {/* <!-- Search container end --> */}

            {/* <!-- Header actions start --> */}
            <ul className="header-actions">
              <li className="dropdown d-none d-xl-block">
                <a
                  href="#"
                  id="countries"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                >
                  <img
                    src="assets/images/flags/1x1/gb.svg"
                    className="flag-img"
                    alt="Bootstrap gallery"
                  />
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end mini"
                  aria-labelledby="countries"
                >
                  <div className="country-container">
                    <a href="index-2.html">
                      <img
                        src="assets/images/flags/1x1/us.svg"
                        alt="Admin Themes"
                      />
                    </a>
                    <a href="index-2.html">
                      <img
                        src="assets/images/flags/1x1/in.svg"
                        alt="Bootstrap Dashboards"
                      />
                    </a>
                    <a href="index-2.html">
                      <img
                        src="assets/images/flags/1x1/br.svg"
                        alt="Bootstrap Themes"
                      />
                    </a>
                    <a href="index-2.html">
                      <img
                        src="assets/images/flags/1x1/tr.svg"
                        alt="Bootstrap Admin Dashboards"
                      />
                    </a>
                    <a href="index-2.html">
                      <img
                        src="assets/images/flags/1x1/id.svg"
                        alt="Bootstrap Dashboards"
                      />
                    </a>
                  </div>
                </div>
              </li>
              <li className="dropdown d-none d-xl-block">
                <a
                  href="#"
                  id="bookmarks"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                >
                  <i className="icon-star_outline"></i>
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end lrg"
                  aria-labelledby="bookmarks"
                >
                  <div className="bookmarks-container">
                    <a href="#" className="bookmark-block">
                      <img
                        src="assets/images/social/dribbble.svg"
                        alt="Bootstrap Dashboards"
                      />
                      <h5>Dribbble</h5>
                    </a>
                    <a href="#" className="bookmark-block">
                      <img
                        src="assets/images/social/behance.svg"
                        alt="Bootstrap Dashboards"
                      />
                      <h5>Behance</h5>
                    </a>
                    <a href="#" className="bookmark-block">
                      <img
                        src="assets/images/social/evernote.svg"
                        alt="Bootstrap Dashboards"
                      />
                      <h5>Evernote</h5>
                    </a>
                    <a href="#" className="bookmark-block">
                      <img
                        src="assets/images/social/dropbox.svg"
                        alt="Bootstrap Dashboards"
                      />
                      <h5>Dropbox</h5>
                    </a>
                    <a href="#" className="bookmark-block">
                      <img
                        src="assets/images/social/amazon.svg"
                        alt="Bootstrap Dashboards"
                      />
                      <h5>Amazon</h5>
                    </a>
                    <a href="#" className="bookmark-block">
                      <img
                        src="assets/images/social/youtube.svg"
                        alt="Bootstrap Dashboards"
                      />
                      <h5>Youtube</h5>
                    </a>
                  </div>
                </div>
              </li>
              <li className="dropdown d-none d-lg-block">
                <a
                  href="#"
                  id="notifications"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                >
                  <i className="icon-notifications_none animate__animated animate__swing animate__infinite infinite"></i>
                  <span className="count-label gradient-red animate__animated animate__heartBeat animate__infinite infinite">
                    7
                  </span>
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end lrg"
                  aria-labelledby="notifications"
                >
                  <div className="scroll240">
                    <ul className="header-notifications">
                      <li className="gradient-grey">
                        <a href="#">
                          <div className="user-img">
                            <img
                              src="assets/images/user2.png"
                              alt="Best Admin Dashboards"
                            />
                          </div>
                          <div className="details">
                            <div className="user-title">Larkyn</div>
                            <div className="noti-details">
                              Check out every table in detail.
                            </div>
                            <div className="noti-date">Today, 03:00 pm</div>
                          </div>
                        </a>
                      </li>
                      <li className="gradient-grey">
                        <a href="#">
                          <div className="user-img">
                            <img
                              src="assets/images/user2.png"
                              alt="Best Bootstrap Dashboards"
                            />
                          </div>
                          <div className="details">
                            <div className="user-title">Braxten</div>
                            <div className="noti-details">
                              Approved new design.
                            </div>
                            <div className="noti-date">Today, 12:00 am</div>
                          </div>
                        </a>
                      </li>
                      <li className="gradient-grey">
                        <a href="#">
                          <div className="user-img">
                            <img
                              src="assets/images/user2.png"
                              alt="Best Bootstrap Admin Dashboards"
                            />
                          </div>
                          <div className="details">
                            <div className="user-title">Maria</div>
                            <div className="noti-details">
                              Membership has been ended.
                            </div>
                            <div className="noti-date">Today, 09:30 am</div>
                          </div>
                        </a>
                      </li>
                      <li className="gradient-grey">
                        <a href="#">
                          <div className="user-img">
                            <img
                              src="assets/images/user5.png"
                              alt="Bootstrap Gallery"
                            />
                          </div>
                          <div className="details">
                            <div className="user-title">Alex</div>
                            <div className="noti-details">Design Review.</div>
                            <div className="noti-date">Yesterday, 09:30 am</div>
                          </div>
                        </a>
                      </li>
                      <li className="gradient-green">
                        <a href="#">
                          <div className="user-img">
                            <img
                              src="assets/images/user2.png"
                              alt="Modern Admin Dashboards"
                            />
                          </div>
                          <div className="details">
                            <div className="user-title">Sunny</div>
                            <div className="noti-details">UI Discussion</div>
                            <div className="noti-date">Yesterday, 09:30 am</div>
                          </div>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
              <li className="dropdown">
                <a
                  href="#"
                  id="userSettings"
                  className="user-settings"
                  data-toggle="dropdown"
                  aria-haspopup="true"
                >
                  <span className="user-name d-none d-md-block">
                    Ella Lindsey
                  </span>
                  <span className="avatar">
                    <img src="assets/images/user.png" alt="Admin Themes" />
                    <span className="status online"></span>
                  </span>
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end md"
                  aria-labelledby="userSettings"
                >
                  <div className="header-profile-avatar">
                    <img src="assets/images/user.png" alt="Admin Themes" />
                  </div>
                  <div className="header-profile-block">
                    <h5>Ella Lindsey</h5>
                    <p>Admin</p>
                  </div>
                  <div className="header-profile-actions">
                    <a href="profile.html" className="gradient-blue">
                      <i className="icon-person_outline"></i>Profile
                    </a>
                    <a href="account-settings.html" className="gradient-green">
                      <i className="icon-edit_road"></i>Settings
                    </a>
                    <a href="login.html" className="gradient-red">
                      <i className="icon-power_settings_new"></i>Logout
                    </a>
                  </div>
                </div>
              </li>
            </ul>
            {/* <!-- Header actions end --> */}
          </div>
          {/* <!-- Header actions ccontainer end --> */}
        </div>
        {/* <!-- Page header ends --> */}

        {/* <!-- Content wrapper scroll start --> */}
        <div className="content-wrapper-scroll">

            <Outlet/>
      

          {/* <!-- App Footer start --> */}
          <div className="app-footer">
            <span>© Bootstrap Gallery 2024</span>
          </div>
          {/* <!-- App footer end --> */}
        </div>
        {/* <!-- Content wrapper scroll end --> */}
      </div>
      {/* <!-- *************
       ************ Main container end *************
       ************* --> */}
    </div>
  );
};

export default Layout;
