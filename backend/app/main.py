import os
from dotenv import load_dotenv

load_dotenv()

# retrive configurations from .env
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL")