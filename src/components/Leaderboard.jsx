
function Leaderboard({ scores }) {
  if (scores.length === 0) return null

  const sortedScores = [...scores].sort(
    (a, b) => b.points - a.points
  )

  return (
    <div className="mt-6 rounded-xl bg-white p-6 text-left shadow">
      <h3 className="mb-3 text-lg font-bold">
        🏆 Leaderboard
      </h3>

      <ol className="divide-y divide-stone-200">
        {sortedScores.map((s, i) => (
          <li
            key={s.id}
            className="flex items-center gap-3 py-2"
          >
            <span className="w-6 font-bold text-stone-400">
              {i + 1}
            </span>

           <span className="flex-1">{s.name}</span>

            <span className="text-xs capitalize text-stone-400">
            {s.difficulty}
            </span>

            <b>{s.points}</b>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Leaderboard
