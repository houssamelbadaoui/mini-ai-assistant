interface SidebarProps {
  onNewChat: () => void;
}

function Sidebar({ onNewChat }: SidebarProps) {
  return (
    <aside className="w-64 h-full bg-zinc-900 text-white p-4">
      <h1 className="text-xl font-semibold mb-6">Mini Assistant</h1>

      <button
        className="w-full rounded-lg bg-zinc-800 p-3 text-left hover:bg-zinc-700"
        onClick={onNewChat}
      >
        + New chat
      </button>
    </aside>
  );
}

export default Sidebar;
