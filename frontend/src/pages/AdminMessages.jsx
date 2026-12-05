
import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../AuthContext";
import { Navigate } from "react-router-dom";

function AdminMessages() {
  const { isAdmin } = useAuth();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchMessages() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/contact");
      setMessages(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load contact messages."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAdmin) {
      fetchMessages();
    }
  }, [isAdmin]);

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  async function markAsRead(id) {
    try {
      await api.patch(`/contact/${id}/read`);
      fetchMessages();
    } catch (err) {
      setError("Unable to update message.");
    }
  }

  async function deleteMessage(id) {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      await api.delete(`/contact/${id}`);
      fetchMessages();
    } catch (err) {
      setError("Unable to delete message.");
    }
  }

  return (
    <div className="inner-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>Contact Messages</h1>
          <p>Messages and feedback from your Food_Mood visitors.</p>
        </div>
      </section>

      <section className="container" style={{ padding: "50px 0" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "25px"
        }}>
          <h2>Inbox ({messages.length})</h2>

          <button
            className="btn primary"
            onClick={fetchMessages}
            disabled={loading}
          >
            Refresh Messages
          </button>
        </div>

        {error && (
          <p className="message error">{error}</p>
        )}

        {loading ? (
          <p>Loading messages...</p>
        ) : messages.length === 0 ? (
          <p>No contact messages received yet.</p>
        ) : (
          <div style={{
            display: "grid",
            gap: "20px"
          }}>
            {messages.map((item) => (
              <article
                key={item.id}
                style={{
                  padding: "24px",
                  border: "1px solid #eadfce",
                  borderRadius: "14px",
                  background: "#fff"
                }}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "10px"
                }}>
                  <h3>{item.name}</h3>

                  <span>
                    {item.is_read ? "✓ Read" : "● New"}
                  </span>
                </div>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${item.email}`}>
                    {item.email}
                  </a>
                </p>

                <p>
                  <strong>Received:</strong>{" "}
                  {new Date(item.created_at).toLocaleString()}
                </p>

                <p style={{
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.7,
                  margin: "18px 0"
                }}>
                  {item.message}
                </p>

                <div style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap"
                }}>
                  {!item.is_read && (
                    <button
                      className="btn primary"
                      onClick={() => markAsRead(item.id)}
                    >
                      Mark as Read
                    </button>
                  )}

                  <button
                    className="btn"
                    onClick={() => deleteMessage(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default AdminMessages;
