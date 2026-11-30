import {
  AlertTriangle, Ban, BatteryCharging, BookOpen, Briefcase, Building2, CalendarDays, Camera, CheckCircle2, Clock3, Compass,
  Eye, FileText, Flag, Gift, GraduationCap, Hand, Headphones, Heart, Lightbulb, List, Lock, MessageCircle, Mic, Monitor, Phone,
  Scale, ShieldCheck, Sparkles, Star, Target, User, Users, Video, Wallet, Wifi, type LucideIcon,
} from "lucide-react";
import type { TrainingIcon as IconName } from "@/content/training";

const ICONS: Record<IconName, LucideIcon> = {
  users: Users, graduation: GraduationCap, building: Building2, shield: ShieldCheck, clock: Clock3, star: Star, briefcase: Briefcase,
  calendar: CalendarDays, check: CheckCircle2, message: MessageCircle, video: Video, wallet: Wallet, user: User, sparkles: Sparkles,
  alert: AlertTriangle, gift: Gift, lock: Lock, phone: Phone, scale: Scale, book: BookOpen, target: Target, lightbulb: Lightbulb,
  heart: Heart, monitor: Monitor, wifi: Wifi, camera: Camera, mic: Mic, headphones: Headphones, battery: BatteryCharging, eye: Eye,
  hand: Hand, ban: Ban, file: FileText, flag: Flag, compass: Compass, list: List,
};

export function TrainingIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

/** Brand accent per module: soft background, solid chip, text. */
export const ACCENTS = {
  blue: { soft: "bg-blue-50", solid: "bg-blue", text: "text-blue", ring: "ring-blue/20", grad: "from-blue to-[#1d4ed8]" },
  sky: { soft: "bg-sky-50", solid: "bg-sky-600", text: "text-sky-700", ring: "ring-sky-300/30", grad: "from-sky-500 to-blue" },
  coral: { soft: "bg-coral-50", solid: "bg-coral", text: "text-[#c2410c]", ring: "ring-coral/20", grad: "from-coral to-[#ea580c]" },
  mint: { soft: "bg-mint-50", solid: "bg-mint", text: "text-emerald-700", ring: "ring-mint/20", grad: "from-mint to-emerald-600" },
  sun: { soft: "bg-sun-50", solid: "bg-sun", text: "text-amber-700", ring: "ring-sun/30", grad: "from-sun to-amber-500" },
  lilac: { soft: "bg-lilac-50", solid: "bg-lilac", text: "text-[#6d5bd0]", ring: "ring-lilac/20", grad: "from-lilac to-[#6d5bd0]" },
  navy: { soft: "bg-neutral-100", solid: "bg-navy", text: "text-navy", ring: "ring-navy/15", grad: "from-navy to-[#1e3a5f]" },
} as const;
