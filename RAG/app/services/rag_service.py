from google import genai

from app.core.config import settings
from app.services.embedding_service import EmbeddingService
from app.services.vector_store_service import VectorStoreService


client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)


class RagService:

    @staticmethod
    def ask_question(
        question: str,
        document_id: str
    ):

        # Generate query embedding
        query_embedding = (
            EmbeddingService.generate_embedding(question)
        )

        # Retrieve relevant chunks
        results = VectorStoreService.search(
            query_embedding=query_embedding,
            document_id=document_id,
            top_k=3
        )

        retrieved_chunks = results["documents"][0]

        # Build context
        context = "\n\n".join(retrieved_chunks)

        # Prompt
        prompt = f"""
You are a helpful PDF assistant.

Answer ONLY from the provided context.

If the answer is not available in the context,
say:
"I could not find that in the document."

Context:
{context}

Question:
{question}
"""

        # Gemini response
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return {
            "question": question,
            "answer": response.text,
            "retrieved_chunks": len(retrieved_chunks)
        }
