// src/Routes.jsx
import { Routes, Route } from "react-router-dom";
import PageA from "./PageA.jsx"; // pageA.jsxの読み込み
import PageB from "./PageB.jsx"; // pageB.jsxの読み込み

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<PageA />} />
      <Route path="/pageB" element={<PageB />} />
    </Routes>
  );
};
