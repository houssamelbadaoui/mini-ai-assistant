import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import ChatArea from "./components/chat/ChatArea";

import type { chatMessage } from "./types/chat";

function App() {
  const [messages, setMessages] = useState<chatMessage[]>([]);

  function handleNewChat() {
    setMessages([]);
  }

  return (
    <div className="flex h-svh overflow-hidden bg-zinc-950">
      <Sidebar onNewChat={handleNewChat} />
      <ChatArea messages={messages} setMessages={setMessages} />
    </div>
  );
}

export default App;
