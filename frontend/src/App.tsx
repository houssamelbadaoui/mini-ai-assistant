import Sidebar from "./components/layout/Sidebar";
import ChatArea from "./components/chat/ChatArea";

function App() {
  return (
    <div className="flex h-svh overflow-hidden bg-zinc-950">
      <Sidebar />
      <ChatArea />
    </div>
  );
}

export default App;
