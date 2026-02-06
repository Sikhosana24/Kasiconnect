import { Routes, Route } from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import Landing from "./pages/Landing.jsx";
import PostJob from "./pages/PostJob.jsx";
import WorkerDashboard from "./pages/WorkerDashboard.jsx";
import Premium from "./pages/Premium.jsx";
import TrustSafety from "./pages/TrustSafety.jsx";

export default function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/dashboard" element={<WorkerDashboard />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/trust-safety" element={<TrustSafety />} />
      </Routes>
    </SiteLayout>
  );
}
