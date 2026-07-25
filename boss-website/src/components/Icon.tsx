import {
  Zap,
  BrainCircuit,
  Gift,
  Download,
  LogIn,
  Rocket,
  Wallet,
  Snail,
  MessageCircleOff,
  BatteryLow,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Zap,
  BrainCircuit,
  Gift,
  Download,
  LogIn,
  Rocket,
  Wallet,
  Snail,
  MessageCircleOff,
  BatteryLow,
};

export default function Icon({
  name,
  className,
  strokeWidth = 2.5,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name] ?? Zap;
  return <Cmp className={className} strokeWidth={strokeWidth} />;
}
