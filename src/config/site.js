import * as legacy from '../data/content'
import { timing, print } from './motion'

// Presentation code consumes this boundary. Existing records remain intact while
// Phase 4 migrates remaining page literals into the same content contract.
export const site = Object.freeze({
  identity: legacy.brand,
  navigation: legacy.nav,
  media: Object.freeze({ hero: legacy.hero, celebrity: legacy.celebrity, gallery: legacy.gallery }),
  services: legacy.companies,
  tournaments: legacy.events,
  social: Object.freeze({ instagramPosts: legacy.instagramPosts }),
  enquiry: legacy.enquiry,
  callsToAction: Object.freeze({ register: '/contact', tournaments: '/tournaments', companies: '/for-companies' }),
  motion: Object.freeze({ timing, print }),
})
