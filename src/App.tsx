import React from "react";
import AppRoutes from "./routes/AppRoutes";
import Header from "./components/Header";
import { useLocation } from "react-router-dom";

import "./App.css";

function App() {
  const location = useLocation();

  const hideHeader =
    location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className="App">
      {!hideHeader && <Header />}
      <AppRoutes />
    </div>
  );
}

export default App;
