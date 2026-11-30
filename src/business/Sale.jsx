import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import "./sale.css";
import supabase from "../credentials";

function Sale() {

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

    const [customerName, setCutomerName] = useState("");
    const [products, setProducts] = useState("");
    const [quantity, setQuantity] = useState("");
    const [currentBalance, setCurrentBalance] = useState("");
    const [previousBalance, setPreviousBalance] = useState("");
    const [totalBalance, setTotalBalance] = useState("");
    const [receivedAmount, setReceivedAmount] = useState("");
    const [remainingBalance, setRemainingBalance] = useState("");

    const emptyAllInputs = () => {
        setCutomerName("")
        setProducts("")
        setQuantity("")
        setCurrentBalance("")
        setPreviousBalance("")
        setReceivedAmount("")
    }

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

            const { error } = await supabase
                .from('sales')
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

    useEffect(() => {
        setTotalBalance(Number(currentBalance) + Number(previousBalance))
    }, [currentBalance, previousBalance])

    useEffect(() => {
        setRemainingBalance(Number(totalBalance) - Number(receivedAmount))
    }, [totalBalance, receivedAmount])

    return (

        <div className="sale-page">
            <div className="sale-header">
                <h2>Sale</h2>

                <div className="sale-header-actions">
                    <Link to={"/materials"} className="sale-nav-link">
                        Raw Materials →
                    </Link>

                    <button
                        type="button"
                        className="sale-pdf-btn"
                        title="Download Purchase PDF"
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
                    Add Sale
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
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td data-label="Customer">Ahmed</td>
                            <td data-label="Product">Tea</td>
                            <td data-label="Quantity">2 dozen</td>
                            <td data-label="Price">50</td>
                            <td data-label="Previous Balance">500</td>
                            <td data-label="Total">550</td>
                            <td data-label="Received">200</td>
                            <td data-label="Remaining">350</td>
                        </tr>

                        <tr>
                            <td data-label="Customer">Ali</td>
                            <td data-label="Product">Biscuit</td>
                            <td data-label="Quantity">3 carton</td>
                            <td data-label="Price">20</td>
                            <td data-label="Previous Balance">300</td>
                            <td data-label="Total">320</td>
                            <td data-label="Received">100</td>
                            <td data-label="Remaining">220</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>

    );
}

export default Sale;


// i have to make product name field selection box



