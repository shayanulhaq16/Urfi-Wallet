import { BrowserRouter, Routes, Route } from "react-router";
import Sale from './business/Sale'
import Materials from "./business/Materials"; 


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sale />} />
        <Route path="/materials" element={<Materials />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
