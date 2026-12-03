import { Link } from "react-router";
import "./restockNotes.css";

function RestockNotes() {
    return (
        <div className="note-page">
            {/* Header */}
            <div className="note-header">
                <h2>Important Notes</h2>
                <div className="note-header-actions">

                    <Link to={"../homeexpense"} className="emoji-link">
                        <span className="note-header-img">🏠</span>
                    </Link>

                    <Link to="../sale" className="emoji-link">
                        <span className="note-header-img">🏭</span>
                    </Link>

                    <button
                        type="button"
                        className="note-pdf-btn"
                        title="Download Purchase PDF"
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
                    />
                </label>

                <label className="note-field-priority">
                    Priority
                    <select defaultValue="High">
                        <option value="High">High (Urgent)</option>
                        <option value="Normal">Normal</option>
                    </select>
                </label>

                <button type="button" className="note-add-btn">
                    Save Note
                </button>
            </form>

            {/* Notes List */}
            <div className="note-list-wrapper">
                <ul className="note-list">
                    <li className="note-item">
                        <div className="note-item-content">
                            <span className="note-badge note-badge-urgent">Urgent</span>
                            <p className="note-text">
                                Bottles khatam ho gayi hain — wholesale market se leni hain.
                            </p>
                        </div>
                        <div className="note-action-btns">
                            <button type="button" className="note-edit-btn">
                                Edit
                            </button>
                            <button type="button" className="note-delete-btn">
                                Delete
                            </button>
                        </div>
                    </li>

                    <li className="note-item">
                        <div className="note-item-content">
                            <span className="note-badge note-badge-normal">Normal</span>
                            <p className="note-text">
                                Polish labels print karwane hain.
                            </p>
                        </div>
                        <div className="note-action-btns">
                            <button type="button" className="note-edit-btn">
                                Edit
                            </button>
                            <button type="button" className="note-delete-btn">
                                Delete
                            </button>
                        </div>
                    </li>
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
            </footer>
        </div>
    );
}

export default RestockNotes;