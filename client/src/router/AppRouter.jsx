import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Saved from "../pages/Saved";
import Category from "../pages/Category";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/saved" element={<Saved />} />
      <Route path="/category" element={<Category />} />
    </Routes>
  );
}

export default AppRouter;
