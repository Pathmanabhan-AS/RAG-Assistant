import uuid

from app.core.database import collection


class VectorStoreService:

    @staticmethod
    def store_embeddings(
        chunks: list[str],
        embeddings: list[list[float]],
        document_name: str,
        document_id: str
    ):
        """
        Store embeddings in ChromaDB.
        """

        ids = [
            str(uuid.uuid4())
            for _ in chunks
        ]

        metadatas = [
            {
                "document_name": document_name,
                "document_id": document_id
            }
            for _ in chunks
        ]

        collection.add(
            ids=ids,
            documents=chunks,
            embeddings=embeddings,
            metadatas=metadatas
        )

    @staticmethod
    def search(
        query_embedding: list[float],
        document_id: str,
        top_k: int = 4
    ):
        """
        Retrieve relevant chunks.
        """

        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k,
            where={"document_id": document_id}
        )

        return results