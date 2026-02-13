import google.generativeai as genai
import os

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

def summarize_text(text: str):
    try:
        model = genai.GenerativeModel("gemini-flash-lite-latest")
        prompt = f"Please provide a concise summary of the following text The summary should be Short 3–5 bullet points or a short paragraph Based only on the note content:\n\n{text}"
        response = model.generate_content(prompt)
        return response.text
    except Exception:
        return "Summary is temporarily unavailable."
