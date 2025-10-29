import { Routes, Route } from "react-router-dom";
import VertiksWalletFlow from "./pages/home.jsx"; // adjust path if needed

function App() {
  return (
    <Routes>
      {/* Default route (Home page) */}
      <Route path="/" element={<VertiksWalletFlow />} />

      {/* Example: future routes */}
      {/* <Route path="/dashboard" element={<Dashboard />} /> */}
    </Routes>
  );
}

export default App;