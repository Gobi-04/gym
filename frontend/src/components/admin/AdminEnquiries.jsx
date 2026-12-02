import React, { useState, useEffect, useMemo } from "react";
import {
  FiSearch,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiTrash2,
  FiEye,
  FiX,
  FiCheck,
  FiClock,
  FiUser,
} from "react-icons/fi";
import { api } from "../../services/api";
import "../../styles/AdminEnquiries.css";

const formatDateTime = (value) => {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .getAdminInquiries()
      .then((res) => {
        if (!cancelled && Array.isArray(res)) {
          setEnquiries(res);
        }
      })
      .catch(() => {
        if (!cancelled) {
          try {
            const local = JSON.parse(localStorage.getItem("fitguideEnquiries") || "[]");
            setEnquiries(Array.isArray(local) ? local : []);
          } catch {
            setEnquiries([]);
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredEnquiries = useMemo(() => {
    if (!searchTerm.trim()) return enquiries;
    const q = searchTerm.toLowerCase();
    return enquiries.filter(
      (item) =>
        item.name?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q)
    );
  }, [enquiries, searchTerm]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this customer enquiry?")) return;
    setEnquiries((prev) => prev.filter((item) => item.id !== id));
    if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
    try {
      await api.deleteAdminInquiry(id);
    } catch {
      const local = JSON.parse(localStorage.getItem("fitguideEnquiries") || "[]");
      localStorage.setItem(
        "fitguideEnquiries",
        JSON.stringify(local.filter((item) => item.id !== id))
      );
    }
    showToast("Enquiry deleted successfully.");
  };

  return (
    <div className="admin-enquiries-page">
      {toastMessage && (
        <div className="admin-toast-banner">
          <FiCheck /> {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="admin-enquiries-header-row">
        <div className="admin-heading-block">
          <h1>Customer Enquiries</h1>
          <p>
            View and manage messages submitted through the FITGUIDE landing page
            contact form.
          </p>
        </div>
        <div className="admin-enquiries-count-badge">
          Showing <strong>{filteredEnquiries.length}</strong> of{" "}
          <strong>{enquiries.length}</strong> enquiries
        </div>
      </div>

      {/* Search Bar */}
      <div className="admin-enquiries-toolbar">
        <div className="admin-enquiries-search-box">
          <FiSearch className="admin-enquiries-search-icon" />
          <input
            type="text"
            placeholder="Search by name, email, phone, or message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="admin-members-table-card">
        <div className="admin-members-table-wrapper">
          <table className="admin-members-table admin-enquiries-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email ID</th>
                <th>Phone Number</th>
                <th>Message</th>
                <th>Received At</th>
                <th style={{ textAlign: "right", paddingRight: "24px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="admin-no-results-cell">
                    Loading customer enquiries...
                  </td>
                </tr>
              ) : filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((item) => (
                  <tr key={item.id}>
                    <td className="member-name-cell">{item.name}</td>
                    <td className="member-email-cell">{item.email}</td>
                    <td className="member-phone-cell">{item.phone || "—"}</td>
                    <td className="enquiry-message-cell">
                      <span className="enquiry-message-preview">{item.message}</span>
                    </td>
                    <td className="enquiry-date-cell">
                      {formatDateTime(item.created_at)}
                    </td>
                    <td style={{ textAlign: "right", paddingRight: "20px" }}>
                      <div className="admin-actions-group" style={{ justifyContent: "flex-end" }}>
                        <button
                          type="button"
                          className="admin-action-btn admin-view-btn"
                          onClick={() => setSelectedEnquiry(item)}
                        >
                          <FiEye />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          className="admin-enquiry-delete-btn"
                          onClick={() => handleDelete(item.id)}
                          title="Delete Enquiry"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="admin-no-results-cell">
                    No customer enquiries found yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Enquiry Modal */}
      {selectedEnquiry && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            className="admin-modal-window"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-top">
              <div className="admin-modal-title-wrap">
                <span className="admin-modal-id-badge">
                  ENQ-{String(selectedEnquiry.id).padStart(3, "0")}
                </span>
                <h2>{selectedEnquiry.name}</h2>
              </div>
              <button
                type="button"
                className="admin-modal-close-btn"
                onClick={() => setSelectedEnquiry(null)}
              >
                <FiX />
              </button>
            </div>

            <div className="admin-modal-body">
              <div className="admin-modal-info-grid">
                <div className="admin-modal-info-item">
                  <span className="info-label">
                    <FiUser /> Full Name
                  </span>
                  <span className="info-val">{selectedEnquiry.name}</span>
                </div>
                <div className="admin-modal-info-item">
                  <span className="info-label">
                    <FiClock /> Received At
                  </span>
                  <span className="info-val">
                    {formatDateTime(selectedEnquiry.created_at)}
                  </span>
                </div>
                <div className="admin-modal-info-item">
                  <span className="info-label">
                    <FiMail /> Email ID
                  </span>
                  <span className="info-val">{selectedEnquiry.email}</span>
                </div>
                <div className="admin-modal-info-item">
                  <span className="info-label">
                    <FiPhone /> Phone Number
                  </span>
                  <span className="info-val">{selectedEnquiry.phone || "—"}</span>
                </div>
              </div>

              <div className="admin-enquiry-full-msg-box">
                <span className="info-label">
                  <FiMessageSquare /> Customer Message
                </span>
                <p>{selectedEnquiry.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminEnquiries;
