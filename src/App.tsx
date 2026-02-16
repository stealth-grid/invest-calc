import { Routes, Route } from "react-router-dom";
import { Layout } from "~/components/layout/Layout";
import { RdPage } from "~/pages/RdPage";
import { FdPage } from "~/pages/FdPage";
import { SwpPage } from "~/pages/SwpPage";
import { LoanPage } from "~/pages/LoanPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<RdPage />} />
        <Route path="fd" element={<FdPage />} />
        <Route path="swp" element={<SwpPage />} />
        <Route path="loan" element={<LoanPage />} />
      </Route>
    </Routes>
  );
}

export default App