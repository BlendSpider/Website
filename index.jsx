export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-red-900 to-black text-white p-8">
      <h1 className="text-5xl font-extrabold text-center">🔥 Rizo's Town 🔥</h1>
      <p className="mt-4 text-center text-lg">Welcome to the hub for Mods, Texture Packs, Quests, and MC Tiers</p>
      <div className="mt-10 grid grid-cols-2 gap-4 max-w-3xl mx-auto text-center">
        <a href="/videos" className="bg-white/10 p-4 rounded hover:bg-red-800">🎥 Videos</a>
        <a href="/downloads" className="bg-white/10 p-4 rounded hover:bg-red-800">📦 Downloads</a>
        <a href="/store" className="bg-white/10 p-4 rounded hover:bg-red-800">🛒 Store</a>
        <a href="/quests" className="bg-white/10 p-4 rounded hover:bg-red-800">📖 Quests</a>
        <a href="/tiertest" className="bg-white/10 p-4 rounded hover:bg-red-800">⚔️ Tier Test</a>
        <a href="/leaderboard" className="bg-white/10 p-4 rounded hover:bg-red-800">📊 Leaderboard</a>
      </div>
    </div>
  );
}