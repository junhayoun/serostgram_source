import React from "react";
import { Link, useLocation } from "react-router-dom";

const NavMenu: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) =>
    location.pathname === path ||
    (path === "/home" && location.pathname === "/");

  return (
    <div className="nav_menu">
      <div className="fix_top">
        <div className="nav">
          <div className="logo">
            <Link to="/home">
              <img
                className="d-block d-lg-none small-logo"
                src="/images/instagram.png"
                alt="logo"
              />
              <img
                className="d-none d-lg-block"
                src="/images/logo_menu2.png"
                alt="logo"
              />
            </Link>
          </div>
          <div className="menu">
            <ul>
              <li>
                <Link className={isActive("/home") ? "active" : ""} to="/home">
                  <img src="/images/accueil.png" alt="home" />
                  <span className="d-none d-lg-block">Home</span>
                </Link>
              </li>
              <li id="search_icon">
                <a href="#">
                  <img src="/images/search.png" alt="search" />
                  <span className="d-none d-lg-block search">Search</span>
                </a>
              </li>
              <li>
                <Link
                  className={isActive("/explore") ? "active" : ""}
                  to="/explore"
                >
                  <img src="/images/compass.png" alt="explore" />
                  <span className="d-none d-lg-block">Explore</span>
                </Link>
              </li>
              <li>
                <Link
                  className={isActive("/reels") ? "active" : ""}
                  to="/reels"
                >
                  <img src="/images/video.png" alt="reels" />
                  <span className="d-none d-lg-block">Reels</span>
                </Link>
              </li>
              <li>
                <Link
                  className={isActive("/messages") ? "active" : ""}
                  to="/messages"
                >
                  <img src="/images/send.png" alt="messages" />
                  <span className="d-none d-lg-block">Messages</span>
                </Link>
              </li>
              <li>
                <Link
                  className={isActive("/profile") ? "active" : ""}
                  to="/profile"
                >
                  <img src="/images/profile-pic.png" alt="profile" />
                  <span className="d-none d-lg-block">Profile</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavMenu;
