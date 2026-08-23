import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Reconciliation from "./pages/Reconciliation";
import History from "./pages/History";
function App() { return <div className="app-layout"><Navbar /><div className="app-shell"><Topbar /><main className="app-main"><Routes><Route path="/" element={<Navigate to="/dashboard" replace />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/transactions" element={<Transactions />} /><Route path="/reconciliation" element={<Reconciliation />} /><Route path="/history" element={<History />} /><Route path="*" element={<Navigate to="/dashboard" replace />} /></Routes></main></div></div>; }
export default App;
