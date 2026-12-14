// All copy and data for the site. Pages read from here.

export const site = {
  name: 'Gokul Nandakumar',
  location: 'Dubai, UAE',
  timezone: 'Asia/Dubai',
  timezoneLabel: 'GST · UTC+4',
  email: 'gokulnandan007@gmail.com',
  availability: 'Open for select projects',
  discipline: ['Brand systems', 'Product UX / UI', 'Responsive web builds'],
  headline: ['Design for work', 'that happens', 'standing up.'],
  intro:
    'I build brands, interfaces and the websites that carry them. Most of what I know about software came from counting stock by hand: what is on the shelf, what sits in the back, and what expires first.',
  practiceLead:
    'One person, from the first sketch to the last deploy. No agency layer, no handover cliff.',
}

export const flagship = {
  name: 'StockPilot AI',
  url: 'https://stockpilotai.trade',
  kind: 'Store inventory management',
  year: 'Live',
  lead: 'Where that thinking goes to work.',
  summary:
    'Inventory software for stores with perishable stock. It replaces the spreadsheet and the cluttered stockroom tool with one readable surface: what is on the shelf, what is in the back, what runs low, and what expires first.',
}

export interface Lens {
  id: string
  index: string
  label: string
  heading: string
  problem: string
  decisions: { title: string; body: string }[]
  result: string
}

export const lenses: Lens[] = [
  {
    id: 'brand',
    index: '01',
    label: 'Brand & identity',
    heading: 'A cockpit, not a spreadsheet',
    problem:
      'Stock tools read like spreadsheets with a menu bar. Staff use them standing up, in bad light, between customers, so a real warning looks like decoration.',
    decisions: [
      {
        title: 'Colour is state, not style',
        body: 'One paper base, one ink, three status colours. Each one means exactly one thing.',
      },
      {
        title: 'A data voice',
        body: 'Counts and labels are mono. Prose is Inter. You can tell at a glance which part measures.',
      },
      {
        title: 'Readable at arm’s length',
        body: 'Type and hit areas are sized for one hand in a stockroom. Contrast passes AA on both surfaces.',
      },
    ],
    result: 'One vocabulary from the sign-in screen to the restock queue.',
  },
  {
    id: 'product',
    index: '02',
    label: 'Product & interface',
    heading: 'Status first, detail second',
    problem:
      'Restock decisions lived in sheets. Low stock turned up late, expiry turned up on the shelf, and every order list was rebuilt by hand.',
    decisions: [
      {
        title: 'Shelf and stockroom are separate facts',
        body: '“We have 40” and “40 are on the floor” are different answers to the same question.',
      },
      {
        title: 'Thresholds belong to the item',
        body: 'A slow seller and a fast seller need different reorder lines, so the warning list stays short.',
      },
      {
        title: 'AI suggests, a person decides',
        body: 'Every suggestion carries its reason: cover days, recent movement, expiry risk. Nothing applies itself.',
      },
    ],
    result: 'One search finds an item. One screen answers what to order today.',
  },
  {
    id: 'web',
    index: '03',
    label: 'Web & engineering',
    heading: 'Fast on a phone in an aisle',
    problem:
      'The same person uses the tool on a phone in the aisle and on a desktop in the office. A slow lookup breaks the habit, and the tool gets abandoned.',
    decisions: [
      {
        title: 'One responsive surface',
        body: 'No second app. Same controls, labels and state colours at every size.',
      },
      {
        title: 'Server-rendered shell, small islands',
        body: 'The page arrives readable. Only the parts that must react ship as client code.',
      },
      {
        title: 'Keyboard and pointer, equally',
        body: 'Every action is reachable by key, focus is visible, and state never rides on colour alone.',
      },
    ],
    result: 'Lookups and counts take the same steps on both screens, in poor light and weak signal.',
  },
]

export const principles = [
  {
    index: '01',
    title: 'Decide in tokens',
    body: 'Colour, type, spacing and motion are named before a screen is drawn. A change stays a change.',
  },
  {
    index: '02',
    title: 'Design the second week',
    body: 'A screen that reads well on day one and badly on day nine is not finished. I design for the hundredth use.',
  },
  {
    index: '03',
    title: 'One reading path',
    body: 'Each screen has one thing to read first. When two elements fight for it, one is in the wrong place.',
  },
  {
    index: '04',
    title: 'Ship the small version',
    body: 'A narrow release that works teaches more than a wide prototype. Build the loop, then widen it.',
  },
]

export const method = [
  { step: 'Frame', body: 'What the product must answer, who answers it, what is broken today.' },
  { step: 'Draw', body: 'Flow, hierarchy and states before style. Wireframes you can argue with.' },
  { step: 'Build', body: 'Tokens, components, real screens in the browser. The design is the code.' },
  { step: 'Test', body: 'One real workflow, on a phone, with a real person. Fix what breaks.' },
  { step: 'Hand over', body: 'Documented tokens and components, plus a note on every decision.' },
]

export const scopes = ['Brand and identity', 'Product and interface', 'Website and build', 'All three'] as const

export const timelines = ['2 to 4 weeks', '6 to 10 weeks', 'Longer or ongoing', 'Not sure yet'] as const

// The closing ledger: how to work with Gokul, in one scan.
export const ledger = [
  {
    label: 'Discipline',
    items: ['Brand systems', 'Product UX / UI', 'Responsive web builds'],
  },
  {
    label: 'Stack',
    items: ['Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Design tokens'],
  },
  {
    label: 'Engagement',
    items: ['One project at a time', '2 to 10 weeks', 'Direct, no agency layer'],
  },
  {
    label: 'Base',
    items: ['Dubai · GST, UTC+4', 'Working remote, worldwide'],
  },
]

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#console', label: 'Console' },
  { href: '#practice', label: 'Practice' },
  { href: '#contact', label: 'Contact' },
]
