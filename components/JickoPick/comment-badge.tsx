"use client"

import { Sparkles, Award, Star, CheckCircle2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { UserBadge } from "./types"

const badgeStyles: Record<string, string> = {
  author: "bg-emerald-50 text-emerald-700 border-emerald-100/80 px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1",
  mentor: "bg-purple-50 text-purple-700 border-purple-100/80 px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1",
  "course-mentor": "bg-amber-50 text-amber-800 border-amber-200/80 px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1",
  admin: "bg-cyan-50 text-cyan-700 border-cyan-100/80 px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1",
}

const badgeIcons: Record<string, LucideIcon> = {
  author: Sparkles,
  mentor: Award,
  "course-mentor": Star,
  admin: CheckCircle2,
}

export function CommentBadge({ badge }: { badge: UserBadge }) {
  const Icon = badgeIcons[badge.variant]
  return (
    <span className={cn("inline-flex items-center gap-0.5 border", badgeStyles[badge.variant])}>
      {Icon && <Icon className="h-2.5 w-2.5" />}
      <span>{badge.text}</span>
    </span>
  )
}
