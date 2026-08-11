import React, { useEffect, useState } from "react";
import { fetchAdminMessages, markAdminMessageRead, deleteAdminMessage } from "../api/client";
import { MdMarkEmailRead, MdMarkEmailUnread, MdDelete, MdClose, MdEmail } from "react-icons/md";

export const MessagesManager: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);

  const loadMessages = () => {
    fetchAdminMessages()
      .then((res) => setMessages(res.messages || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleOpenMessage = async (m: any) => {
    setSelectedMessage(m);
    if (!m.isRead) {
      try {
        await markAdminMessageRead(m.id, true);
        loadMessages();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleToggleRead = async (e: React.MouseEvent, id: string, currentRead: boolean) => {
    e.stopPropagation();
    try {
      await markAdminMessageRead(id, !currentRead);
      loadMessages();
    } catch (err: any) {
      alert(err.message || "Failed to update status");
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm("Delete this contact message permanently?")) {
      try {
        await deleteAdminMessage(id);
        if (selectedMessage?.id === id) setSelectedMessage(null);
        loadMessages();
      } catch (err: any) {
        alert(err.message || "Failed to delete message");
      }
    }
  };

  if (loading) return <div>Loading messages...</div>;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>Contact Messages Inbox</h1>
        <p style={{ opacity: 0.7, margin: "4px 0 0" }}>Inquiries submitted through your portfolio contact form</p>
      </div>

      <div className="admin-card">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Sender</th>
                <th>Email</th>
                <th>Message Preview</th>
                <th>Received Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: 32, opacity: 0.6 }}>
                    No messages received yet.
                  </td>
                </tr>
              ) : (
                messages.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => handleOpenMessage(m)}
                    style={{ cursor: "pointer", fontWeight: m.isRead ? "normal" : "600" }}
                  >
                    <td>{m.name}</td>
                    <td>{m.email}</td>
                    <td style={{ maxWidth: 300, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {m.message}
                    </td>
                    <td>{new Date(m.createdAt).toLocaleString()}</td>
                    <td>
                      <span className={`tag-badge ${m.isRead ? "tag-inactive" : "tag-active"}`}>
                        {m.isRead ? "Read" : "NEW UNREAD"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          onClick={(e) => handleToggleRead(e, m.id, m.isRead)}
                          className="admin-btn admin-btn-outline"
                          title={m.isRead ? "Mark Unread" : "Mark Read"}
                        >
                          {m.isRead ? <MdMarkEmailUnread /> : <MdMarkEmailRead color="#22c55e" />}
                        </button>
                        <button
                          onClick={(e) => handleDelete(e, m.id)}
                          className="admin-btn admin-btn-danger"
                          title="Delete"
                        >
                          <MdDelete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedMessage && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <MdEmail size={28} color="var(--accentColor, #5eead4)" />
                <div>
                  <h2 style={{ margin: 0, fontSize: 20 }}>{selectedMessage.name}</h2>
                  <a href={`mailto:${selectedMessage.email}`} style={{ color: "var(--accentColor, #5eead4)", fontSize: 14 }}>
                    {selectedMessage.email}
                  </a>
                </div>
              </div>
              <button onClick={() => setSelectedMessage(null)} style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <MdClose size={24} />
              </button>
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", padding: 20, borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)", marginBottom: 20 }}>
              <div style={{ fontSize: 12, opacity: 0.6, marginBottom: 12 }}>
                Received on: {new Date(selectedMessage.createdAt).toLocaleString()}
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "1.6", whiteSpace: "pre-wrap" }}>
                {selectedMessage.message}
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <a href={`mailto:${selectedMessage.email}?subject=Re: Portfolio Inquiry`} className="admin-btn admin-btn-primary">
                Reply via Email
              </a>
              <button onClick={() => setSelectedMessage(null)} className="admin-btn admin-btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
