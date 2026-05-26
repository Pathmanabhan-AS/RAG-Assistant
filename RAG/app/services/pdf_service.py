from pathlib import Path
import uuid

import fitz
from fastapi import UploadFile


class PDFService:

    @staticmethod
    async def save_pdf(file: UploadFile) -> tuple[str, str]:
        """
        Save uploaded PDF to disk.
        Returns the file path and the unique document ID.
        """

        document_id = str(uuid.uuid4())
        file_id = f"{document_id}.pdf"

        file_path = Path("uploads") / file_id

        content = await file.read()

        with open(file_path, "wb") as pdf_file:
            pdf_file.write(content)

        return str(file_path), document_id

    @staticmethod
    def extract_text(pdf_path: str) -> str:
        """
        Extract text from PDF.
        """

        document = fitz.open(pdf_path)

        full_text = []

        for page in document:
            text = page.get_text()

            if text.strip():
                full_text.append(text)

        document.close()

        return "\n".join(full_text)