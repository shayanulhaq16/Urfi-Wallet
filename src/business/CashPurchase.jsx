
import React from "react";
import { Link, useNavigate } from "react-router";
import "./CashPurchase.css";
import supabase from "../credentials";

function CashPurchase() {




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

    useEffect(() => {
      checkUser()
    }, [])

    return (
        <div className="cash-page">

            {/* HEADER */}
            <div className="cash-header">
                <h2>Cash Purchase</h2>

            <div className="cash-header-action">


                <Link to="/materials" className="cash-nav-link">
                    ← Raw Materials
                </Link>

                <button
                    type="button"
                    className="cash-pdf-btn"
                    title="Download Purchase PDF"
                    >
                    <span>↓</span> PDF
                </button>
                    </div>
            </div>

            {/* PURCHASE FORM */}
            <form className="cash-form">

                <label>
                    Product Name
                    <input
                        type="text"
                        placeholder="e.g. Sugar, Flour, Oil"
                    />
                </label>

                <label>
                    Quantity
                    <input
                        type="text"
                        placeholder="e.g. 5 KG, 2 Bags"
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

                <button
                    type="submit"
                    className="cash-add-btn"
                >
                    Add Purchase
                </button>

            </form>

            {/* PURCHASE TABLE */}
            <div className="cash-table-wrapper">

                <table className="cash-table">

                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td data-label="Product">Sugar</td>
                            <td data-label="Quantity">5 KG</td>
                            <td data-label="Price">500</td>
                        </tr>

                        <tr>
                            <td data-label="Product">Flour</td>
                            <td data-label="Quantity">2 Bags</td>
                            <td data-label="Price">2000</td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default CashPurchase;
