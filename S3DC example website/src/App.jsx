import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import LandingPage from "./pages/LandingPage";
import SolutionsPage from "./pages/SolutionPage";
import InsightsPage from "./pages/InsightsPage";
import CareersPage from "./pages/CareersPage";
import ContactPage from "./pages/ContactPage";
import TrainingProgram from "./sections/TrainingProgram";
import ScrollToTop from "./components/ScrollToTop";
function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<LandingPage />}/>
        <Route path="/solutions" element={<SolutionsPage />}/>
        <Route path="/insights" element={<InsightsPage />}/>
        <Route path="/careers" element={<CareersPage />}/>
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/training-program" element={<TrainingProgram />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;