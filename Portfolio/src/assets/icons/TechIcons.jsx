import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Kanban,
  KeyRound,
  Layers,
  LayoutGrid,
  Network,
  Palette,
  Radio,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';

export function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const ICON_MAP = {
  'React.js': Atom,
  JavaScript: Braces,
  HTML5: FileCode2,
  CSS3: Palette,
  'Tailwind CSS': Layers,
  'Ant Design': LayoutGrid,
  'Redux Toolkit': Boxes,
  'RTK Query': RefreshCw,
  'Node.js': Server,
  'Express.js': Cpu,
  'REST APIs': Globe,
  Middleware: Workflow,
  'JWT Authentication': KeyRound,
  JWT: KeyRound,
  RBAC: ShieldCheck,
  'Socket.IO': Radio,
  MongoDB: Database,
  Mongoose: Network,
  'Aggregation Pipelines': Terminal,
  Git: GitBranch,
  GitHub: GitHubIcon,
  Postman: Send,
  Jira: Kanban,
};

export function TechIcon({ name, className = 'w-4 h-4' }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}
