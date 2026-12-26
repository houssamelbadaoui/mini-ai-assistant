export type MessageRole = "user" | "assistant";

export interface chatMessage {
  id: string;
  role: MessageRole;
  content: string;
}
