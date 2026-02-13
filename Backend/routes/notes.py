from flask import Blueprint, request, jsonify
from datetime import datetime

from db import notes_collection
from utils.code_utils import generate_code
from utils.password_utils import generate_password, hash_password, verify_password
from services.gemini import summarize_text

notes_bp = Blueprint("notes", __name__)

# ---------- CREATE OR UPDATE NOTE ----------
@notes_bp.route("/notes", methods=["POST"])
def create_or_update_note():
    data = request.json or {}
    content = data.get("content", "").strip()
    code = data.get("code")

    if not content:
        return jsonify({"message": "Note content required"}), 400

    # Update existing note
    if code:
        note = notes_collection.find_one({"code": code})
        if not note:
            return jsonify({"message": "Note not found"}), 404

        notes_collection.update_one(
            {"code": code},
            {"$set": {"content": content}}
        )

        return jsonify({"code": code}), 200

    # Create new note
    password = generate_password()
    password_hash = hash_password(password)

    code = generate_code()
    while notes_collection.find_one({"code": code}):
        code = generate_code()

    notes_collection.insert_one({
        "code": code,
        "content": content,
        "password_hash": password_hash,
        "created_at": datetime.utcnow()
    })

    return jsonify({
        "code": code,
        "password": password
    }), 201


# ---------- VERIFY PASSWORD ----------
@notes_bp.route("/notes/verify/<code>", methods=["POST"])
def verify_note_password(code):
    data = request.json or {}
    password = data.get("password", "")

    note = notes_collection.find_one({"code": code})
    if not note:
        return jsonify({"message": "Note not found"}), 404

    if not verify_password(password, note["password_hash"]):
        return jsonify({"message": "Invalid password"}), 401

    return jsonify({"content": note["content"]}), 200


# ---------- BLOCK DIRECT ACCESS ----------
@notes_bp.route("/notes/<code>", methods=["GET"])
def block_direct_access(code):
    note = notes_collection.find_one({"code": code})
    if not note:
        return jsonify({"message": "Note not found"}), 404

    return jsonify({"password_required": True}), 403


# ---------- SUMMARY ----------
@notes_bp.route("/notes/summarize", methods=["POST"])
def summarize_note():
    data = request.json or {}
    text = data.get("text", "").strip()

    if not text:
        return jsonify({"summary": ""}), 200

    summary = summarize_text(text)
    return jsonify({"summary": summary}), 200
