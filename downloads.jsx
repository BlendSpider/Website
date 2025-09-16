export default function Downloads() {
  return (
    <div className="p-8 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold">📦 Downloads</h1>
      <ul className="mt-6 space-y-4">
        <li><a href="/packs/texturepack.zip" className="underline">Texture Pack</a></li>
        <li><a href="/packs/modpack.zip" className="underline">Mod Pack</a></li>
      </ul>
    </div>
  );
}