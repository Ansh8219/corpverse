const table = [
  ['Team Falcon', 3, 9],
  ['Smash Bros', 3, 6],
  ['Net Ninjas', 3, 3],
  ['Court Kings', 3, 0],
]

// Sample live scoreboard to illustrate the platform.
export default function Board() {
  return (
    <div className="board" aria-label="Example scoreboard">
      <div className="board__top mono">
        <span>Padel Cup · Group A</span>
        <span className="live">Live</span>
      </div>
      <div className="board__match">
        <div><span>Team Falcon</span><b>6 4 5</b></div>
        <div><span>Smash Bros</span><b>3 6 2</b></div>
      </div>
      <table>
        <thead><tr><th>#</th><th>Team</th><th>P</th><th>Pts</th></tr></thead>
        <tbody>
          {table.map(([t, p, pts], i) => (
            <tr key={t}><td>{i + 1}</td><td>{t}</td><td>{p}</td><td>{pts}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="board__note mono">Sample data</p>
    </div>
  )
}
