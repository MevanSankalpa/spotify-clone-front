import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import SignIn from "../modules/SignIn";
import Playlist from "modules/Playlist";
import Home from "modules/PlayLists";
import SignUpPage from "modules/Signup";
import { getCookie } from "shared/utils";

const AppRoutes: React.FC = () => {
  const accessToken = getCookie("access_token");

  return (
    <Routes>
      <Route
        path="/"
        element={
          !accessToken ? <Navigate to="/login" /> : <Home />
        }
      />
      <Route path="/login" element={<SignIn />} />
      <Route
        path="/playlist/:playlistId"
        element={
          !accessToken ? <Navigate to="/login" /> : <Playlist />
        }
      />
      <Route path="/signup" element={<SignUpPage />} />
    </Routes>
  );
};

export default AppRoutes;
