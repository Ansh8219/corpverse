const indoorSports = [
  'Padel',
  'Volleyball',
  'Indoor cricket',
  'Indoor football',
  'Basketball',
  'Badminton',
  'Pickleball',
  'Table tennis',
]

export default function IndoorSports() {
  return (
    <section className="cvh-indoor cvh-pad" aria-labelledby="indoor-sports-title">
      <h2 className="cvh-title" id="indoor-sports-title">Indoor sports</h2>
      <ul className="cvh-indoor__grid">
        {indoorSports.map(name => <li key={name}>{name}</li>)}
      </ul>
    </section>
  )
}
