import { Route, Routes } from "react-router-dom";
import LegacyPage from "./LegacyPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<LegacyPage />} />
    </Routes>
  );
}
