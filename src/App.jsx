import { BrowserRouter, Routes, Route } from "react-router";
import Sale from './business/Sale'
import Materials from "./business/Materials"; 
import Login from "./pages/Login"
import CashPurchase from "./business/CashPurchase";
import HomeExpense from "./home/HomeExpense";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/cashpurchase" element={<CashPurchase />} />
        <Route path="/homeexpense" element={<HomeExpense />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
