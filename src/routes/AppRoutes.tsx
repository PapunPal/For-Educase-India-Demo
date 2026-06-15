import { Route, Routes } from "react-router-dom";

import Welcome from "../pages/Welcome.tsx";
import Register from "../pages/Register.tsx";
import Login from "../pages/Login.tsx";
import Profile from "../pages/Profile.tsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />
    </Routes>
  );
};

export default AppRoutes;