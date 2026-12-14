// All copy and data for the site. Pages read from here.

export const site = {
  name: 'Gokul Nandakumar',
  location: 'Dubai, UAE',
  timezone: 'Asia/Dubai',
  timezoneLabel: 'GST · UTC+4',
  email: 'gokulnandan007@gmail.com',
  availability: 'Open for select projects',
  intro:
    'I design brands, products and websites for people building something worth looking at. One project at a time, from the first sketch to the last deploy.',
  headline: ['Brands, products', 'and websites worth', 'looking at.'],
}

export const flagship = {
  name: 'StockPilot AI',
  url: 'https://stockpilotai.trade',
  kind: 'Store inventory management',
  year: 'Live',
  summary:
    'Inventory software for stores. It replaces the spreadsheet and the cluttered stockroom tool with one calm, readable surface for physical stock: what is on the shelf, what is in the back, what is running low, and what will expire first.',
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
      'Stock tools usually look like spreadsheets with a menu bar. Staff read them standing up, in bad light, between customers. Colour is spent on decoration, so a real warning looks like a highlight.',
    decisions: [
      {
        title: 'Colour is state, never style',
        body: 'One warm paper base, one ink, and three status colours that mean exactly one thing each: healthy, low, expiry. Nothing else in the interface competes for that signal.',
      },
      {
        title: 'A data voice',
        body: 'Numbers, timestamps and labels are set in a mono face with wide tracking. Prose is Inter. You can tell at a glance which part of the screen is measured and which part is explaining.',
      },
      {
        title: 'Readable at arm’s length',
        body: 'Type sizes and hit areas are set for a phone held in one hand in a stockroom, not for a laptop on a desk. Contrast passes AA on both surfaces.',
      },
    ],
    result:
      'The same vocabulary carries from the sign-in screen to the restock queue. One identity, no second system bolted on later.',
  },
  {
    id: 'product',
    index: '02',
    label: 'Product & interface',
    heading: 'Status first, detail second',
    problem:
      'Restock decisions were spread across sheets. Low stock got found late, expiry got found on the shelf, and restock lists were rebuilt by hand before every order.',
    decisions: [
      {
        title: 'Shelf and stockroom are separate facts',
        body: 'Each location gets its own count, because “we have 40” and “40 are on the floor” are different answers to the same question.',
      },
      {
        title: 'Thresholds belong to the item',
        body: 'A slow seller and a fast seller need different low-stock lines. Thresholds are set per item, so the warning list stays short and believable.',
      },
      {
        title: 'AI suggests, the person decides',
        body: 'Restock suggestions arrive with the reason attached: cover days, recent movement, expiry risk. Nothing is applied on its own.',
      },
    ],
    result:
      'One search finds any item. One screen answers “what do I order today”. Expiry risk becomes a queue you can clear, not a surprise.',
  },
  {
    id: 'web',
    index: '03',
    label: 'Web & engineering',
    heading: 'Fast on a phone in an aisle',
    problem:
      'The same person uses the product on a phone in the aisle and on a desktop in the office. A slow lookup or a desktop-only control breaks the habit and the tool gets abandoned.',
    decisions: [
      {
        title: 'One responsive surface',
        body: 'No separate mobile app. The layout collapses to a single column with the same controls, same labels, same state colours, so nothing has to be learned twice.',
      },
      {
        title: 'Server-rendered shell, small islands',
        body: 'The page arrives readable and fills quickly. Only the parts that must react are client components, which keeps the first render honest on a weak connection.',
      },
      {
        title: 'Keyboard and pointer, equally',
        body: 'Every action is reachable by keyboard, focus is visible, and no control hides behind hover. State is carried by text and shape, not colour alone.',
      },
    ],
    result:
      'Stock lookups and updates take the same steps on both screen sizes. The interface stays legible when the connection or the light is poor.',
  },
]

export const principles = [
  {
    index: '01',
    title: 'Decide in tokens',
    body: 'Colour, type, spacing and motion live in named variables before any screen is drawn. A change stays a change, not a hunt through files.',
  },
  {
    index: '02',
    title: 'Design the second week',
    body: 'A screen that looks good on day one and confusing on day nine is not finished. I design for the person who has seen it a hundred times.',
  },
  {
    index: '03',
    title: 'One reading path',
    body: 'Each screen has one thing to read first. If two elements fight for that position, one of them is in the wrong place.',
  },
  {
    index: '04',
    title: 'Ship the small version',
    body: 'A working, narrow release teaches more than a wide prototype. I build the smallest complete loop, then widen it.',
  },
]

export const method = [
  { step: 'Frame', body: 'What the product must answer, who answers it, and what is broken today. Written down in plain words.' },
  { step: 'Draw', body: 'Structure before style: flow, hierarchy, states. Wireframes you can argue with.' },
  { step: 'Build', body: 'Tokens, components, real screens in the browser. The design is the code, not a picture of it.' },
  { step: 'Test', body: 'One real workflow, on a phone, with a real person. Fix what breaks.' },
  { step: 'Hand over', body: 'Documented tokens and components, plus a short note on every decision that future-you will question.' },
]

export const scopes = ['Brand and identity', 'Product and interface', 'Website and build', 'All three'] as const

export const timelines = ['2 to 4 weeks', '6 to 10 weeks', 'Longer or ongoing', 'Not sure yet'] as const

export const navLinks = [
  { href: '#flagship', label: 'Flagship' },
  { href: '#craft', label: 'Craft' },
  { href: '#method', label: 'Method' },
  { href: '#contact', label: 'Contact' },
]
