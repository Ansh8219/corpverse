const sportsPath = '/media/corpverse/sports'

export const sportsImagery = [
  { id: 'midnight-padel', src: `${sportsPath}/midnight-padel.webp`, width: 1672, height: 941, alt: 'Indoor padel match under blue arena lights' },
  { id: 'padel-cup', src: `${sportsPath}/padel-cup.webp`, width: 1360, height: 907, alt: 'Padel players in action on a sunlit court' },
  { id: 'padel-league', src: `${sportsPath}/padel-league.webp`, width: 1360, height: 907, alt: 'Padel players greeting each other at the net' },
  { id: 'volleyball', src: `${sportsPath}/volleyball.webp`, width: 1360, height: 907, alt: 'Volleyball players jumping at the net' },
  { id: 'welcome-booth', src: `${sportsPath}/welcome-booth.webp`, width: 1360, height: 907, alt: 'Player receiving a welcome kit at a padel booth' },
  { id: 'courtside-strategy', src: `${sportsPath}/courtside-strategy.webp`, width: 1360, height: 907, alt: 'Players and organisers talking courtside' },
  { id: 'padel-volley', src: `${sportsPath}/padel-volley.webp`, width: 1360, height: 765, alt: 'Padel volley beneath arena lights' },
  { id: 'padel-rally', src: `${sportsPath}/padel-rally.webp`, width: 1088, height: 1360, alt: 'Player returning a shot on a glass padel court' },
  { id: 'post-match', src: `${sportsPath}/post-match.webp`, width: 1088, height: 1360, alt: 'Players shaking hands after a padel match' },
  { id: 'cricket', src: `${sportsPath}/cricket.webp`, width: 1122, height: 1402, alt: 'Indoor cricket batter playing a shot' },
  { id: 'football', src: `${sportsPath}/football.webp`, width: 1122, height: 1402, alt: 'Indoor football players challenging for the ball' },
  { id: 'basketball', src: `${sportsPath}/basketball.webp`, width: 1122, height: 1402, alt: 'Basketball player going up for a layup' },
  { id: 'badminton', src: `${sportsPath}/badminton.webp`, width: 1122, height: 1402, alt: 'Badminton player lunging for a net return' },
  { id: 'pickleball', src: `${sportsPath}/pickleball.webp`, width: 1122, height: 1402, alt: 'Indoor pickleball doubles at the net' },
  { id: 'table-tennis', src: `${sportsPath}/table-tennis.webp`, width: 1122, height: 1402, alt: 'Table tennis player making a forehand return' },
]

export const sportsImage = Object.fromEntries(sportsImagery.map(image => [image.id, image]))
