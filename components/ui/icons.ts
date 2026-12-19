import {
  Briefcase,
  Building2,
  Lightbulb,
  MessagesSquare,
  Mic,
  Presentation,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { AreaIcon } from "@/content/brand";
import type { ProgrammeIcon } from "@/content/programmes";

/** Maps the icon names used in content files to Lucide icon components. */
export const icons: Record<AreaIcon | ProgrammeIcon, LucideIcon> = {
  mic: Mic,
  users: Users,
  briefcase: Briefcase,
  building: Building2,
  target: Target,
  lightbulb: Lightbulb,
  messages: MessagesSquare,
  presentation: Presentation,
};
