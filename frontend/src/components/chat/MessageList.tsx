import type { chatMessage } from "@/types/chat";
import MessageItem from "./MessageItem";

interface MessageListProps {
  messages: chatMessage[];
}

function MessageList({ messages }: MessageListProps) {
  return (
    <div className="flex flex-col gap-4 p-6">
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
    </div>
  );
}

export default MessageList;
