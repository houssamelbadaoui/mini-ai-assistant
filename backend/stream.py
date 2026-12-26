import asyncio
import httpx

import json

ollama_url = "http://localhost:11434"

async def test_stream():
    playload = {
        "model": "llama3.2:1b",
        "messages": [
            {
                "role": "user",
                "content": "Explain what Python is in a few sentences."
            }
        ],
        "stream": True
    }

    async with httpx.AsyncClient(timeout=120.0) as client:
        async with client.stream(
            "POST",
            f"{ollama_url}/api/chat",
            json=playload
        ) as response:

            response.raise_for_status()

            async for line in response.aiter_lines():
                


                if not line:
                    continue

                data = json.loads(line)
                content = data["message"]["content"]

                if content:
                    print(content, end="", flush=True)
                

asyncio.run(test_stream())