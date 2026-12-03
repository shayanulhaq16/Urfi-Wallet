import { Link, useNavigate } from "react-router";
import "./materials.css";
import supabase from "../credentials";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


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

  const [editId, setEditId] = useState("")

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

      if (!editId) {

        const { error } = await supabase
          .from('materials')
          .insert(obj)

        if (!error) {
          emptyAllInputs()
          setGetDataFlag(!getDataFlag)

        } else {
          console.log(error.message);
        }
      } else {
        const { error } = await supabase
          .from('materials')
          .update(obj)
          .eq('id', editId)

        if (!error) {
          emptyAllInputs()
          setGetDataFlag(!getDataFlag)
          setEditId("")

        } else {
          console.log(error.message);
        }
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

  const handleEdit = async (id) => {
    setEditId(id)
    try {

      const { data, error } = await supabase
        .from('materials')
        .select()
        .eq("id", id)

      if (error) {
        console.log(error.message);

      } else {
        console.log(data);

        setSupplier(data[0].supplier)
        serMaterial(data[0].material)
        setQuantity(data[0].quantity)
        setCurrentBalance(data[0].current_balance)
        setPreviousBalance(data[0].previous_balance)
        setPaidAmount(data[0].paid_amount)
      }



    } catch (error) {
      console.log(error?.message || error);

    }

  }

  const downloadPDF = () => {

    if(!confirm("Download Raw Material Report")){
            return;
        }

    const doc = new jsPDF();

    doc.text("Raw Materials Report", 14, 15);

    autoTable(doc, {
        startY: 25,
        head: [[
            "Date",
            "Supplier",
            "Material",
            "Quantity",
            "Price",
            "Previous",
            "Total",
            "Paid",
            "Remaining"
        ]],
        body: allMaterials.map((item) => [
            item.created_at
                ? new Date(item.created_at).toLocaleDateString("en-GB")
                : "",
            item.supplier,
            item.material,
            item.quantity,
            item.current_balance,
            item.previous_balance,
            Number(item.current_balance || 0) + Number(item.previous_balance || 0),
            item.paid_amount,
            (Number(item.current_balance || 0) + Number(item.previous_balance || 0)) -
                Number(item.paid_amount || 0)
        ]),
        styles: { fontSize: 7 },
        theme: "grid"
    });

    doc.save("Raw-Materials-Report.pdf");
};

  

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
        <div className="raw-header-top">
          <h2>Raw Materials</h2>

          <div className="raw-header-emojis">
            <Link to={"../homeexpense"} className="emoji-link" title="Home Expense">
              <span className="raw-header-img">🏠</span>
            </Link>

            <Link to="../restocknote" className="emoji-link" title="Important Notes">
              <span className="raw-header-img">📝</span>
            </Link>
          </div>
        </div>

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
            onClick={downloadPDF}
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
          {editId
            ?
            "Update Purchase"
            :
            "Add Purchase"}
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
                <tr key={item.id} className="raw-row">
                  <td data-label="Supplier">
                    <span className="raw-row-date">
                      {item.created_at
                        &&
                        new Date(item.created_at).toLocaleDateString("en-GB")
                      }
                    </span>
                    {item.supplier}</td>
                  <td data-label="Material">{item.material}</td>
                  <td data-label="Quantity">{item.quantity}</td>
                  <td data-label="Price">{item.current_balance}</td>
                  <td data-label="Previous">{item.previous_balance}</td>
                  <td data-label="Total">{item.current_balance + item.previous_balance}</td>
                  <td data-label="Paid">{item.paid_amount}</td>
                  <td data-label="Remaining">
                    {(Number(item.current_balance || 0) + Number(item.previous_balance || 0)) - Number(item.paid_amount || 0)}
                  </td>
                  <td data-label="Actions">
                    <div className="raw-action-btns">
                      <button
                        type="button"
                        className="raw-edit-btn"
                        onClick={() => handleEdit(item.id)}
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
