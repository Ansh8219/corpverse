const instagramPath = '/media/corpverse_insta'

export const instagramPhotos = [
  { id: 'team', src: `${instagramPath}/624108121_17861867451589312_2421238042506402126_n.jpg`, width: 1440, height: 960, alt: 'Team posing in Corpverse jerseys' },
  { id: 'badminton-courts', src: `${instagramPath}/624088801_17862027726589312_1899832570185465480_n.jpg`, width: 1440, height: 960, alt: 'Badminton games across the indoor courts' },
  { id: 'badminton', src: `${instagramPath}/626137106_17862027717589312_4681715626762242662_n.jpg`, width: 1440, height: 960, alt: 'Badminton players moving to return a shot' },
  { id: 'registration', src: `${instagramPath}/625882207_17862027750589312_5037998498160008790_n.jpg`, width: 1440, height: 960, alt: 'A player checking in at the Corpverse desk' },
  { id: 'courtside', src: `${instagramPath}/625123433_17861867538589312_8578998815869267561_n.jpg`, width: 1440, height: 960, alt: 'Players in team jerseys talking beside the court' },
  { id: 'group-photo', src: `${instagramPath}/624852628_17862027621589312_3457018578030515727_n.jpg`, width: 1440, height: 960, alt: 'Players posing together beside the court' },
  { id: 'white-team', src: `${instagramPath}/623409876_17861671575589312_3144271073044311586_n.jpg`, width: 1440, height: 960, alt: 'Team in white jerseys at the Corpverse backdrop' },
  { id: 'interview', src: `${instagramPath}/624178955_17861671536589312_1760277906800997371_n.jpg`, width: 1440, height: 960, alt: 'Courtside interview at a Corpverse event' },
  { id: 'fans', src: `${instagramPath}/625550022_17861867526589312_5141079439039909211_n.jpg`, width: 1440, height: 960, alt: 'Guests taking a selfie at the Corpverse backdrop' },
  { id: 'blue-team', src: `${instagramPath}/625265170_17861867460589312_6502987251081881640_n.jpg`, width: 1440, height: 960, alt: 'Guests in blue jerseys posing for a group photo' },
  { id: 'green-jersey', src: `${instagramPath}/625101178_17861867505589312_4803950931699198813_n.jpg`, width: 1440, height: 1919, alt: 'Two guests posing at the Corpverse backdrop' },
  { id: 'event-court', src: `${instagramPath}/625310043_17862027765589312_4519055905103588164_n.jpg`, width: 1440, height: 960, alt: 'Corpverse event backdrop across a blue indoor court' },
  { id: 'padel-june', src: `${instagramPath}/705988743_17882146809589312_8574066236665814013_n.jpg`, width: 1350, height: 1688, alt: 'Corpverse Padel Tournament poster for 14 June 2026' },
]

export const instagramPhoto = Object.fromEntries(instagramPhotos.map(photo => [photo.id, photo]))

export const instagramReels = [
  { title: 'Indoor sports highlights', src: `${instagramPath}/AQPD7qRJG_I07f7bSKlVN3iQ5f3QeQQGYBRXdfmUTzPHPk8FYwbKtQYJKrDjukp1awvG8PfwR3BLVd3mBCe5kTmgXiaVkTJ0vumLJ9c.mp4`, poster: `${instagramPath}/AQPD7q-poster.webp` },
  { title: 'Corpverse match-day highlights', src: `${instagramPath}/AQN8LHukIS5VqdSjPViMy8tgSn_Xw3ElMFXRrofc0XFAMQn_MAIADEsyp3rt4dh8i7RXAr0vnb_j6hCxGGQS-BZsFEl7kXnwgRK9dOM.mp4`, poster: `${instagramPath}/AQN8LH-poster.webp` },
  { title: 'Courtside interview', src: `${instagramPath}/AQO0thF_K1N4n0l6VGbbos_X_AT7bfcd1JXkx6n3CrSRhF6kig6aY4hXo8XrIlvrxTUk6eR2GnSRXIPLW_SDS61C.mp4`, poster: `${instagramPath}/AQO0th-poster.webp` },
  { title: 'Behind the scenes at a Corpverse event', src: `${instagramPath}/AQMXYrcTcaVB8CuDrc50XQOk52hoc-6BsR814VcnKl5ESu8jyk331HLP8bEMAtQWptociwwHBzE08y_zBvijEghTCEYMSIGf74QplRI.mp4`, poster: `${instagramPath}/AQMXYr-poster.webp` },
  { title: 'Corpverse event announcement', src: `${instagramPath}/AQP43vr4Ggzt8n-_LzZ75Fbs262O2h8RwTmK3ucn13Hpr9dhBKfN_2R6V8UwgTA9bDi9Fpujbe5kDaOyglzG6KbVVrWpthCgLCoxKJ8l7w.mp4`, poster: `${instagramPath}/AQP43v-poster.webp` },
]
