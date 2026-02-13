from google import genai
import os

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def summarize_text(text: str) -> str:
    try:
        response = client.models.generate_content(
            model="models/gemini-flash-lite-latest",
            contents=text
        )
        return response.text.strip()
    except Exception as e:
        # print(e)
        return ""
