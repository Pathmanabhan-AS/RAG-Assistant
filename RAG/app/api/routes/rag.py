from fastapi import (
    APIRouter,
    File,
    HTTPException,
    UploadFile
)

from app.models.schemas import QuestionRequest
from app.services.embedding_service import EmbeddingService
from app.services.pdf_service import PDFService
from app.services.rag_service import RagService
from app.services.vector_store_service import VectorStoreService
from app.utils.text_splitter import split_text

router = APIRouter(
    prefix="/rag",
    tags=["RAG"]
)


@router.get("/health")
async def health_check():

    return {
        "status": "healthy"
    }


@router.post("/upload-pdf")
async def upload_pdf(
    file: UploadFile = File(...)
):

    try:

        # Validate file type
        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=400,
                detail="Only PDF files are allowed"
            )

        # Save PDF
        pdf_path, document_id = await PDFService.save_pdf(file)

        # Extract text
        extracted_text = PDFService.extract_text(pdf_path)

        if not extracted_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in PDF"
            )

        # Split text into chunks
        chunks = split_text(
            text=extracted_text,
            chunk_size=500,
            chunk_overlap=100
        )

        # Temporary safeguard for MVP
        chunks = chunks[:20]

        # Generate embeddings
        embeddings = (
            EmbeddingService.generate_embeddings(chunks)
        )

        # Store in ChromaDB
        VectorStoreService.store_embeddings(
            chunks=chunks,
            embeddings=embeddings,
            document_name=file.filename,
            document_id=document_id
        )

        return {
            "message": "PDF processed successfully",
            "document_name": file.filename,
            "document_id": document_id,
            "chunks_stored": len(chunks)
        }

    except HTTPException:
        raise

    except Exception as error:

        print(error)

        raise HTTPException(
            status_code=500,
            detail="Failed to process PDF"
        )


@router.post("/ask")
async def ask_question(
    payload: QuestionRequest
):

    try:

        if not payload.question.strip():
            raise HTTPException(
                status_code=400,
                detail="Question cannot be empty"
            )

        response = RagService.ask_question(
            question=payload.question,
            document_id=payload.document_id
        )

        return response

    except HTTPException:
        raise

    except Exception as error:

        print(error)

        raise HTTPException(
            status_code=500,
            detail="Failed to generate response"
        )
