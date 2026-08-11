import { useState, FormEvent } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { sendContactMessage } from "../api/client";

const Contact = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const updateField = (
    field: keyof typeof form,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendContactMessage(form.name, form.email, form.message);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      // Fallback to legacy endpoint if local server is unreachable
      try {
        const response = await fetch("https://formsubmit.co/ajax/hassanabbas7710@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
          }),
        });
        if (response.ok) {
          setStatus("sent");
          setForm({ name: "", email: "", message: "" });
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }
    }
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>

        <div className="contact-flex">
          <div className="contact-box contact-info">
            <h4>Email</h4>
            <p>
              <a href="mailto:hassanabbas7710@gmail.com" data-cursor="disable">
                hassanabbas7710@gmail.com
              </a>
            </p>
            <h4>LinkedIn</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/hassan01/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — Chaudhary Hassan Abbas <MdArrowOutward />
              </a>
            </p>

            <h4>Social</h4>
            <a
              href="https://github.com/chaklu"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/leftbraincoder/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>

          <div className="contact-box contact-form-box">
            {status === "sent" ? (
              <div className="contact-form-success">
                <h4>Message sent</h4>
                <p>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  className="contact-form-reset"
                  data-cursor="disable"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity"
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                  />
                </div>
                {status === "error" && (
                  <p className="contact-form-error">
                    Something went wrong. Please email me directly or try again.
                  </p>
                )}
                <button
                  className="contact-submit"
                  type="submit"
                  data-cursor="disable"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="contact-credit">
          <h2>
            Designed and Developed by <span>Chaudhary Hassan Abbas</span>
          </h2>
          <h5>
            <MdCopyright /> 2026
          </h5>
        </div>
      </div>
    </div>
  );
};

export default Contact;