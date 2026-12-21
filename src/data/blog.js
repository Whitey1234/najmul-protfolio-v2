// DRAFTS: these stories are written from your project notes. Rewrite them with your real
// details (when it happened, who was involved, how it felt) before you submit.
export const posts = [
  {
    slug: 'two-couriers-one-checkout',
    title: 'Two couriers, one checkout',
    date: '2026-08-10',
    readMinutes: 4,
    excerpt:
      'Bazarica needed Pathao and RedX in the same checkout. The two APIs disagreed on almost everything, and fixing that changed how I design integrations.',
    body: [
      'When I started on delivery for Bazarica, I thought it would take a day. Pathao and RedX both have APIs, both take an address and return a tracking ID. How different could they be?',
      'Very. One wanted the city, zone and area as IDs from its own list. The other wanted free text. Their order statuses had different names, and one of them sent updates I had never seen in the documentation. My first version had if-else blocks for each courier spread across the checkout, the seller dashboard and the order page.',
      'The bug that made me stop was small: a seller marked an order as shipped, and the buyer saw “unknown status”. The status came from the courier I had tested less.',
      'I rewrote it around one adapter. The app only knows Bazarica’s own delivery statuses and address format. Each courier gets a small module that translates to and from that shape. Adding a third courier now means writing one file, not touching three dashboards.',
      'What I took away: when two outside systems disagree, do not let the disagreement leak into your app. Decide your own model first, then translate at the edge.',
    ],
  },
  {
    slug: 'the-chat-that-sent-everything-twice',
    title: 'The chat that sent everything twice',
    date: '2026-05-18',
    readMinutes: 3,
    excerpt:
      'Live chat on SocialBD worked perfectly on my laptop. With real users, every message appeared twice. Here is what was going on.',
    body: [
      'Real-time chat was the feature I was most excited about in SocialBD. Socket.IO made it feel easy: emit a message, listen for it, render it. On my laptop it was perfect.',
      'The day friends started testing, the reports came in: messages showing up twice, sometimes three times. It only happened to some people, and never to me.',
      'It took me an evening to see the pattern. The people with duplicates had moved between pages. Every time the chat component mounted, it added another listener to the same socket and never removed the old one. On my machine I always refreshed the page, so I never had more than one.',
      'The fix was two lines: remove the listener when the component unmounts, and keep one socket for the whole app instead of one per page. I also started giving every message an ID from the client, so the UI can ignore anything it has already shown.',
      'Since then I test real-time features the way users actually move around, clicking between pages and leaving tabs open, not just by refreshing.',
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
