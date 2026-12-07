import { Link } from "react-router";
import "./restockNotes.css";
import { useEffect, useState } from "react";
import supabase from "../credentials";


import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function RestockNotes() {


    const [text, setText] = useState("");
    const [priority, setPriority] = useState("High");

    const [flag, setFlag] = useState(true);

    const [editId, setEditId] = useState(undefined);

    const addPoint = async () => {

        if (!text) {
            return
        }

        try {

            if (!editId) {

                const { error } = await supabase
                    .from('restock_notes')
                    .insert({ note_text: text, priority: priority })

                if (error) {
                    console.log(error.message);
                    return
                }
                setText("")
                setFlag(!flag);

            } else {
                const { error } = await supabase
                    .from('restock_notes')
                    .update({ note_text: text, priority: priority })
                    .eq('id', editId)

                if (error) {
                    console.log(error.message);
                    return
                }
                setText("")
                setFlag(!flag);
                setEditId(undefined)

            }
        } catch (err) {
            console.error('Insert failed:', err?.message || err);
        }
    }

    const [allPoints, setAllPoints] = useState([]);

    const gettingData = async () => {
        try {

            const { data, error } = await supabase
                .from('restock_notes')
                .select()
                .order('id', { ascending: false })

            if (error) {
                console.error(error.message);
            } else {
                setAllPoints(data)
            }

        } catch (error) {
            console.error('Insert failed:', error?.message || error);

        }
    }

    const deletePoint = async (id) => {

        if (!confirm("Do you really want to delete it?")) {
            return
        }

        const response = await supabase
            .from('restock_notes')
            .delete()
            .eq('id', id)

        setFlag(!flag)

        try {

        } catch (error) {
            console.error('Insert failed:', error?.message || error);

        }

    }

    const editPoint = async (id) => {

        try {

            const { data, error } = await supabase
                .from('restock_notes')
                .select()
                .eq("id", id)

            if (error) {
                console.log(error.message);

            } else {

                setText(data[0].note_text)
                setPriority(data[0].priority)
                setEditId(id)
            }

        } catch (error) {
            console.error('Insert failed:', error?.message || error);

        }

    }

    const downloadPDF = () => {

        if (!confirm("Download Notes Report")) {
            return;
        }

        const doc = new jsPDF();

        doc.text("Points / Notes Report", 14, 15);

        autoTable(doc, {
            startY: 25,
            head: [[
                "Date",
                "Priority",
                "Note"
            ]],
            body: allPoints.map((item) => [
                item.created_at
                    ? new Date(item.created_at).toLocaleDateString("en-GB")
                    : "",
                item.priority,
                item.note_text
            ]),
            styles: { fontSize: 8, cellPadding: 3 },
            theme: "grid",
            columnStyles: {
                2: { cellWidth: 120 }
            }
        });

        doc.save("Points-Notes-Report.pdf");
    };

    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()
        if(error){
            console.log(error);
        }

    }

    useEffect(() => {
        gettingData()
    }, [flag])


    return (
        <div className="note-page">
            {/* Header */}
            <div className="note-header">
                <div className="note-header-top">
                    <h2>Important Notes</h2>

                    <div className="note-header-emojis">
                        <Link to={"../homeexpense"} className="emoji-link" title="Home Expense">
                            <span className="note-header-img">🏠</span>
                        </Link>

                        <Link to="../sale" className="emoji-link" title="Sale">
                            <span className="note-header-img">🏭</span>
                        </Link>
                    </div>
                </div>

                <div className="note-header-actions">
                    <button
                        type="button"
                        className="note-pdf-btn"
                        title="Download Purchase PDF"
                        onClick={downloadPDF}
                    >
                        <span>↓</span> PDF
                    </button>
                </div>
            </div>

            {/* Add Note Form */}
            <form className="note-form">
                <label className="note-field-grow">
                    Important Item / Note
                    <input
                        type="text"
                        placeholder="e.g. Bottles khatam ho gayi hain, labels lane hain..."
                        value={text}
                        onChange={e => setText(e.target.value)}
                    />
                </label>

                <label className="note-field-priority">
                    Priority
                    <select value={priority} onChange={e => setPriority(e.target.value)}>
                        <option value="High">High (Urgent)</option>
                        <option value="Normal">Normal</option>
                    </select>
                </label>

                <button type="button" className="note-add-btn" onClick={addPoint}>
                    {editId
                        ?
                        "Update Note"
                        :
                        "Save Note"
                    }
                </button>
            </form>

            {/* Notes List */}
            <div className="note-list-wrapper">
                <ul className="note-list">
                    {allPoints.map(item => {
                        return (


                            <li key={item.id} className="note-item">

                                <span className="note-row-date">
                                    {item.created_at &&
                                        new Date(item.created_at).toLocaleDateString("en-GB")}
                                </span>

                                <div className="note-item-content">
                                    <span className={`note-badge note-badge-${item.priority === "High" ? "urgent" : "normal"}`}>
                                        {item.priority}
                                    </span>

                                    <p className="note-text">
                                        {item.note_text}
                                    </p>
                                </div>

                                <div className="note-action-btns">
                                    <button
                                        type="button"
                                        className="note-edit-btn"
                                        onClick={() => editPoint(item.id)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="note-delete-btn"
                                        onClick={() => deletePoint(item.id)}
                                    >
                                        Delete
                                    </button>
                                </div>

                            </li>

                        )
                    })}

                </ul>
            </div>

            {/* Footer */}
            <footer className="note-footer">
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
                    className="note-logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </footer>
        </div>
    );
}

export default RestockNotes;