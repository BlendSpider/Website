export default function Store() {
  const ranks = [
    { name: "God Rank", price: 199, perks: ["Exclusive Tag", "Priority Access"] },
    { name: "Pro Rank", price: 149, perks: ["Pro Tag", "Special Cosmetics"] },
    { name: "Awaken Rank", price: 129, perks: ["Awaken Tag", "Unique Utilities"] },
    { name: "Custom Rank", price: 299, perks: ["Custom Name", "Exclusive Utilities"] },
  ];

  return (
    <div className="p-8 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold">🛒 Discord Ranks</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {ranks.map((rank, i) => (
          <div key={i} className="p-6 bg-red-900/40 rounded shadow">
            <h2 className="text-xl font-semibold">{rank.name}</h2>
            <p className="mt-2">₹{rank.price}</p>
            <ul className="list-disc ml-6 mt-2">
              {rank.perks.map((p, j) => <li key={j}>{p}</li>)}
            </ul>
            <button className="mt-4 px-4 py-2 bg-red-700 hover:bg-red-600 rounded">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}