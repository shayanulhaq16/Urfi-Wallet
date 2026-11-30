
import { Link, useNavigate } from "react-router";
import "./CashPurchase.css";
import supabase from "../credentials";

import { useEffect, useState } from "react";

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


  const [products, setProducts] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("")

  const emptyAllInputs = ()=>{
    setProducts("")
    setQuantity("")
    setPrice("")
  }

  const addData = async ()=>{

    try {

        const obj = {
                  products: products,
                  quantity: quantity,
                  price: price || 0
              }
  
              const { error } = await supabase
                  .from('cash_materials')
                  .insert(obj)
  
  
              if (!error) {
                  emptyAllInputs()
  
              } else {
                  console.log(error.message);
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
                        value={products}
                        onChange={(e)=>setProducts(e.target.value)}
                    />
                </label>

                <label>
                    Quantity
                    <input
                        type="text"
                        placeholder="e.g. 5 KG, 2 Bags"
                        value={quantity}
                        onChange={(e)=>setQuantity(e.target.value)}
                    />
                </label>

                <label>
                    Price
                    <input
                        type="number"
                        placeholder="0"
                        min="0"
                        value={price}
                        onChange={(e)=>setPrice(e.target.value)}
                    />
                </label>

                <button
                    type="button"
                    className="cash-add-btn"
                    onClick={addData}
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
