import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Updates from "./pages/Updates";
import Books from "./pages/books";
import Add from "./pages/add";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Books/>}/>
          <Route path="/add" element={<Add/>}/>
          <Route path="/updates/:id" element={<Updates/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
