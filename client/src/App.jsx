import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavbarComponent from "./components/NavbarComponent";

import Home from "./pages/Home";
import RequirementForm from "./pages/RequirementForm";
import Recommendations from "./pages/Recommendations";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>

      <NavbarComponent />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/create-requirement"
          element={<RequirementForm />}
        />

        <Route
          path="/recommendations/:id"
          element={<Recommendations />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;