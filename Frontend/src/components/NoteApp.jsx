import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const MAX_CHARS = 500;
const API = import.meta.env.VITE_API_BASE_URL || "";

const NoteApp = () => {
  const { noteId } = useParams();
  const textareaRef = useRef(null);
  const isUnlockingRef = useRef(false);

  const [note, setNote] = useState("");
  const [isLocked, setIsLocked] = useState(Boolean(noteId));
  const [loading, setLoading] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [summarizing, setSummarizing] = useState(false);
  const [summary, setSummary] = useState(null);
  const [noteCode, setNoteCode] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [shareLink, setShareLink] = useState("");
  const [generatedPassword, setGeneratedPassword] = useState("");

  /* ---------------- LOCK STATE ---------------- */
  useEffect(() => {
    setIsLocked(Boolean(noteId));
  }, [noteId]);

  /* ---------------- UNLOCK ---------------- */
  const handleUnlock = async (e) => {
    e.preventDefault();
    setUnlocking(true);
    isUnlockingRef.current = true;

    try {
      const res = await axios.post(`${API}/notes/verify/${noteId}`, {
        password: passwordInput,
      });

      setNote(res.data.content);
      setNoteCode(noteId);
      setIsLocked(false);
      toast.success("Note unlocked");
    } catch {
      toast.error("Wrong password");
    } finally {
      setUnlocking(false);
      setPasswordInput("");
      setTimeout(() => (isUnlockingRef.current = false), 500);
    }
  };

  /* ---------------- AUTOSAVE ---------------- */
  useEffect(() => {
    if (!noteCode) return;
    if (isUnlockingRef.current) return;

    const timer = setTimeout(handleSave, 1200);
    return () => clearTimeout(timer);
  }, [note]);

  /* ---------------- SAVE ---------------- */
  const handleSave = async () => {
    if (!note.trim()) return;

    try {
      setLoading(true);

      const res = await axios.post(`${API}/notes`, {
        content: note,
        code: noteCode || undefined,
      });

      if (!noteCode) {
        const { code, password } = res.data;
        setNoteCode(code);
        setGeneratedPassword(password);

        const url = `${window.location.origin}/${code}`;
        setShareLink(url);
        window.history.replaceState(null, "", `/${code}`);

        toast.success("Note created");
      } else {
        toast.info("Note updated");
      }
    } catch {
      toast.error("Failed to save note");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- SUMMARY ---------------- */
  const handleSummarize = async () => {
    if (!note.trim()) return;

    try {
      setSummarizing(true);
      const res = await axios.post(`${API}/notes/summarize`, { text: note });
      setSummary(res.data.summary);
      toast.success("Summary generated");
    } catch {
      toast.error("Summary failed");
    } finally {
      setSummarizing(false);
    }
  };

  /* ---------------- COPY ---------------- */
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      toast.success("Link copied");
    } catch {
      toast.error("Copy failed");
    }
  };

  const onNoteChange = (e) => {
    const v = e.target.value;
    setNote(v.length <= MAX_CHARS ? v : v.slice(0, MAX_CHARS));
  };

  useEffect(() => {
    if (!isLocked && textareaRef.current) textareaRef.current.focus();
  }, [isLocked]);

  return (
    <div className="min-h-screen bg-white text-black">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">
              Workspace
            </p>
            <h1 className="text-xl font-semibold">Private note</h1>
          </div>
          <p className="text-sm text-gray-500">
            {note.length}/{MAX_CHARS}
          </p>
        </div>

        {/* LOCKED */}
        {isLocked ? (
          <form
            onSubmit={handleUnlock}
            className="border p-6 max-w-sm mx-auto space-y-4"
          >
            <h3 className="font-medium">Password required</h3>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter password"
              required
              className="w-full border-b py-2 outline-none"
            />
            <button
              disabled={unlocking}
              className="w-full bg-black text-white py-2"
            >
              {unlocking ? "Unlocking..." : "Unlock"}
            </button>
          </form>
        ) : (
          <>
            {/* EDITOR */}
            <textarea
              ref={textareaRef}
              value={note}
              onChange={onNoteChange}
              placeholder="Write your private note here..."
              className="w-full min-h-[260px] border p-4 outline-none resize-none"
            />

            {/* ACTIONS */}
            <div className="flex flex-wrap gap-3 mt-4">
              <button
                onClick={handleSave}
                disabled={loading}
                className="border px-4 py-2"
              >
                {loading ? "Saving..." : "Save"}
              </button>

              <button
                onClick={handleSummarize}
                disabled={summarizing}
                className="bg-black text-white px-4 py-2"
              >
                {summarizing ? "Summarizing..." : "Summarize"}
              </button>
            </div>

            {/* SUMMARY */}
            {summary && (
              <div className="mt-6 border bg-gray-50 p-4">
                <h3 className="font-medium mb-2">Summary</h3>
                <p className="text-sm">{summary}</p>
              </div>
            )}

            {/* SHARE */}
            {shareLink && (
              <div className="mt-6 border-t pt-4 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Share link</p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      readOnly
                      value={shareLink}
                      className="flex-1 border px-3 py-2 text-sm"
                    />
                    <button
                      onClick={handleCopy}
                      className="border px-4 py-2"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {generatedPassword && (
                  <p className="text-sm">
                    <span className="font-medium">Password:</span>{" "}
                    {generatedPassword}
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t py-6 text-center text-sm text-gray-600">
        <div className="font-medium text-black">Private Notes</div>
        <div>Secure note sharing with AI-powered summaries</div>
      </footer>
    </div>
  );
};

export default NoteApp;
