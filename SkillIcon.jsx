import {
  Activity,
  Bug,
  Code2,
  Database,
  Globe,
  Lock,
  Network,
  Radar,
  Send,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";

const ICONS = {
  activity: Activity,
  bug: Bug,
  code: Code2,
  database: Database,
  globe: Globe,
  lock: Lock,
  network: Network,
  radar: Radar,
  send: Send,
  server: Server,
  shield: Shield,
  shieldCheck: ShieldCheck,
  terminal: Terminal,
  zap: Zap,
};

export default function SkillIcon({ name, className = "" }) {
  const Icon = ICONS[name] || ShieldCheck;
  return <Icon className={className} size={18} />;
}