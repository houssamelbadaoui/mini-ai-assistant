import type { chatMessage } from "@/types/chat";
import MessageList from "./MessageList";
import React, { useState } from "react";

import { sendMessage } from "@/services/chatService";
import ChatInput from "./ChatInput";

interface ChatAreaProps {
  messages: chatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<chatMessage[]>>;
}

function ChatArea({ messages, setMessages }: ChatAreaProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend(message: string) {
    const userMessage: chatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    const assistantMessageId = crypto.randomUUID();

    const assitantMessage: chatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
      assitantMessage,
    ]);

    setError(null);
    setIsLoading(true);

    try {
      await sendMessage(message, (chunk) => {
        setMessages((currentMessages) =>
          currentMessages.map((msg) =>
            msg.id === assistantMessageId
              ? {
                  ...msg,
                  content: msg.content + chunk,
                }
              : msg,
          ),
        );
      });
    } catch (error) {
      console.error(error);

      setMessages((currentMessages) =>
        currentMessages.filter((msg) => msg.id !== assistantMessageId),
      );

      setError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-zinc-950">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-800 px-6">
        <div>
          <h2 className="font-semibold">Mini AI Assistant</h2>
          <p className="text-xs text-zinc-400">Your personal AI assistant</p>
        </div>

        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          Local AI
        </span>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <MessageList messages={messages} />

        {isLoading && (
          <p className="px-6 pb-4 text-sm text-zinc-400">
            Assistant is responding...
          </p>
        )}

        {error && <p className="px-6 pb-4 text-sm text-red-400">{error}</p>}
      </div>

      <div className="border-t border-zinc-800 p-4">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </main>
  );
}

export default ChatArea;
