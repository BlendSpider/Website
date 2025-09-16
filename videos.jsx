export default function Videos() {
  return (
    <div className="p-8 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold">🎥 Rizo's Town Videos</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/dQw4w9WgXcQ" allowFullScreen></iframe>
        <iframe className="w-full aspect-video" src="https://www.youtube.com/embed/9bZkp7q19f0" allowFullScreen></iframe>
      </div>
    </div>
  );
}