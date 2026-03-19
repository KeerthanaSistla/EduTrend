from fastapi import APIRouter
from ..schemas import RAGRequest, RAGResponse

router = APIRouter(prefix="/mentor", tags=["mentor"])


@router.post("/rag", response_model=RAGResponse)
async def rag_answer(req: RAGRequest):
    # Placeholder for real RAG with LangChain + Chroma/Pinecone
    answer = f"[RAG] Based on your request: {req.prompt}. Start with Python, LangChain, and build a data pipeline."
    return RAGResponse(answer=answer, source_docs=["trends_dataset_v1", "mentor_knowledge_base"])
