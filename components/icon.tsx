import { Code2, Server, Database, Workflow, Wrench } from "lucide-react";
const icons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  automation: Workflow,
  tools: Wrench,
};
export function SkillIcon({
  name,
  size = 20,
}: {
  name: keyof typeof icons;
  size?: number;
}) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
