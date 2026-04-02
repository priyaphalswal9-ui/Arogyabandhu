import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import SmartMatch from "./pages/SmartMatch";
import SchemeDetails from "./pages/SchemeDetails";
import Eligibility from "./pages/Eligibility";
import Apply from "./pages/Apply";
import Upload from "./pages/Upload";
import Tracking from "./pages/Tracking";
import Help from "./pages/Help";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/smart-match" element={<SmartMatch />} />
      <Route path="/scheme-details" element={<SchemeDetails />} />
      <Route path="/eligibility" element={<Eligibility />} />
      <Route path="/apply" element={<Apply />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/help" element={<Help />} />
    </Routes>
  );
}

export default App;