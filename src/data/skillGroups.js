// Skills shown in the Skills section, grouped. `icon` comes from react-icons (Simple Icons set).
// `match` lists the stack names in projects.js that count as this skill (for the "used in" badge).
import {
  SiNextdotjs, SiReact, SiJavascript, SiTypescript, SiRedux, SiTailwindcss, SiShadcnui, SiHtml5,
  SiNodedotjs, SiExpress, SiPython, SiFastapi, SiPhp, SiDotnet, SiSocketdotio,
  SiMongodb, SiPostgresql, SiMysql, SiSupabase, SiFirebase,
  SiFlutter, SiElectron,
  SiDocker, SiGit, SiLinux, SiFigma, SiVite, SiJsonwebtokens, SiCloudinary, SiD3,
  SiClaude, SiGithubcopilot, SiCursor, SiOpencode, SiGooglegemini,
} from 'react-icons/si';
import { RiOpenaiFill } from 'react-icons/ri';

export const skillGroups = [
  {
    name: 'Frontend',
    skills: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
      { name: 'React', icon: SiReact, color: '#61dafb', match: ['React', 'Next.js'] },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', match: '*' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'Redux Toolkit', icon: SiRedux, color: '#9a7bd8' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'shadcn/ui', icon: SiShadcnui, color: '#ffffff' },
      { name: 'HTML & CSS', icon: SiHtml5, color: '#f06529', match: '*' },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
      { name: 'Express', icon: SiExpress, color: '#ffffff' },
      { name: 'Python', icon: SiPython, color: '#ffd43b' },
      { name: 'FastAPI', icon: SiFastapi, color: '#05998b' },
      { name: 'PHP', icon: SiPhp, color: '#8993be' },
      { name: '.NET', icon: SiDotnet, color: '#a27cf0' },
      { name: 'Socket.IO', icon: SiSocketdotio, color: '#ffffff' },
      { name: 'JWT auth', icon: SiJsonwebtokens, color: '#fb015b', match: ['JWT'] },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#6b9bd2' },
      { name: 'SQL', icon: SiMysql, color: '#5d9fc9' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ecf8e' },
      { name: 'Firebase', icon: SiFirebase, color: '#ffca28' },
    ],
  },
  {
    name: 'Mobile and desktop',
    skills: [
      { name: 'Flutter', icon: SiFlutter, color: '#54c5f8' },
      { name: 'Electron.js', icon: SiElectron, color: '#9feaf9' },
    ],
  },
  {
    name: 'DevOps and tools',
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ed' },
      { name: 'Git & GitHub', icon: SiGit, color: '#f05032', match: '*' },
      { name: 'Linux & VPS', icon: SiLinux, color: '#fcc624' },
      { name: 'Cloudinary', icon: SiCloudinary, color: '#6c8cff' },
      { name: 'D3.js', icon: SiD3, color: '#f9a03c' },
      { name: 'Vite', icon: SiVite, color: '#a78bfa' },
      { name: 'Figma', icon: SiFigma, color: '#f24e1e' },
    ],
  },
  {
    name: 'AI-assisted development',
    note: 'I use AI tools to plan features, review and debug code, write tests and read unfamiliar docs faster. I check and own every line that ships.',
    skills: [
      { name: 'Claude', icon: SiClaude, color: '#d97757' },
      { name: 'ChatGPT', icon: RiOpenaiFill, color: '#ffffff' },
      { name: 'GitHub Copilot', icon: SiGithubcopilot, color: '#ffffff' },
      { name: 'Cursor', icon: SiCursor, color: '#ffffff' },
      { name: 'OpenCode', icon: SiOpencode, color: '#ffffff' },
      { name: 'Gemini', icon: SiGooglegemini, color: '#8e75ff' },
    ],
  },
];

// Icons that circle the photo in the hero.
export const orbitSkills = ['Next.js', 'React', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker', 'Flutter', 'Electron.js', 'Supabase']
  .map((n) => skillGroups.flatMap((g) => g.skills).find((s) => s.name === n));
