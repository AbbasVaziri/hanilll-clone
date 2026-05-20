"use client"

import { motion } from "framer-motion"
import { Heart, ThumbsDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function SpecialReactions({
  count,
  active,
  onClick,
}: {
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all shadow-sm",
        active
          ? "border-red-100 bg-red-50 text-red-700 font-bold"
          : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
      )}
    >
      <div className="flex items-center -space-x-1.5 space-x-reverse">
        <div className="relative z-10 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-100 shadow-sm border border-white">
          <Heart className="h-3 w-3 fill-red-500 text-red-500" />
        </div>
        <div className="relative z-0 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-orange-100 shadow-sm border border-white">
          <ThumbsDown className="h-3 w-3 fill-orange-500 text-orange-500" />
        </div>
      </div>
      <span>{count.toLocaleString("fa-IR")}</span>
    </motion.button>
  )
}
