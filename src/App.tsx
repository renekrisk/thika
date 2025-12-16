import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Admissions from "./pages/Admissions";
import Apply from "./pages/Apply";
import Portal from "./pages/Portal";

import Philosophy from "./pages/Philosophy";
import Mentorship from "./pages/Mentorship";
import Placements from "./pages/Placements";
import Methodology from "./pages/Methodology";

function App() {
  return (
    <Router>
      <div className="font-sans antialiased text-gray-900 bg-white">
        <Routes>
          <Route path="/" element={<><Navbar /><Home /></>} />
          <Route path="/programs" element={<><Navbar /><Home /></>} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="/philosophy" element={<><Navbar /><Philosophy /></>} />
          <Route path="/mentorship" element={<><Navbar /><Mentorship /></>} />
          <Route path="/placements" element={<><Navbar /><Placements /></>} />
          <Route path="/methodology" element={<><Navbar /><Methodology /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
