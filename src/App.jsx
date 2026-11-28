import { BrowserRouter, Routes, Route } from "react-router";
import Sale from './business/Sale'
import Materials from "./business/Materials"; 
import Login from "./pages/Login"


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/materials" element={<Materials />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
