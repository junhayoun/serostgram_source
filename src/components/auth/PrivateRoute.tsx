import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthed } from "@/utils/auth";

const PrivateRoute = () => {
  const location = useLocation();

  if (!isAuthed()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};

export default PrivateRoute;
