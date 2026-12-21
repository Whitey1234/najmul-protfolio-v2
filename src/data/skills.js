// Problems for the "Pick a problem" section. Each one points at the project that proves it.
export const problems = [
  {
    id: 'marketplace',
    label: 'A shop with many sellers',
    approach: [
      'Separate admin, seller and buyer roles, with every permission checked on the server.',
      'One cart and checkout across shops, split into an order per seller behind the scenes.',
      'Local couriers (Pathao, RedX) behind one delivery adapter.',
    ],
    project: 'bazarica',
  },
  {
    id: 'realtime',
    label: 'Live chat and notifications',
    approach: [
      'One Socket.IO connection per user, shared across the whole app.',
      'Message IDs from the client, so retries never show a message twice.',
      'Presence sent only to the people who can see it.',
    ],
    project: 'socialbd',
  },
  {
    id: 'documents',
    label: 'Reading data from documents',
    approach: [
      'Find the region that matters first, then run OCR only on it.',
      'Use the document’s own rules, like check digits, to correct OCR mistakes.',
      'Return clean fields the rest of the system can trust.',
    ],
    project: 'passport-extractor',
  },
  {
    id: 'dashboard',
    label: 'Dashboards and charts',
    approach: [
      'Aggregate on the server so the browser draws summaries, not raw rows.',
      'Charts that still read on a phone screen.',
      'Protected routes and roles for anything involving money.',
    ],
    project: 'pay-needs',
  },
];
