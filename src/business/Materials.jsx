import { Link, useNavigate } from "react-router";
import "./materials.css";
import supabase from "../credentials";
import { useEffect } from "react";


function Materials() {

  const navigate = useNavigate()

  const checkUser = async ()=>{
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if(!user){
        navigate("/")
      }

    } catch (error) {
      console.log(error?.message || error);
      
    }
  }

  useEffect(()=>{
    checkUser()
  }, [])



  return (
    <div className="raw-page">

      {/* Header */}
      <div className="raw-header">
        <h2>Raw Materials</h2>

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
          />
        </label>

        <label>
          Material Name
          <input
            type="text"
            placeholder="e.g. Sugar, Flour, Oil"
          />
        </label>

        <label>
          Quantity
          <input
            type="text"
            placeholder="e.g. 5 Bags, 10 KG"
          />
        </label>

        <label>
          Price
          <input
            type="number"
            placeholder="0"
            min="0"
          />
        </label>

        <label>
          Previous Balance
          <input
            type="number"
            placeholder="0"
            min="0"
          />
        </label>

        <label>
          Total Balance
          <input
            type="number"
            placeholder="Auto calculated"
            readOnly
          />
        </label>

        <label>
          Paid Amount
          <input
            type="number"
            placeholder="0"
            min="0"
          />
        </label>

        <label>
          Remaining Balance
          <input
            type="number"
            placeholder="Auto calculated"
            readOnly
          />
        </label>

        <button type="submit" className="raw-add-btn">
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
            </tr>
        </thead>

        <tbody>
            <tr>
                <td data-label="Supplier">Ali Traders</td>
                <td data-label="Material">Sugar</td>
                <td data-label="Quantity">5 Bags</td>
                <td data-label="Price">5000</td>
                <td data-label="Previous">1000</td>
                <td data-label="Total">6000</td>
                <td data-label="Paid">4000</td>
                <td data-label="Remaining">2000</td>
            </tr>

            <tr>
                <td data-label="Supplier">Ahmed Store</td>
                <td data-label="Material">Flour</td>
                <td data-label="Quantity">10 KG</td>
                <td data-label="Price">2000</td>
                <td data-label="Previous">500</td>
                <td data-label="Total">2500</td>
                <td data-label="Paid">2500</td>
                <td data-label="Remaining">0</td>
            </tr>
        </tbody>

    </table>
</div>


    </div>
  );
}

export default Materials;
