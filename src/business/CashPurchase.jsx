
import { Link } from "react-router";
import "./CashPurchase.css";
import supabase from "../credentials";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useEffect, useState } from "react";

function CashPurchase() {






    const [products, setProducts] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("")

    const emptyAllInputs = () => {
        setProducts("")
        setQuantity("")
        setPrice("")
    }

    const [flag, setFlag] = useState(false);

    const [editId, setEditId] = useState("");

    const addData = async () => {

        try {

            const obj = {
                products: products,
                quantity: quantity,
                price: price || 0
            }

            if (!editId) {

                const { error } = await supabase
                    .from('cash_materials')
                    .insert(obj)

                if (!error) {
                    emptyAllInputs()
                    setFlag(!flag)

                } else {
                    console.log(error.message);
                }
            } else {
                const { error } = await supabase
                    .from('cash_materials')
                    .update(obj)
                    .eq('id', editId)

                if (!error) {
                    emptyAllInputs()
                    setFlag(!flag)
                    setEditId("")

                } else {
                    console.log(error.message);
                }
            }


        } catch (error) {
            console.log(error?.message || error);

        }

    }

    const [allCashPurchase, setAllCashPurchase] = useState([]);
    const gettingCashPurchase = async () => {
        try {

            const { data, error } = await supabase
                .from('cash_materials')
                .select()
                .order("id", { ascending: false })

            if (error) {
                console.log(error.message);

            } else {
                setAllCashPurchase(data)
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
                .from('cash_materials')
                .delete()
                .eq('id', id)

            if (error) {
                console.log(error.message);

            }
            else {
                setFlag(!flag);
            }

        } catch (error) {
            console.log(error?.message || error);

        }

    }


    const handleEdit = async (id) => {
        setEditId(id)
        try {

            const { data, error } = await supabase
                .from('cash_materials')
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

        if (!confirm("Download SALE Report")) {
            return;
        }

        const doc = new jsPDF();

        doc.text("Cash Purchase Report", 14, 15);

        autoTable(doc, {
            startY: 25,
            head: [[
                "Date",
                "Product",
                "Quantity",
                "Price"
            ]],
            body: allCashPurchase.map((item) => [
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

        doc.save("Cash-Purchase-Report.pdf");
    };

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()
        if (error) {
            console.log(error);
        }

    }


    useEffect(() => {
        gettingCashPurchase();
    }, [flag])


    return (

        <div className="cash-page">

            {/* HEADER */}
            <div className="cash-header">
                <div className="cash-header-top">
                    <h2>Cash Purchase</h2>

                    <div className="cash-header-emojis">
                        <Link to="../homeexpense" className="emoji-link" title="Home Expense">
                            <span className="cash-header-img">🏠</span>
                        </Link>

                        <Link to="../restocknote" className="emoji-link" title="Important Notes">
                            <span className="cash-header-img">📝</span>
                        </Link>
                    </div>
                </div>

                <div className="cash-header-action">
                    <Link to={"/sale"} className="cash-nav-link">
                        Sale →
                    </Link>

                    <Link to="/materials" className="cash-nav-link">
                        ← Raw Materials
                    </Link>

                    <button
                        type="button"
                        className="cash-pdf-btn"
                        title="Download Purchase PDF"
                        onClick={downloadPDF}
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

                <button
                    type="button"
                    className="cash-add-btn"
                    onClick={addData}
                >
                    {editId
                        ?
                        "Update Purchase"
                        :
                        "Add Purchase"}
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
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {allCashPurchase.map((item) => (
                            <tr key={item.id} className="sale-row">
                                <td data-label="Product">
                                    <span className="cash-row-date">
                                        {item.created_at
                                            &&
                                            new Date(item.created_at).toLocaleDateString("en-GB")
                                        }
                                    </span>
                                    {item.products}</td>
                                <td data-label="Quantity">{item.quantity}</td>
                                <td data-label="Price">{item.price}</td>
                                <td data-label="Actions">
                                    <div className="cash-action-btns">
                                        <button
                                            type="button"
                                            className="cash-edit-btn"
                                            onClick={() => handleEdit(item.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            className="cash-delete-btn"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <footer className="cash-footer">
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
                    className="cash-logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </footer>
        </div>

    );
}

export default CashPurchase;
