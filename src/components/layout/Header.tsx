export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-pink-100">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-center gap-2">
        <span className="text-2xl">🐯</span>
        <h1 className="text-lg font-bold bg-gradient-to-r from-pink-400 to-lavender-400 bg-clip-text text-transparent">
          あみちbot
        </h1>
      </div>
    </header>
  );
}
