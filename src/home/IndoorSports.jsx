import { sportsImage } from '../config/sportsImagery'

const indoorSports = [
  ['Padel', 'padel-rally'],
  ['Volleyball', 'volleyball'],
  ['Indoor cricket', 'cricket'],
  ['Indoor football', 'football'],
  ['Basketball', 'basketball'],
  ['Badminton', 'badminton'],
  ['Pickleball', 'pickleball'],
  ['Table tennis', 'table-tennis'],
]

export default function IndoorSports() {
  return (
    <section className="cvh-indoor cvh-pad" aria-labelledby="indoor-sports-title">
      <h2 className="cvh-title" id="indoor-sports-title">Indoor sports</h2>
      <ul className="cvh-indoor__grid">
        {indoorSports.map(([name, id]) => {
          const image = sportsImage[id]
          return (
            <li key={id}>
              <figure>
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{name}</figcaption>
              </figure>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
