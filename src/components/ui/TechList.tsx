import type { ComponentType } from 'react';
import { ArrowLeftRight, Braces, Code2, Mic, Monitor, ScanText, SlidersHorizontal, Workflow } from 'lucide-react';
import {
  AngularIcon,
  DockerIcon,
  ElectronIcon,
  FastAPIIcon,
  JavaIcon,
  LangChainIcon,
  NextJsIcon,
  NodeJsIcon,
  OllamaIcon,
  PostgresIcon,
  PythonIcon,
  QwenIcon,
  ReactIcon,
  SpringBootIcon,
  SQLiteIcon,
  TypeScriptIcon,
} from '@/components/icons/TechIcons';

type Icon = ComponentType<{ className?: string }>;

/** Logo for each technology name in the project data. Techniques without a logo get a plain symbol. */
const icons: Record<string, Icon> = {
  Angular: AngularIcon,
  AngularJS: AngularIcon,
  'Desktop GUI': Monitor,
  Docker: DockerIcon,
  Electron: ElectronIcon,
  'Event-Driven Architecture': Workflow,
  FastAPI: FastAPIIcon,
  Java: JavaIcon,
  'Java Swing': JavaIcon,
  LangChain4j: LangChainIcon,
  'LLM Tuning': SlidersHorizontal,
  'Next.js': NextJsIcon,
  'Node.js': NodeJsIcon,
  OCR: ScanText,
  Ollama: OllamaIcon,
  PostgreSQL: PostgresIcon,
  'PostgreSQL / MySQL': PostgresIcon,
  Python: PythonIcon,
  'Qwen 2.5': QwenIcon,
  React: ReactIcon,
  'React.js': ReactIcon,
  'REST APIs': Braces,
  'Spring Boot': SpringBootIcon,
  SQLite: SQLiteIcon,
  TypeScript: TypeScriptIcon,
  'Voice Assistant': Mic,
  WebSocket: ArrowLeftRight,
  WebSockets: ArrowLeftRight,
};

/** The technologies of a project, each as a small label with its logo. */
export default function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tech.map((name) => {
        const Logo = icons[name] ?? Code2;
        return (
          <li
            key={name}
            className="inline-flex min-h-[2.25rem] items-center gap-2 rounded-full border border-surface-border bg-canvas px-3 text-sm font-semibold"
          >
            <span aria-hidden="true">
              <Logo className="h-4 w-4" />
            </span>
            {name}
          </li>
        );
      })}
    </ul>
  );
}
