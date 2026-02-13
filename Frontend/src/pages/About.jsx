import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-black min-h-screen">
      <main className="max-w-6xl mx-auto px-6 py-16">
        <section className="max-w-3xl mb-20">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
            About
          </p>

          <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
            Built for simple, secure note sharing.
          </h1>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Private Notes is a lightweight platform designed to help you create
            and share notes securely. There are no accounts, no tracking, and no
            unnecessary complexity.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Every note is protected with a password, and only users with the
            correct password can unlock and view the content.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div>
            <h3 className="font-medium mb-3">Privacy first</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Notes remain inaccessible until unlocked with the correct
              password. No user accounts or personal data are collected.
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-3">Simple by design</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              The platform focuses only on what matters — writing, sharing, and
              understanding notes without distractions.
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-3">AI-powered clarity</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              After unlocking a note, you can generate a concise AI-powered
              summary directly from the backend for quick understanding.
            </p>
          </div>
        </section>

        <section className="max-w-4xl mb-24">
          <h2 className="text-2xl font-semibold mb-4">Our mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to make secure information sharing effortless.
            Whether you're sharing a temporary thought, instructions, or
            sensitive content, Private Notes ensures that access is controlled
            and content remains private.
          </p>
        </section>

        <section className="border-t border-gray-200 pt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-medium">Start using Private Notes</h3>
            <p className="text-sm text-gray-600 mt-1">
              Create your first private note in seconds.
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="text-base font-medium text-black hover:underline"
          >
            Create a note →
          </button>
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

export default About;
