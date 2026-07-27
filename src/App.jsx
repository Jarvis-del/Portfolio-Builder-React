// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Build from "./pages/Build.jsx";
import Portfolio from "./pages/Portfolio.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/build" element={<Build />} />
      <Route path="/portfolio" element={<Portfolio />} />
    </Routes>
  );
}
