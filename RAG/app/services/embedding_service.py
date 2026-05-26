from sentence_transformers import SentenceTransformer


class EmbeddingService:

    model = SentenceTransformer(
        "BAAI/bge-small-en-v1.5"
    )

    @classmethod
    def generate_embedding(
        cls,
        text: str
    ) -> list[float]:
        """
        Generate embedding for a single text.
        """

        embedding = cls.model.encode(text)

        return embedding.tolist()

    @classmethod
    def generate_embeddings(
        cls,
        texts: list[str]
    ) -> list[list[float]]:
        """
        Generate embeddings for multiple texts.
        """

        embeddings = cls.model.encode(texts)

        return embeddings.tolist()