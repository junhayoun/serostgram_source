import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import NavMenu from "@/components/layout/NavMenu";
import Home from "@/pages/Home";
import Profile from "@/pages/Profile";
import Login from "@/pages/Login";
import PrivateRoute from "@/components/auth/PrivateRoute";
import ScrollToTop from "./components/common/ScrollToTop";
import NavBottom from "./components/layout/NavBottom";

const App: React.FC = () => {
  const { pathname } = useLocation();
  const hideNav = pathname === "/login";

  return (
    <div className="app-root">
      <ScrollToTop />
      {!hideNav && <NavMenu />}
      {!hideNav && <NavBottom />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 공개 라우트 */}
        <Route path="/login" element={<Login />} />

        {/* 보호 라우트 */}
        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 없는 경로 처리 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
};

export default App;
