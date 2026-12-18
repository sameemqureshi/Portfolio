import {
  Files,
  Database,
  ScanText,
  Layers,
  Cpu,
  CheckCheck,
  Activity,
  Cloud,
  AudioLines,
  SlidersHorizontal,
  MessagesSquare,
  Binary,
} from 'lucide-react';
import { projects } from '../data';
const icons = {
  cyan: [Files, Database, ScanText],
  violet: [Layers, Cpu, CheckCheck],
  rose: [Cpu, Cloud, Activity],
  amber: [AudioLines, SlidersHorizontal, ScanText],
  blue: [MessagesSquare, Binary, Cpu],
};
export default function Pipeline({ project }: { project: (typeof projects)[number] }) {
  return (
    <ol aria-label="System flow" className={'pipeline ' + project.tint}>
      {project.flow.map((label, index) => {
        const Icon = icons[project.tint as keyof typeof icons][index];
        return (
          <li key={label}>
            <span>
              <Icon strokeWidth={1.45} />
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
