import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { useSelector } from "react-redux";

import SignIn from "../modules/SignIn";
import Playlist from "modules/Playlist";
import Home from "modules/PlayLists";
import SignUpPage from "modules/Signup";
import { RootState } from "store/reducers";
import { getCookie } from "shared/utils";

const AppRoutes: React.FC = () => {
  const accessToken = getCookie("access_token");
  const isLoggedIn = useSelector((state: RootState) => state.auth.isAuthUser);

  console.log("Auth", isLoggedIn, !isLoggedIn || !accessToken);

  return (
    <Routes>
      <Route
        path="/"
        element={
          !isLoggedIn || !accessToken ? <Navigate to="/login" /> : <Home />
        }
      />
      <Route path="/login" element={<SignIn />} />
      <Route
        path="/playlist/:playlistId"
        element={
          !isLoggedIn || !accessToken ? <Navigate to="/login" /> : <Playlist />
        }
      />
      <Route path="/signup" element={<SignUpPage />} />
    </Routes>
  );
};

export default AppRoutes;
