import {
  HeartPulse,
  Stethoscope,
  Brain,
  Bone,
  Baby,
  Microscope,
  Globe,
  Smartphone,
  Cloud,
  Cpu,
  Layers,
  Code2,
  UtensilsCrossed,
  Flame,
  Users,
  ChefHat,
  Sparkles,
  ShoppingBag,
  Building2,
  Home,
  Landmark,
  Compass,
  Sofa,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP = {
  HeartPulse,
  Stethoscope,
  Brain,
  Bone,
  Baby,
  Microscope,
  Globe,
  Smartphone,
  Cloud,
  Cpu,
  Layers,
  Code2,
  UtensilsCrossed,
  Flame,
  Users,
  ChefHat,
  Sparkles,
  ShoppingBag,
  Building2,
  Home,
  Landmark,
  Compass,
  Sofa,
  KeyRound,
  CheckCircle2,
};

export function getServiceIcon(iconKey, themeIconKeys = [], index = 0) {
  if (iconKey && ICON_MAP[iconKey]) {
    return ICON_MAP[iconKey];
  }
  if (Array.isArray(themeIconKeys) && themeIconKeys.length > 0) {
    const key = themeIconKeys[index % themeIconKeys.length];
    if (ICON_MAP[key]) return ICON_MAP[key];
  }
  return CheckCircle2;
}
