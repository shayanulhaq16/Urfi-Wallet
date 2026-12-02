
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import supabase from "../credentials";
import "./HomeExpense.css";

const HomeExpense = () => {


  const [products, setProducts] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const [allExpense, setAllExpense] = useState([]);

  const emptyValues = () => {
    setProducts("");
    setQuantity("")
    setPrice("")
  }

  const addData = async () => {
    try {

      const obj = {
        products: products,
        quantity: quantity,
        price: price
      }

      const { error } = await supabase
        .from('home_expenses')
        .insert(obj)

      if (error) {
        console.log(error.message);

      }else{
        emptyValues()
      }
    } catch (error) {
      console.log(error?.message || error);
    }
  };

  return (


    <div className="raw-page">

      {/* HEADER */}

      <div className="raw-header">
        <h2>Home Expenses</h2>

        <Link to="../sale" className="emoji-link">
          <span className="home-header-img">🏭</span>
        </Link>

        <div className="raw-header-actions">
          <button type="button" className="raw-pdf-btn">
            ↓ PDF
          </button>
        </div>
      </div>

      {/* EXPENSE FORM */}

      <form className="raw-form">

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
            onChange={e => setPrice(e.target.value)}
          />
        </label>

        <button type="button" className="raw-add-btn" onClick={addData}>
          Add Expense
        </button>

      </form>

      {/* EXPENSE TABLE */}

      <div className="raw-table-wrapper">

        <table className="raw-table">

          <thead>
            <tr>
              <th>Products</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td data-label="Products">Sugar</td>
              <td data-label="Quantity">5 KG</td>
              <td data-label="Price">Rs. 750</td>
            </tr>

            <tr>
              <td data-label="Products">Milk</td>
              <td data-label="Quantity">2 Litre</td>
              <td data-label="Price">Rs. 400</td>
            </tr>

            <tr>
              <td data-label="Products">Cooking Oil</td>
              <td data-label="Quantity">3 Litre</td>
              <td data-label="Price">Rs. 1800</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>

  );
};

export default HomeExpense;
