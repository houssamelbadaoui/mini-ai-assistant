function ChatArea() {
  return (
    <main className="flex min-w-0 flex-1 flex-col bg-zinc-950 text-white">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-800 px-6">
        <div>
          <h2 className="font-semibold">Mini AI Assistant</h2>
          <p className="text-xs text-zinc-400">Your personal AI assistant</p>
        </div>

        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          Local AI
        </span>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6">
        <h1 className="text-center text-2xl font-semibold">
          How can I Help you today?
        </h1>
        <p className="mt-3 max-w-md text-center text-sm text-zinc-400">
          Ask me anything. I'm here to help you learn, explore ideas, and get
          things done.
        </p>
      </section>

      <footer className="shrink-0 px-6 pb-6">
        <div className="mx-auto flex  max-w-3xl items-end gap-3 rounded-2xl border border-zinc-700 bg-zinc-900 p-3">
          <textarea
            rows={1}
            placeholder="Message Mini AI Assistant..."
            className="max-h-32 min-h-10 flex-1 resize-none bg-transparent p-2 text-sm text-white outline-none placeholder:text-zinc-500"
          />

          <button className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-medium hover:bg-violet-500">
            Send
          </button>
        </div>
      </footer>
    </main>
  );
}

export default ChatArea;
