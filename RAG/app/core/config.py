from dotenv import load_dotenv
import os

load_dotenv()


class Settings:
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
    CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH")
    COLLECTION_NAME = os.getenv("COLLECTION_NAME")


settings = Settings()