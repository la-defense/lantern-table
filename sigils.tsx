import { useId } from "react";
import {
  Activity,
  ArrowUpFromLine,
  BookOpen,
  Brain,
  ChevronsUp,
  Feather,
  Flame,
  Footprints,
  HeartPulse,
  Hand,
  HandHeart,
  Music,
  Wind,
  Sun,
  Eye,
  Orbit,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Volume2,
  WandSparkles,
  Zap,
  Leaf,
  VenetianMask,
  CloudFog,
  Moon,
  ShieldPlus,
  Unlink,
  type LucideIcon,
} from "lucide-react";

// Filled silhouettes, inset facets and radiating strokes share the same 48-unit artboard.
const art: Record<string, string[]> = {
  sword: [
    "M7 38l10-11-5-7 9 3L35 7l9-3-3 10-16 14 3 9-7-5-10 10-5 1Z",
    "M20 27 41 7 23 30ZM8 40l10-10 1 2Z",
    "M9 8l1 5 5 1-5 1-1 5-1-5-5-1 5-1ZM34 29l1 4 4 1-4 1-1 5-1-5-4-1 4-1Z",
  ],
  bow: [
    "M7 8Q29 5 34 14Q43 19 40 41L36 35Q38 20 29 19Q26 10 13 12Z M6 42l5-10 5-1 19-20-2-3 12-5-4 12-3-2-20 21-1 5Z",
    "M9 39 39 9 19 32 16 37Z",
    "M8 9 10 37 39 40 M7 15l1 5 4 1-4 1-1 4",
  ],
  dash: [
    "M15 29l11-6 4-14 12 5-8 14-3 11H20l-1-2-14 2q-4-7 10-10Z M25 24Q13 24 5 8l21 5-3 3-12-4 13 7Z",
    "M7 36Q19 30 25 26l-4 8ZM29 21l3-9 6 2Z",
    "M5 24h12M2 28h9M32 26l5 2M8 43h17",
  ],
  dodge: [
    "M25 6q5-1 5 4t-5 5q-4 0-4-4t4-5ZM17 17l9-1 10 7 8-6-6 11-12-4-8 7 16 10-13-1L8 32l11-11-9 2-6 6 3-11Z",
    "M24 17 11 31l7-3 7-8Z",
    "M3 11Q12 2 18 6M32 6q8 1 11 8M5 39l9 4M36 34q6-1 8-7",
  ],
  disengage: [
    "M26 5 4 24l22 19-9-19ZM42 6 23 24l19 18-8-18Z",
    "M6 24h10l6 14ZM25 24h8l6 13Z",
    "M12 13h-6M12 35H5M39 24h7",
  ],
  aid: [
    "M21 5h7v8h8v7h-8v7h-7v-7h-8v-7h8Z M4 23l6 3 6 7 8 3 9-4 5-6 6-3-5 14-15 7-15-7Z",
    "M22 6h4v9h8v3H22ZM7 27l10 10 7 4-12-5Z",
    "M9 7l1 4 3 1-3 1-1 3-1-3-3-1 3-1ZM38 7l2 3 3 1-3 1-2 3-1-3-3-1 3-1Z",
  ],
  bolt: [
    "M3 43Q13 35 13 24L21 28Q17 36 3 43ZM14 25Q14 13 31 9L41 2 39 14Q39 27 23 30Z",
    "M13 35 35 10 30 23 22 27Z M26 17l11-9-7 10Z",
    "M3 32Q5 16 19 10M18 41Q35 37 41 21M9 6v9M5 10h8M39 32v9m-4-5h8",
  ],
  魔法飞弹: [
    "M4 43Q11 25 27 15L29 9 44 4 38 18 32 19Q14 27 4 43ZM4 31Q5 19 11 12L10 9 22 3 19 15 15 15Q8 21 4 31ZM15 43Q24 36 30 32L31 28 44 25 38 36 35 35Z",
    "M10 34 34 13l6-5-5 8ZM13 12l6-6-2 6ZM32 32l8-4-4 5Z",
    "M23 28v10m-4-5h8M6 12V5M2 8h8",
  ],
  燃烧之手: [
    "M24 44C2 42 4 23 12 15q-1 10 5 11C10 11 27 11 24 2q14 9 7 22 7-3 7-10C50 36 33 44 24 44Z",
    "M24 43q-13-5-7-15l3 5q-1-7 6-14-1 9 5 11l3-3q3 12-10 16Z",
    "M6 6q7 3 3 7ZM36 8l3-5M4 36l4 5M43 38l-4 4",
  ],
  粉碎音波: [
    "M23 3 27 16 37 9 33 21 46 24 32 28 37 39 26 31 23 45 20 32 10 39 15 27 2 24 15 20 10 9 20 16Z",
    "M19 24 24 15 29 24 24 33Z",
    "M5 19q2-10 11-14M31 5q10 3 12 13M43 30q-3 10-12 13M16 43Q6 39 5 30",
  ],
  护盾术: [
    "M24 3Q32 10 43 10L39 28Q36 38 24 45 10 37 8 28L5 10Q15 10 24 3Z",
    "M24 7 11 13 14 28 24 40 20 29 14 15ZM24 10l3 10 8 2-8 3-3 10-3-10-7-3 7-2Z",
    "M3 24 6 35M45 24l-4 12",
  ],
  人类定身术: [
    "M24 5a5 5 0 1 0 .1 0M5 10l17 8h4l17-8-6 9-8 4 2 19-7-10-7 10 2-19-8-4Z",
    "M24 18 21 24l3 6 3-6Z",
    "M7 5V18M41 5V18M4 23Q25 15 44 25 22 36 6 29 26 22 41 34L5 37",
  ],
  龙息: [
    "M4 4l12 8 6-7 7 10 10 3-4 7-14-2 8 8-12-2-9 12 3-17-7-8 8 2Z M36 26l10 6-7-1 5 12-16-10 8 2-6-8Z",
    "M16 14l9 3-5 3ZM15 21 11 33 19 24Z",
    "M20 38l10 5M41 8l-5 5M9 7l2-4",
  ],
  治愈真言: [
    "M24 42 6 23Q-1 10 13 7q6-2 11 7 6-9 12-7 13 4 6 16Z",
    "M21 15h6v6h7v5h-7v7h-6v-7h-7v-5h7Z",
    "M3 29l8 10M45 29l-8 10M24 2v6",
  ],
};
const glyphs: Record<string, LucideIcon> = {
  祝福术: Sun,
  命令术: Volume2,
  创伤术: Zap,
  奇术: Orbit,
  不谐低语: Music,
  塔莎狂笑术: VenetianMask,
  英雄气概: Shield,
  脆弱诅咒: Brain,
  燃火: Flame,
  纠缠术: Leaf,
  move: Footprints,
  stand: ArrowUpFromLine,
  wind: Wind,
  lay: HandHeart,
  气: Activity,
  激励: Music,
  rage: Flame,
  surge: ChevronsUp,
  武艺: Hand,
  疗伤术: HeartPulse,
  虔诚护盾: ShieldPlus,
  妖火: Sun,
  神导术: Star,
  圣火术: Flame,
  魔法伎俩: WandSparkles,
  法师之手: Hand,
  电爪: Zap,
  传讯术: Volume2,
  侦测魔法: Eye,
  法师护甲: Shield,
  光亮术: Sun,
  睡眠术: Moon,
  羽落术: Feather,
  魅惑人类: Brain,
  易容术: VenetianMask,
  云雾术: CloudFog,
  防护善恶: ShieldCheck,
  神莓术: Leaf,
  次级幻影: Orbit,
  恶言相加: Sparkles,
  release: Unlink,
};
export function Sigil({ name }: { name: string }) {
  const id = useId().replace(/[^a-z0-9]/gi, ""),
    layers = art[name],
    Icon = glyphs[name] || BookOpen;
  if (!layers) return <Icon className="runeDrawing ink" aria-hidden />;
  return (
    <svg aria-hidden className="runeDrawing" viewBox="0 0 48 48">
      <defs>
        <linearGradient id={"sig" + id} x1="0" y1="0" x2="0.28" y2="1">
          <stop stopColor="#fffce5" />
          <stop offset=".5" stopColor="currentColor" />
          <stop offset="1" stopColor="var(--shade)" />
        </linearGradient>
      </defs>
      <path
        d={layers[0]}
        fill={"url(#sig" + id + ")"}
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d={layers[1]} fill="#fffae7" />
      <path
        d={layers[2]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
