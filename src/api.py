from fastapi import FastAPI
from pydantic import BaseModel, Field

from .database import search_stored_policies 
from .context import build_context
from .prompts import build_prompt
from .llm import generate_answer
    

# Create our fastAPI application
app = FastAPI(
    title="Financial Policy AI Assistant",
    description="AI-powered financial policy Q&A using RAG",
    version="1.0.0"
)

# Health check endpoint
@app.get("/health")
def health_check():
    return {"status": "ok"} 



class AskRequest(BaseModel):
    question: str = Field(min_length=3, max_length=1000)


@app.post("/ask")
def ask_policy(request: AskRequest):
    question = request.question.strip()

    if len(question) < 3:
        raise HTTPException(
            status_code=422,
            detail="Please enter a valid question."
        )

    results = search_stored_policies(question, top_k=3)

    if not results:
        return {
            "answer": "No policy documents were found.",
            "sources": []
        }

    context = build_context(results)
    prompt = build_prompt(question, context)
    answer = generate_answer(prompt)

    sources = [
        {
            "source": result["source"],
            "section": result["section"],
            "chunk_id": result["chunk_id"],
            "similarity": round(result["similarity"], 3)
        }
        for result in results
    ]

    return {
        "answer": answer,
        "sources": sources
    }
