import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <main className="max-w-7xl mx-auto w-full px-6 py-16 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <section>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
              Private notes
            </p>

            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              Write your note here.
            </h1>

            <p className="mt-5 text-gray-600 max-w-md leading-relaxed">
              Create a private note and share it securely using a unique link and
              password. No accounts. No friction.
            </p>

            <div className="mt-8 flex items-center gap-8">
              <button
                onClick={() => navigate("/note")}
                className="text-base font-medium text-black hover:underline"
              >
                Create note →
              </button>

              <span className="text-sm text-gray-500">
                No credit card required
              </span>
            </div>
          </section>

          <section className="max-w-lg">
            <h2 className="text-2xl md:text-3xl font-semibold leading-snug">
              Empowering simple, secure communication.
            </h2>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Share sensitive thoughts or information without logins or
              unnecessary exposure. Notes remain locked until the correct
              password is provided.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              After unlocking, generate an AI-powered summary directly from the
              backend — ensuring privacy and clarity.
            </p>
          </section>

        </div>
      </main>

      <section className="w-full bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl font-semibold text-center mb-12">
            Quick flow
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <p className="text-xs text-gray-500 mb-2">STEP 01</p>
              <h4 className="font-medium">Create a note</h4>
              <p className="text-sm text-gray-600 mt-2">
                Write up to 500 characters and store it securely.
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">STEP 02</p>
              <h4 className="font-medium">Share securely</h4>
              <p className="text-sm text-gray-600 mt-2">
                Get a unique link and password to control access.
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">STEP 03</p>
              <h4 className="font-medium">Unlock & summarize</h4>
              <p className="text-sm text-gray-600 mt-2">
                View the note and generate an AI summary on demand.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-600">
        <div className="font-medium text-black">Private Notes</div>
        <div className="mt-1">
          Secure note sharing with AI-powered summaries.
        </div>
      </footer>
    </div>
  );
};

export default Home;
