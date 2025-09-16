import useSWR from 'swr';

const fetcher = url => fetch(url).then(r=>r.json());

export default function Leaderboard() {
  const { data, error } = useSWR('/api/leaderboard', fetcher);
  if(error) return <div>Failed to load</div>;
  if(!data) return <div>Loading...</div>;

  return (
    <div className="p-8 text-white bg-black min-h-screen">
      <h1 className="text-3xl font-bold">📊 Leaderboard</h1>
      <table className="mt-6 w-full text-left border border-white/20">
        <thead>
          <tr><th className="p-2">Name</th><th>Tier</th><th>Region</th></tr>
        </thead>
        <tbody>
          {data.map((u,i)=>(
            <tr key={i} className="border-t border-white/20">
              <td className="p-2">{u.username}</td>
              <td>{u.tier}</td>
              <td>{u.region}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}