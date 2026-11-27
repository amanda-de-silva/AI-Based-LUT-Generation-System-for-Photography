import { Routes, Route } from "react-router-dom";
import LUTGenerator from "./LUTGeneratorApp";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LUTGenerator />} />
    </Routes>
  );
}

export default App;
