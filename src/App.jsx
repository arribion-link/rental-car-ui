import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./auth/Login";
import Register from "./auth/Register";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App
