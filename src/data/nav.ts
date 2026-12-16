// v2 navigation and service grouping. Every href is an existing WordPress URL.
export type NavItem = { label: string; href: string; blurb?: string };
export type Trade = { key: string; label: string; href: string; intro: string; image: string; items: NavItem[] };

export const trades: Trade[] = [
  {
    key: 'drainage',
    label: 'Drainage',
    href: '/drainage/',
    // Wording from the home page / drainage pages
    intro: 'French drains, downspout collection, grate drains and sump pumps for Austin’s clay soil and flash-flood rain.',
    image: '2012/05/Deep-French-Drain-Systems.jpg',
    items: [
      { label: 'French drains', href: '/drainage/french-drains/' },
      { label: 'Deep French drain systems', href: '/drainage/drainage-deep-french-drain-systems/' },
      { label: 'Downspout collection', href: '/drainage/downspout-collection/' },
      { label: 'Driveway grate drains', href: '/drainage/drainage-driveway-grate-drain/' },
      { label: 'Storm water management', href: '/drainage/storm-water-management/' },
      { label: 'Sump pumps', href: '/drainage/drainage-sump-pumps/' },
      { label: 'Drainage design', href: '/drainage/drainage-design/' },
      { label: 'Drainage installation', href: '/drainage/drainage-installation/' },
      { label: 'Drainage inspection', href: '/drainage/drainage-inspection/' },
      { label: 'Home waterproofing', href: '/drainage/drainage-home-waterproofing/' },
      { label: 'Erosion control', href: '/drainage/drainage-erosion-control/' },
      { label: 'Drainage contractors', href: '/drainage/drainage-contractors/' },
    ],
  },
  {
    key: 'retaining',
    label: 'Retaining walls',
    href: '/other/retaining-walls/',
    intro: 'Limestone, steel, poured concrete and block walls that hold the slope, with drainage designed in.',
    image: '2020/01/Retaining-Wall-Client-4.jpg',
    items: [
      { label: 'Retaining walls', href: '/other/retaining-walls/' },
      { label: 'Stone retaining walls', href: '/other/retaining-walls/stone-retaining-wall/' },
    ],
  },
  {
    key: 'hardscape',
    label: 'Hardscapes',
    href: '/hardscapes/',
    intro: 'Stone patios, rock work, concrete, pavers and masonry repair.',
    image: '2020/02/Hardscape-Patios-3.jpg',
    items: [
      { label: 'Patios', href: '/hardscapes/hardscape-patios/' },
      { label: 'Rock work', href: '/hardscapes/hardscape-rock-work/' },
      { label: 'Concrete and pavers', href: '/hardscapes/hardscape-concrete-and-pavers/' },
      { label: 'Stained concrete', href: '/hardscapes/hardscape-stained-concrete/' },
      { label: 'Masonry repair', href: '/masonry-repair/' },
    ],
  },
  {
    key: 'landscaping',
    label: 'Landscaping',
    href: '/landscaping/',
    intro: 'Design and installation, xeriscaping, dry creeks, lighting, fencing, decks and more.',
    image: '2020/09/Plant-Installation-Mt-Bonnel-Landscaping-1.jpg',
    items: [
      { label: 'Landscape design', href: '/landscaping/landscape-design/' },
      { label: 'Landscape installation', href: '/landscaping/landscape-installation/' },
      { label: 'Xeriscaping', href: '/landscaping/landscape-xeriscaping/' },
      { label: 'Dry creek beds', href: '/landscaping/landscape-dry-creek/' },
      { label: 'Rainwater collection', href: '/landscaping/landscape-rain-water-collection-systems/' },
      { label: 'Landscape lighting', href: '/landscaping/landscape-lighting/' },
      { label: 'Fencing', href: '/landscaping/landscape-fencing/' },
      { label: 'Decks', href: '/landscaping/landscape-decks/' },
      { label: 'Decorative & architectural welding', href: '/landscaping/landscape-decorative-and-architectural-welding/' },
      { label: 'Water features', href: '/landscaping/landscape-water-features/' },
      { label: 'Tree protection', href: '/landscaping/landscape-tree-protection/' },
      { label: 'Erosion control', href: '/landscaping/landscape-erosion-control/' },
      { label: 'Commercial landscaping', href: '/commercial-landscaper/' },
    ],
  },
  {
    key: 'turf',
    label: 'Turf',
    href: '/turf/',
    intro: 'Artificial turf and putting greens with drainage built in.',
    image: '2025/12/Backyard-Turf-Drone-view-1.jpg',
    items: [
      { label: 'Artificial turf', href: '/turf/' },
      { label: 'Synthetic putting greens', href: '/turf/' },
    ],
  },
];

export const tradeFor = (url: string): Trade | undefined =>
  trades.find((t) => t.href === url || t.items.some((i) => i.href === url)) ??
  (url.startsWith('/drainage/') || /sump|erosion-control-l/.test(url)
    ? trades[0]
    : url.startsWith('/landscaping/') || /landscap/.test(url)
      ? trades[3]
      : url.startsWith('/hardscapes/') || /masonry/.test(url)
        ? trades[2]
        : url.startsWith('/other/')
          ? trades[1]
          : undefined);

export const mainNav = [
  ...trades.map((t) => ({ label: t.label, href: t.href, trade: t })),
  { label: 'About', href: '/about-us/' },
  { label: 'Reviews', href: '/testimonials/' },
  { label: 'Blog', href: '/blog/' },
];
