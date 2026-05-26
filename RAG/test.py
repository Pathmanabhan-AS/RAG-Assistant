from dotenv import load_dotenv
import os

from google import genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

print("API KEY:")
print(api_key[:15], "...")

client = genai.Client(
    api_key=api_key
)

try:

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="Hello"
    )

    print("\nSUCCESS:")
    print(response.text)

except Exception as e:
    print("\nERROR:")
    print(e)