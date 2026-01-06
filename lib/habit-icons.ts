import {
  // Health & Fitness
  Droplet,
  Dumbbell,
  Heart,
  Activity,
  Moon,
  Coffee,
  // Food
  Apple,
  Salad,
  UtensilsCrossed,
  // Learning & Productivity
  BookOpen,
  Book,
  GraduationCap,
  Lightbulb,
  Target,
  CheckSquare,
  // Wellness & Mindfulness
  Brain,
  Smile,
  Sparkles,
  // Work & Career
  Briefcase,
  Laptop,
  Code,
  PenTool,
  // Hobbies & Leisure
  Music,
  Gamepad2,
  Camera,
  Palette,
  Guitar,
  // Social
  Users,
  MessageCircle,
  Phone,
  // Home & Chores
  Home,
  Bed,
  ShoppingCart,
  // Nature & Outdoors
  TreePine,
  Bike,
  Waves,
  Sun,
  // Finance
  DollarSign,
  PiggyBank,
  TrendingUp,
  // Other
  Star,
  Flame,
  Zap,
  Award,
  Flag,
  type LucideIcon,
} from 'lucide-react';

// Map of icon names to components
const iconMap: Record<string, LucideIcon> = {
  // Health & Fitness
  Droplet,
  Dumbbell,
  Heart,
  Activity,
  Moon,
  Coffee,
  // Food
  Apple,
  Salad,
  UtensilsCrossed,
  // Learning & Productivity
  BookOpen,
  Book,
  GraduationCap,
  Lightbulb,
  Target,
  CheckSquare,
  // Wellness & Mindfulness
  Brain,
  Smile,
  Sparkles,
  // Work & Career
  Briefcase,
  Laptop,
  Code,
  PenTool,
  // Hobbies & Leisure
  Music,
  Gamepad2,
  Camera,
  Palette,
  Guitar,
  // Social
  Users,
  MessageCircle,
  Phone,
  // Home & Chores
  Home,
  Bed,
  ShoppingCart,
  // Nature & Outdoors
  TreePine,
  Bike,
  Waves,
  Sun,
  // Finance
  DollarSign,
  PiggyBank,
  TrendingUp,
  // Other
  Star,
  Flame,
  Zap,
  Award,
  Flag,
};

// Export array of available icon names
export const HABIT_ICONS = Object.keys(iconMap);

// Get icon component by name
export function getIconComponent(iconName: string): LucideIcon {
  return iconMap[iconName] || Target; // Default to Target if not found
}