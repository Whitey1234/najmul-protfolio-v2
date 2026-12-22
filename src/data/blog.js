import socialbd from '../assets/img/socialbd.png';
import passport from '../assets/img/passport.png';
import journey from '../assets/img/web-development-journey.png';

export const posts = [
  {
    slug: 'curious-16-year-old-full-stack-developer',
    title: 'From a Curious 16-Year-Old to a Full Stack Developer',
    category: 'My Journey / Personal Story',
    image: journey,
    imageAlt: 'A student exploring web development on a laptop',
    date: '2026-12-22',
    readMinutes: 3,
    excerpt: 'A few questions about how websites worked led me from HTML, CSS and JavaScript to building applications across the stack.',
    body: [
      'I did not start coding with a career plan. Around 16, I became interested in programming after seeing a Facebook feature called Discord. It let people use free sites for different purposes, including chat, forums and communities. I remember being curious about these spaces: how were they made, and how could people create their own? I wanted to explore that world and, one day, make something with features like the ones I was seeing.',
      'That curiosity brought me to web development. I started learning HTML, CSS and JavaScript, and soon found that knowing what a tag or a line of code meant did not automatically mean I could build what I imagined. I would get stuck on errors, try to understand why something behaved differently, and spend longer than expected on small problems. Those moments could be frustrating, but they also gave me a reason to keep exploring. Each time I worked through a problem, the browser felt a little less mysterious.',
      'The more I learned, the more I wanted to understand the parts people do not see on the screen. I became interested in backend development, APIs, databases, authentication and the application logic that connects a user’s action to a result. During my Computer Science and Engineering studies, I kept learning and building projects. Bazarica and SocialBD gave me practical experience with applications that bring many pieces together. SocialBD also feels like a meaningful point in the journey: it is a website I built in the same broad space of social interaction and community that had first caught my attention. The idea that began with looking at those free sites had gradually turned into an opportunity to explore and create something of my own.',
      'The path was gradual. University gave me time to study concepts and then try to apply them, and projects showed me that those are different kinds of learning. A feature that sounds clear in your head still has to work when you put the pieces together. When I met unexpected behaviour, I had to slow down, examine the problem and learn what I did not yet understand. I did not become comfortable with development all at once; it came through many attempts to make an idea work.',
      'I completed my BSc in Computer Science and Engineering in 2026 and continue to focus on Full Stack Development. Today I enjoy working on both sides of an application and exploring technologies that can help me build better. I still have plenty to learn, but I am more comfortable taking an idea, dividing it into smaller questions and working through them patiently. Looking back, the important part is not that I had a perfect plan at 16. I only had curiosity about what people could make on the web, and the willingness to keep following that curiosity.',
      'My takeaway is that a small interest can grow into a direction over time. You do not have to know exactly where you are going before you start; sometimes the next question is enough to keep you moving. That is still how I approach learning today: stay curious, try to understand what is happening, and keep building one step at a time.',
    ],
  },
  {
    slug: 'duplicate-message-bug-socialbd',
    title: 'The Duplicate Message Bug That Taught Me to Look Deeper',
    category: 'Development Challenges / Problem Solving',
    project: 'SocialBD',
    image: socialbd,
    imageAlt: 'SocialBD project interface',
    date: '2026-12-21',
    readMinutes: 3,
    excerpt: 'While working on SocialBD messaging with Socket.IO, I encountered duplicate messages and had to investigate how events were being handled.',
    body: [
      'SocialBD is a social-earning ecosystem project with a real-time messaging feature built using Socket.IO. The chat interface and live notification interface both depend on events moving between the user interface and the application. While working on the messaging functionality, I ran into a bug that was immediately visible: the same message could appear more than once. A conversation is supposed to feel clear and current, so seeing duplicates made the interface confusing and raised questions about how reliably the real-time flow was being handled.',
      'My first job was to investigate instead of guessing from the screen alone. I looked at the communication around the chat, the events being handled, and how the interface responded when activity arrived. In a real-time feature, the visible message is only the final part of a longer path. A user performs an action, the application handles it, and the interface receives information to display. Notifications and other updates have their own place in that experience too. Thinking through the path helped me ask more useful questions than simply, “Why is this duplicated?”',
      'As I examined the event handling, I found the root cause: a duplicate event listener. That meant the same incoming event could be handled more than once, which matched what I was seeing in the chat. I addressed the listener handling so an event would not be processed repeatedly. The useful part of the debugging process was connecting the symptom in the interface to the behaviour of the event listener, rather than treating the duplicate message as a display-only problem.',
      'This bug made me more careful when building real-time communication. Socket.IO makes it possible to keep a chat and notification interface responsive, but the developer still has to think about when listeners are registered, how events are received, and what the user sees as a result. A feature can look fine during a quick check and still behave differently as the application’s interactions grow. That is why following the event flow matters: it gives a clearer picture of where unexpected behaviour can enter the experience.',
      'I also learned to separate the parts of a system while debugging. The interface shows the symptom, but investigation has to consider the communication and event handling behind it. That mindset applies beyond chat. Whenever a live update appears in the wrong way, I now think about the whole trip from action to event to interface instead of focusing only on the last screen.',
      'My takeaway is that real-time features need deliberate event management and reliable message handling. When something appears twice, trace how the event reaches the interface and check whether it is being listened to more than once. Understanding that connection helped me look deeper and build a more thoughtful approach to live application behaviour.',
    ],
  },
  {
    slug: 'personal-problem-passport-data-extractor',
    title: 'From a Personal Problem to a Passport Data Extractor',
    category: 'Personal Projects / Innovation',
    project: 'Passport Data Extractor',
    image: passport,
    imageAlt: 'Passport Data Extractor project interface',
    date: '2026-12-20',
    readMinutes: 3,
    excerpt: 'I needed to extract information from my passport, could not find a suitable tool, and decided to explore building one myself.',
    body: [
      'The idea for Passport Data Extractor began with a problem of my own. I needed to extract information from my passport, so I searched for websites that could take a passport image or OCR output and give me the details I needed. I hoped to find something that would make the task straightforward: provide the input, get the necessary information, and move on. I could not find a tool that gave me what I was looking for accurately and conveniently enough, so I started thinking about whether I could explore making one myself.',
      'That decision did not come from having a complete product plan. It came from recognising a task I wanted to do and wondering if software could help. I began exploring the idea and quickly found that the work involved more than placing an upload box on a page. An image or OCR output has to become information that is useful to someone. That gap between input and a result worth relying on became the central challenge I had to think through.',
      'While developing the project, I ran into difficulties around extracting and processing passport information. I had to experiment, observe where the process did not give me what I needed, and keep learning as I considered how to make the experience more convenient. Some parts of the problem were not obvious before I began. Working through them reminded me that a practical project often reveals its real questions only after you start building and trying things.',
      'I do not want to claim a particular OCR accuracy or list technical details that I cannot confirm. What I can share honestly is the motivation and the learning process. Because the need was personal, I had a clear reason to care about whether the tool would be useful. At the same time, I had to approach the problem with patience instead of assuming that my first idea would be enough. Each challenge gave me another thing to understand about the task and the experience I wanted to create.',
      'This project also changed how I look for ideas. It is easy to think a useful software project has to begin with something ambitious or completely new. For me, this one began with a small inconvenience and a search that did not lead to a suitable answer. That was enough to make me curious about building an alternative. The project gave me a way to turn a personal problem into a practical development exercise and learn by working through the uncertainty.',
      'My takeaway is that real-life problems can be a good starting point for software. You do not need to know the whole solution before you begin. Start with a task you understand, explore what makes it difficult, and let the questions you discover guide what you learn and build next.',
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
