interface ChatResponse {
  reply: string;
  model: string;
}

const API_URL = "http://localhost:8000";

export async function sendMessage(message: string): Promise<ChatResponse> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: message }),
  });

  if (!response.ok) {
    throw new Error("Failed to get a response from the server.");
  }

  const data: ChatResponse = await response.json();

  return data;
}
