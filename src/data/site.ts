// Business facts. RULE: every value here appears on the current austindrainagespecialist.com
// or in its WordPress database. Anything that needs the owners renders as a visible
// amber "Needs owner input" box (src/components/Placeholder.astro).

export const site = {
  name: 'Austin Drainage + Landscape Development',
  shortName: 'ADLD',
  tagline: 'Premier Landscape Service in Austin, Tx',
  url: 'https://austindrainagespecialist.com',
  phoneDisplay: '(512) 453-4932',
  phoneHref: 'tel:+15124534932',
  email: 'office@atxdrainage.com',
  address: { street: '13400 Nutty Brown Road', city: 'Austin', region: 'TX', postal: '78737' },
  mapsLink: 'https://goo.gl/maps/XFcN3zxd5YH2',
  // Footer + home page: Monday–Friday 8 AM – 5 PM, Saturday/Sunday closed
  hours: [
    ['Monday', '8 AM - 5 PM'],
    ['Tuesday', '8 AM - 5 PM'],
    ['Wednesday', '8 AM - 5 PM'],
    ['Thursday', '8 AM - 5 PM'],
    ['Friday', '8 AM - 5 PM'],
    ['Saturday', 'closed'],
    ['Sunday', 'closed'],
  ],
  founded: 1984, // "founded in 1984" (home, About Us); "since 1984" on the 2026 drainage pages
  social: {
    facebook: 'https://www.facebook.com/AustinDrainageLandscape/',
    twitter: 'https://twitter.com/Austin_Drainage',
  },
  googleReviewLink: 'https://g.page/austin-drainage-landscape/review',
  bbbLink:
    'https://www.bbb.org/central-texas/business-reviews/drainage-contractors/austin-drainage-and-landscape-development-in-austin-tx-90005432/#bbbonlineclick',
  // From Divi → Theme Options → Integration (head/body code)
  gtmId: 'GTM-PT8GMX8',
  googleSiteVerification: 'qQi7Kzh_e2AbaZstxqKIe1ZQpMgiMg4lHMDKImN5Hi0',
  // No Meta pixel on the current site. Set PUBLIC_META_PIXEL_ID to turn it on.
  metaPixelId: (import.meta.env.PUBLIC_META_PIXEL_ID as string | undefined) ?? '',
};

// Ownership options, word for word from the Formidable "Contact - Free Estimate - Home" form (#10)
export const ownership = [
  'I own this property',
  'I rent this property',
  'I am the buyer in a real estate transaction',
  'I am the seller in a real estate transaction',
  'I am a real estate agent representing a buyer',
];
