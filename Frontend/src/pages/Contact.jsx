import React, { useState } from "react";
import { toast } from "react-toastify";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("https://formspree.io/f/xvoebwzg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      toast.success("Message sent successfully!", { autoClose: 3000 });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again.", {
        autoClose: 3000,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-black min-h-screen">
      <main className="max-w-5xl mx-auto px-6 py-16">
        <section className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
            Get in touch
          </h1>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Have a question, feedback, or found an issue? Feel free to reach out.
            We’d love to hear from you.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <h2 className="text-lg font-medium mb-3">Contact details</h2>
            <p className="text-sm text-gray-600 mb-4">
              You can contact us directly via email. We usually respond within
              24–48 hours.
            </p>

            <div className="text-sm text-gray-700 space-y-2">
              <div>
                <span className="font-medium">Email:</span>{" "}
                <a
                  href="mailto:kp3244510@gmail.com"
                  className="hover:underline"
                >
                  kp3244510@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-medium mb-4">Send a message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 py-2 outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 py-2 outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 py-2 outline-none resize-none focus:border-black"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="text-sm font-medium text-black hover:underline disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send message →"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-600">
        <div className="font-medium text-black">Private Notes</div>
        <div className="mt-1">
          Secure note sharing with AI-powered summaries.
        </div>
      </footer>
    </div>
  );
};

export default Contact;
