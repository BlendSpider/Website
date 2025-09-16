import { useState } from 'react';

const questions = [
  { q: "Name one Minecraft clutch move?", a: "mlg water" },
  { q: "Best Y coordinate for diamonds (1.18+)?", a: "-59" }
];

export default function TierTest() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [input, setInput] = useState('');
  const [done, setDone] = useState(false);

  const submit = () => {
    if(input.toLowerCase().includes(questions[step].a)) setScore(score + 1);
    if(step+1 < questions.length) setStep(step+1); else setDone(true);
    setInput('');
  };

  return (
    <div className="p-8 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold">⚔️ Tier Test</h1>
      {!done ? (
        <div className="mt-6">
          <p>{questions[step].q}</p>
          <input className="mt-2 p-2 text-black rounded" value={input} onChange={e=>setInput(e.target.value)} />
          <button className="ml-2 px-4 py-2 bg-red-700 rounded" onClick={submit}>Answer</button>
        </div>
      ) : (
        <p className="mt-6">Finished! You scored {score}/{questions.length}. Tier: {score === questions.length ? "1" : "5"}</p>
      )}
    </div>
  );
}