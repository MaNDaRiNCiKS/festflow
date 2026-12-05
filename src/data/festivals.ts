import { AudioWaveform, Guitar, Headphones, Leaf, Mic, MicVocal, Music4, Piano, Radio, Skull, type LucideIcon } from "lucide-react";
import type { Genre } from "@/types";

export const GENRES_LIST: { key: Genre; label: string; icon: LucideIcon }[] = [
  { key: "rock", label: "Рок", icon: Guitar },
  { key: "electronic", label: "Електронна", icon: AudioWaveform },
  { key: "pop", label: "Поп", icon: Mic },
  { key: "jazz", label: "Джаз", icon: Piano },
  { key: "indie", label: "Інді", icon: Headphones },
  { key: "folk", label: "Фолк", icon: Leaf },
  { key: "hip-hop", label: "Хіп-хоп", icon: MicVocal },
  { key: "classical", label: "Класична", icon: Music4 },
  { key: "techno", label: "Техно", icon: Radio },
  { key: "metal", label: "Метал", icon: Skull },
];
export const genreLabel = (g: string) => GENRES_LIST.find((x) => x.key === g)?.label ?? g;
