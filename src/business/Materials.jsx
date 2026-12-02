import { Link, useNavigate } from "react-router";
import "./materials.css";
import supabase from "../credentials";
import { useEffect, useState } from "react";
import HomeExpense from "../home/HomeExpense";


function Materials() {

  const navigate = useNavigate()

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        navigate("/")
      }

    } catch (error) {
      console.log(error?.message || error);

    }
  }

  const [supplier, setSupplier] = useState("");
  const [material, serMaterial] = useState("");
  const [quantity, setQuantity] = useState("");
  const [currentBalance, setCurrentBalance] = useState("");
  const [previousBalance, setPreviousBalance] = useState("");
  const [totalBalance, setTotalBalance] = useState("");
  const [paidAmount, setPaidAmount] = useState("");
  const [remainingBalance, setRemainingBalance] = useState("");


  const emptyAllInputs = () => {
    setSupplier("")
    serMaterial("")
    setQuantity("")
    setCurrentBalance("")
    setPreviousBalance("")
    setPaidAmount("")
  }

  const [getDataFlag, setGetDataFlag] = useState(false);

  const addData = async () => {



    try {

      const obj = {
        supplier: supplier,
        material: material,
        quantity: quantity,
        current_balance: currentBalance,
        previous_balance: previousBalance,
        paid_amount: paidAmount,
      }

      const { error } = await supabase
        .from('materials')
        .insert(obj)


      if (!error) {
        emptyAllInputs()
        setGetDataFlag(!getDataFlag)

      } else {
        console.log(error.message);
      }

    } catch (error) {
      console.log(error?.message || error);
    }

  }

  const [allMaterials, setAllMaterials] = useState([])

  const gettingMaterialData = async () => {

    try {

      const { data, error } = await supabase
        .from('materials')
        .select()
        .order("id", { ascending: false })

      if (error) {
        console.log(error.message);

      } else {
        setAllMaterials(data)
      }

    } catch (error) {
      console.log(error?.message || error);

    }

  }

   const handleDelete = async (id) => {
  
          if (!confirm("Do you want to delete it?")) {
              return false;
          }
  
          try {
  
              const { error } = await supabase
                  .from('materials')
                  .delete()
                  .eq('id', id)
  
              if (error) {
                  console.log(error.message);
  
              }
              else {
                  setGetDataFlag(!getDataFlag);
              }
  
          } catch (error) {
              console.log(error?.message || error);
  
          }
  
      }

  useEffect(() => {
    gettingMaterialData()

  }, [getDataFlag])

  useEffect(() => {
    setTotalBalance(Number(currentBalance) + Number(previousBalance))
  }, [currentBalance, previousBalance])

  useEffect(() => {
    setRemainingBalance(Number(totalBalance) - Number(paidAmount))
  }, [totalBalance, paidAmount])

  useEffect(() => {
    checkUser()
  }, [])



  return (
    <div className="raw-page">

      {/* Header */}
      <div className="raw-header">
        <h2>Raw Materials</h2>

        <Link to={"../homeexpense"} className="emoji-link">
          <span className="raw-header-img">🏠</span>
        </Link>

        <div className="raw-header-actions">
          <Link to={"/sale"} className="raw-nav-link">
            Sale →
          </Link>

          <Link to="/cashpurchase" className="raw-nav-link">
            Cash Purchase →
          </Link>

          <button
            type="button"
            className="raw-pdf-btn"
            title="Download Purchase PDF"
          >
            <span>↓</span> PDF
          </button>
        </div>
      </div>

      {/* Purchase Form */}
      <form className="raw-form">

        <label>
          Supplier Name
          <input
            type="text"
            placeholder="Supplier name"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
          />
        </label>

        <label>
          Material Name
          <input
            type="text"
            placeholder="e.g. Sugar, Flour, Oil"
            value={material}
            onChange={(e) => serMaterial(e.target.value)}
          />
        </label>

        <label>
          Quantity
          <input
            type="text"
            placeholder="e.g. 5 Bags, 10 KG"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>

        <label>
          Price
          <input
            type="number"
            placeholder="0"
            min="0"
            value={currentBalance}
            onChange={(e) => setCurrentBalance(e.target.value)}
          />
        </label>

        <label>
          Previous Balance
          <input
            type="number"
            placeholder="0"
            min="0"
            value={previousBalance}
            onChange={(e) => setPreviousBalance(e.target.value)}
          />
        </label>

        <label>
          Total Balance
          <input
            type="number"
            placeholder="Auto calculated"
            readOnly
            value={totalBalance}
          />
        </label>

        <label>
          Paid Amount
          <input
            type="number"
            placeholder="0"
            min="0"
            value={paidAmount}
            onChange={(e) => setPaidAmount(e.target.value)}
          />
        </label>

        <label>
          Remaining Balance
          <input
            type="number"
            placeholder="Auto calculated"
            readOnly
            value={remainingBalance}
          />
        </label>

        <button type="button" className="raw-add-btn" onClick={addData}>
          Add Purchase
        </button>

      </form>

      {/* Purchase Table */}

      <div className="raw-table-wrapper">
        <table className="raw-table">
          <thead>
            <tr>
              <th>Supplier</th>
              <th>Material</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Previous</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Remaining</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {allMaterials.map((item) => {
              return (
                <tr key={item.id}>
                  <td data-label="Supplier">{item.supplier}</td>
                  <td data-label="Material">{item.material}</td>
                  <td data-label="Quantity">{item.quantity}</td>
                  <td data-label="Price">{item.current_balance}</td>
                  <td data-label="Previous">{item.previous_balance}</td>
                  <td data-label="Total">{item.current_balance + item.previous_balance}</td>
                  <td data-label="Paid">{item.paid_amount}</td>
                  <td data-label="Remaining">
                    {(Number(item.current_balance || 0) + Number(item.previous_balance || 0)) - Number(item.paidAmount || 0)}
                  </td>
                  <td data-label="Actions">
                    <div className="raw-action-btns">
                      <button
                        type="button"
                        className="raw-edit-btn"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="raw-delete-btn"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <footer className="material-footer">
        <p>
          Built by &ensp;
          <a href="https://shayan-ul-haq-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">
            Shayan Ul Haq
          </a>
        </p>
      </footer>

    </div>
  );
}

export default Materials;
