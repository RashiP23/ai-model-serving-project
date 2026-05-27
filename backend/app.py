from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from transformers import pipeline

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MODELS
sentiment_pipeline = pipeline("sentiment-analysis")

summarizer_pipeline = pipeline(
    "text-generation",
    model="gpt2"
)
# HOME
@app.get("/")
def home():
    return {"message": "Backend Running"}

# SENTIMENT
@app.post("/sentiment")
async def sentiment(data: dict):

    result = sentiment_pipeline(data["text"])

    return result

# SUMMARIZATION
@app.post("/summarize")
async def summarize(data: dict):

    prompt = "Summarize this text in short: " + data["text"]

    result = summarizer_pipeline(
        prompt,
        max_length=80,
        num_return_sequences=1
    )

    return [{
        "summary_text": result[0]["generated_text"]
    }]