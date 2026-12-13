
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./component/navbar";
import Form from "./component/form";
import TotalUser from "./component/totaluser";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/users" element={<TotalUser />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
