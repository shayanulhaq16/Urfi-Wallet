import { Link } from "react-router";
import { useEffect, useState } from "react";
import "./sale.css";
import supabase from "../credentials";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Sale() {


    const [customerName, setCutomerName] = useState("");
    const [products, setProducts] = useState("");
    const [quantity, setQuantity] = useState("");
    const [currentBalance, setCurrentBalance] = useState("");
    const [previousBalance, setPreviousBalance] = useState("");
    const [totalBalance, setTotalBalance] = useState("");
    const [receivedAmount, setReceivedAmount] = useState("");
    const [remainingBalance, setRemainingBalance] = useState("");

    const [editId, setEditId] = useState("");

    const emptyAllInputs = () => {
        setCutomerName("")
        setProducts("")
        setQuantity("")
        setCurrentBalance("")
        setPreviousBalance("")
        setReceivedAmount("")
    }

    const [getDataFlag, setGetDataFlag] = useState(false);
    const addData = async () => {



        try {

            const obj = {
                customer_name: customerName,
                product_name: products,
                quantity: quantity,
                current_price: currentBalance,
                previous_balance: previousBalance,
                received_amount: receivedAmount,
            }

            if (!editId) {

                const { error } = await supabase
                    .from('sales')
                    .insert(obj)

                if (!error) {
                    emptyAllInputs()
                    setGetDataFlag(!getDataFlag)

                } else {
                    console.log(error.message);
                }
            } else {
                const { error } = await supabase
                    .from('sales')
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


    const [allSale, setAllSale] = useState([])

    const gettingSalesData = async () => {

        try {

            const { data, error } = await supabase
                .from('sales')
                .select()
                .order("id", { ascending: false })

            if (error) {
                console.log(error.message);

            } else {
                setAllSale(data)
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
                .from('sales')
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
                .from('sales')
                .select()
                .eq("id", id)

            if (error) {
                console.log(error.message);

            } else {
                setCutomerName(data[0].customer_name)
                setProducts(data[0].product_name)
                setQuantity(data[0].quantity)
                setCurrentBalance(data[0].current_price)
                setPreviousBalance(data[0].previous_balance)
                setReceivedAmount(data[0].received_amount)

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

        doc.text("Sales Report", 14, 15);

        autoTable(doc, {
            startY: 25,
            head: [[
                "Date",
                "Customer",
                "Product",
                "Quantity",
                "Price",
                "Previous Balance",
                "Total",
                "Received",
                "Remaining"
            ]],
            body: allSale.map((item) => [
                item.created_at
                    ? new Date(item.created_at).toLocaleDateString("en-GB")
                    : "",
                item.customer_name,
                item.product_name,
                item.quantity,
                item.current_price,
                item.previous_balance,
                Number(item.current_price) + Number(item.previous_balance),
                item.received_amount,
                (Number(item.current_price) + Number(item.previous_balance)) -
                Number(item.received_amount)
            ]),
            styles: { fontSize: 7 },
            theme: "grid"
        });

        doc.save("Sales-Report.pdf");
    };


    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()
        if (error) {
            console.log(error);
        }

    }





    useEffect(() => {
        gettingSalesData()

    }, [getDataFlag])

    useEffect(() => {
        setTotalBalance(Number(currentBalance) + Number(previousBalance))
    }, [currentBalance, previousBalance])

    useEffect(() => {
        setRemainingBalance(Number(totalBalance) - Number(receivedAmount))
    }, [totalBalance, receivedAmount])

    return (

        <div className="sale-page">

            <div className="sale-header">
                <div className="sale-header-top">
                    <h2>Sale</h2>

                    <div className="sale-header-emojis">
                        <Link to={"../homeexpense"} className="emoji-link" title="Home Expense">
                            <span className="sale-header-img">🏠</span>
                        </Link>

                        <Link to="../restocknote" className="emoji-link" title="Important Notes">
                            <span className="sale-header-img">📝</span>
                        </Link>
                    </div>
                </div>

                <div className="sale-header-actions">
                    <Link to={"/materials"} className="sale-nav-link">
                        Raw Materials →
                    </Link>

                    <Link to="/cashpurchase" className="sale-nav-link">
                        Cash Purchase →
                    </Link>

                    <button
                        type="button"
                        className="sale-pdf-btn"
                        title="Download Purchase PDF"
                        onClick={downloadPDF}
                    >
                        <span>↓</span> PDF
                    </button>
                </div>
            </div>

            <form className="sale-form">
                <label>
                    Customer Name
                    <input type="text" placeholder="Customer name"
                        value={customerName}
                        onChange={(e) => setCutomerName(e.target.value)}
                    />
                </label>

                <label>
                    Product Name
                    <input type="text" placeholder="e.g. Tea"
                        value={products}
                        onChange={(e) => setProducts(e.target.value)}
                    />
                </label>

                <label>
                    Quantity
                    <input type="text" placeholder="e.g. 2 dozen, 5 carton"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                </label>

                <label>
                    Current Price
                    <input type="number" placeholder="0" min="0"
                        value={currentBalance}
                        onChange={(e) => {
                            setCurrentBalance(e.target.value)
                        }}
                    />
                </label>

                <label>
                    Previous Balance
                    <input type="number" placeholder="0" min="0"
                        value={previousBalance}
                        onChange={(e) => {
                            setPreviousBalance(e.target.value)
                        }}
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
                    Received Amount
                    <input type="number" placeholder="0" min="0"
                        value={receivedAmount}
                        onChange={(e) => setReceivedAmount(e.target.value)}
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

                <button type="button" className="sale-add-btn" onClick={addData}>
                    {editId
                        ?
                        "Update Sale"
                        :
                        "Add Sale"}
                </button>
            </form>


            <div className="sale-table-wrapper">
                <table className="sale-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Previous Balance</th>
                            <th>Total</th>
                            <th>Received</th>
                            <th>Remaining</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {allSale.map((item) => {
                            return (
                                <tr key={item.id} className="sale-row">
                                    <td data-label="Customer">
                                        <span className="sale-row-date">
                                            {item.created_at
                                                &&
                                                new Date(item.created_at).toLocaleDateString("en-GB")
                                            }
                                        </span>
                                        {item.customer_name}
                                    </td>
                                    <td data-label="Product">{item.product_name}</td>
                                    <td data-label="Quantity">{item.quantity}</td>
                                    <td data-label="Price">{item.current_price}</td>
                                    <td data-label="Previous Balance">{item.previous_balance}</td>
                                    <td data-label="Total">{item.current_price + item.previous_balance}</td>
                                    <td data-label="Received">{item.received_amount}</td>
                                    <td data-label="Remaining">
                                        {(Number(item.current_price) + Number(item.previous_balance)) - Number(item.received_amount)}
                                    </td>
                                    <td data-label="Actions">
                                        <div className="sale-action-btns">
                                            <button
                                                type="button"
                                                className="sale-edit-btn"
                                                onClick={() => handleEdit(item.id)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                className="sale-delete-btn"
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

            <footer className="sale-footer">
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
                    className="sale-logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </footer>

        </div>

    );
}

export default Sale;


// i have to make product name field selection box



