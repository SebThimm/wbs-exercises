export /* -----------------------------------------
 * appState: single source of truth
 * ---------------------------------------*/
const appState = {
  siteTitle: 'GlamPop Bubblegum',
  tagline: 'Bubble flavour that never fades.',
  heroCopy:
    "Meet the world's first AI-enhanced bubblegum — flavour precision tuned in real-time, just for you.",
  ctaText: 'Chew the future',
  coverImage: {
    url: 'https://images.pexels.com/photos/13017023/pexels-photo-13017023.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    creditUrl: 'https://www.pexels.com/@cristianossilva/',
    creditText: 'Photo by Cristian Ossilva on Pexels',
  },
  features: [
    {
      id: 1,
      title: 'AI-adjusted flavour beads',
      copy: 'Tiny sensors respond to your chewing style and release flavour exactly when you need it.',
    },
    {
      id: 2,
      title: 'Personalized taste profiles',
      copy: "Machine learning adapts the gum's flavour to your preferences over time.",
    },
    {
      id: 3,
      title: 'Zero fade, zero waste',
      copy: 'The flavour never dulls — and neither does the fun. One piece, infinite joy.',
    },
  ],
  footerCopy: '© 2025 GlamPop Inc. All rights reserved.',
};
