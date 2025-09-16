import { useState } from 'react';

export default function Quests() {
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);

  const checkAnswer = () => {
    if(answer.toLowerCase().includes("diamond")) {
      setResult("Correct! 🎉 Your name will be announced in Discord.");
    } else {
      setResult("❌ Wrong Answer!");
    }
  };

  return (
    <div className="p-8 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold">📖 Random Quest</h1>
      <p className="mt-4">Q: Which ore in Minecraft is the rarest naturally spawning?</p>
      <input className="mt-4 p-2 rounded text-black" value={answer} onChange={e => setAnswer(e.target.value)} />
      <button className="ml-2 px-4 py-2 bg-red-700 rounded" onClick={checkAnswer}>Submit</button>
      {result && <p className="mt-4">{result}</p>}
    </div>
  );
}