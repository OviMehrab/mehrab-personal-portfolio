import { Store, PenTool, Megaphone, Workflow, MousePointer2 } from 'lucide-react';
export const icons = { store: Store, creative: PenTool, marketing: Megaphone, strategy: Workflow, conversion: MousePointer2 };
export function ContentIcon({ name, size = 25 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? Store;
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
