
import { useEffect, useState } from "react";
import { Link } from "react-router";
import supabase from "../credentials";
import "./HomeExpense.css";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const HomeExpense = () => {


  const [products, setProducts] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [allExpense, setAllExpense] = useState([]);

  const [flag, setFlag] = useState(false)

  const [editId, setEditId] = useState("")

  const emptyValues = () => {
    setProducts("");
    setQuantity("")
    setPrice("")
  }

  const gettingData = async () => {

    try {
      const { data, error } = await supabase
        .from('home_expenses')
        .select('*')
        .order("id", { ascending: false })


      if (error) {
        console.log(error.message);

      } else {
        setAllExpense(data)
      }

    } catch (error) {
      console.error('Error fetching data:', error.message);

    }
  }



  const addData = async () => {
    try {

      const obj = {
        products: products,
        quantity: quantity,
        price: price
      }

      if (!editId) {

        const { error } = await supabase
          .from('home_expenses')
          .insert(obj)

        if (!error) {
          emptyValues()
          setFlag(!flag)

        } else {
          console.log(error.message);
        }
      } else {
        const { error } = await supabase
          .from('home_expenses')
          .update(obj)
          .eq('id', editId)

        if (!error) {
          emptyValues()
          setFlag(!flag)
          setEditId("")

        } else {
          console.log(error.message);
        }
      }

    } catch (error) {
      console.log(error?.message || error);
    }
  };

  const handleDelete = async (id) => {

    if (!confirm("Do you want to delete it?")) {
      return false;
    }

    try {

      const { error } = await supabase
        .from('home_expenses')
        .delete()
        .eq('id', id)

      if (error) {
        console.log(error.message);

      }
      else {
        setFlag(!flag)
      }

    } catch (error) {
      console.log(error?.message || error);

    }

  }

  const handleEdit = async (id) => {
    setEditId(id)
    try {

      const { data, error } = await supabase
        .from('home_expenses')
        .select()
        .eq("id", id)

      if (error) {
        console.log(error.message);

      } else {
        setProducts(data[0].products)
        setQuantity(data[0].quantity)
        setPrice(data[0].price)

      }



    } catch (error) {
      console.log(error?.message || error);

    }

  }

  const downloadPDF = () => {

    if (!confirm("Download Home Expense Report")) {
      return;
    }
    const doc = new jsPDF();

    doc.text("Home Expense Report", 14, 15);

    autoTable(doc, {
      startY: 25,
      head: [[
        "Date",
        "Products",
        "Quantity",
        "Price"
      ]],
      body: allExpense.map((item) => [
        item.created_at
          ? new Date(item.created_at).toLocaleDateString("en-GB")
          : "",
        item.products,
        item.quantity,
        item.price
      ]),
      styles: { fontSize: 8 },
      theme: "grid"
    });

    doc.save("Home-Expense-Report.pdf");
  };

  useEffect(() => {
    gettingData()
  }, [flag])

  return (


    <div className="homeexpense-page">

      {/* HEADER */}

      <div className="raw-header">
        <div className="raw-header-top">
          <h2>Home Expenses</h2>

          <div className="raw-header-emojis">
            <Link to="../sale" className="emoji-link" title="Sale">
              <span className="home-header-img">🏭</span>
            </Link>

            <Link to="../restocknote" className="emoji-link" title="Important Notes">
              <span className="home-header-img">📝</span>
            </Link>
          </div>
        </div>

        <div className="raw-header-actions">
          <button
            type="button"
            className="raw-pdf-btn"
            onClick={downloadPDF}
          >
            ↓ PDF
          </button>
        </div>
</div>
        {/* EXPENSE FORM */}

        <form className="homeexpense-form">

          <label>
            Products
            <input
              type="text"
              placeholder="e.g. Sugar, Milk, Oil"
              value={products}
              onChange={(e) => setProducts(e.target.value)}
            />
          </label>

          <label>
            Quantity
            <input
              type="text"
              placeholder="e.g. 5 KG, 2 Bags"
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
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>

          <button type="button" className="homeexpense-add-btn" onClick={addData}>
            {editId ? "Update Expense" : "Add Expense"}
          </button>

        </form>

        {/* EXPENSE TABLE */}

        <div className="homeexpense-table-wrapper">
          <table className="homeexpense-table">
            <thead>
              <tr>
                <th>Products</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {allExpense.map((item) => {
                return (


                  <tr key={item.id} className="home-row">

                    <td data-label="Products">
                      <span className="home-row-date">
                        {item.created_at &&
                          new Date(item.created_at).toLocaleDateString("en-GB")}
                      </span>

                      <div className="home-product-box">
                        <span className="home-product-val">
                          {item.products}
                        </span>
                      </div>
                    </td>

                    <td data-label="Quantity">{item.quantity}</td>

                    <td data-label="Price">{item.price}</td>

                    <td data-label="Actions">
                      <div className="homeexpense-action-btns">
                        <button
                          type="button"
                          className="homeexpense-edit-btn"
                          onClick={() => handleEdit(item.id)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="homeexpense-delete-btn"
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

        <footer className="homeexpense-footer">
          <p>
            Built by &ensp;
            <a
              href="https://shayan-ul-haq-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Shayan Ul Haq
            </a>
          </p>

          <button
            type="button"
            className="homeexpense-logout-btn"
          // onClick={handleLogout}
          >
            Logout
          </button>
        </footer>

      </div>

      );
};

      export default HomeExpense;
