"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { Star, Users } from "lucide-react"
import { createContext, useContext } from "react"
import { cn } from "@/lib/utils"

// --- TYPES ---
export interface EmbeddedCardData {
  title: string
  instructor: string
  rating: number
  studentCount: number
  thumbnail: string
}

export interface ReactionData {
  id: string
  emoji: React.ReactNode
  count: number
  active?: boolean
  className?: string
  onClick?: () => void
}

// --- CONTEXT ---
export type PostCardVariant = "comment" | "topic"
export type PostCardSize = "sm" | "md" | "lg"

interface PostCardContextValue {
  variant: PostCardVariant
  size: PostCardSize
  rtl: boolean
}

const PostCardContext = createContext<PostCardContextValue>({
  variant: "comment",
  size: "md",
  rtl: false,
})

function usePostCardContext() {
  return useContext(PostCardContext)
}

// --- COMPOUND COMPONENTS ---
const rootVariants: Record<string, string> = {
  comment: "bg-neutral-50/80 hover:bg-neutral-100/80",
  topic: "border border-neutral-200 bg-white mb-6",
}

const rootSizes: Record<string, string> = {
  sm: "gap-3 p-3 rounded-2xl",
  md: "gap-4 p-5 rounded-3xl",
  lg: "gap-5 p-6 rounded-[2rem]",
}

export function PostCardRoot({
  className,
  variant = "comment",
  size = "md",
  rtl = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "comment" | "topic"
  size?: "sm" | "md" | "lg"
  rtl?: boolean
}) {
  return (
    <PostCardContext.Provider value={{ variant, size, rtl }}>
      <div
        data-slot="post-card-root"
        dir={rtl ? "rtl" : "ltr"}
        className={cn("flex w-full transition-all duration-200 relative", rootVariants[variant], rootSizes[size], className)}
        {...props}
      >
        {children}
      </div>
    </PostCardContext.Provider>
  )
}

export function PostCardAvatarGroup({ className, children }: React.ComponentProps<"div">) {
  return <div data-slot="post-card-avatar-group" className={cn("flex-shrink-0", className)}>{children}</div>
}

const avatarSizes: Record<string, string> = {
  sm: "h-10 w-10 text-base",
  md: "h-12 w-12 text-lg",
  lg: "h-14 w-14 text-xl",
}

export function PostCardAvatar({
  src,
  fallback,
  className,
}: {
  src?: string
  fallback?: string
  className?: string
}) {
  const { size } = usePostCardContext()
  return (
    <div data-slot="post-card-avatar" className={cn("relative overflow-hidden rounded-2xl mt-2", avatarSizes[size], className)}>
      {src ? (
        <img src={src} alt="avatar" className="h-full w-full object-cover" />
      ) : (
        <span className="flex h-full w-full items-center justify-center font-bold text-neutral-400">{fallback}</span>
      )}
    </div>
  )
}

export function PostCardContent({ className, children }: React.ComponentProps<"div">) {
  return <div data-slot="post-card-content" className={cn("flex flex-1 flex-col gap-3", className)}>{children}</div>
}

export function PostCardHeader({ className, children }: React.ComponentProps<"div">) {
  return <div data-slot="post-card-header" className={cn("flex flex-wrap items-center justify-between gap-2", className)}>{children}</div>
}

export function PostCardAuthorInfo({ className, children }: React.ComponentProps<"div">) {
  return <div data-slot="post-card-author-info" className={cn("flex items-center gap-2", className)}>{children}</div>
}

const usernameSizes: Record<string, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
}

export function PostCardUsername({ className, children }: React.ComponentProps<"span">) {
  const { size } = usePostCardContext()
  return <span data-slot="post-card-username" className={cn("font-bold text-neutral-900", usernameSizes[size], className)}>{children}</span>
}

export function PostCardTimestamp({ className, children }: React.ComponentProps<"span">) {
  return <span data-slot="post-card-timestamp" className={cn("text-xs font-medium text-neutral-500", className)}>{children}</span>
}

export function PostCardCategoryBadge({ className, children }: React.ComponentProps<"span">) {
  return (
    <span data-slot="post-card-category-badge" className={cn("inline-flex items-center rounded-md bg-gradient-to-bl from-[#F2DDCC] to-[#E1D8D1] px-2.5 py-0.5 text-xs", className)}>
      {children}
    </span>
  )
}

const bodySizes: Record<string, string> = {
  sm: "text-xs sm:text-sm",
  md: "text-sm sm:text-base",
  lg: "text-base sm:text-lg",
}

export function PostCardBodyText({ className, children }: React.ComponentProps<"p">) {
  const { size } = usePostCardContext()
  return (
    <p data-slot="post-card-body" className={cn("whitespace-pre-wrap leading-relaxed", bodySizes[size], className)}>
      {children}
    </p>
  )
}

export function PostCardEmbedded({
  data,
  className,
}: {
  data: EmbeddedCardData
  className?: string
}) {
  const { rtl } = usePostCardContext()
  const locale = rtl ? "fa-IR" : "en-US"

  return (
    <div
      data-slot="post-card-embedded"
      className={cn("mt-1 flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all hover:border-neutral-300 sm:flex-row sm:items-center sm:p-4 cursor-pointer", className)}
    >
      <div className="flex items-center gap-2">
        <div className="relative lg:w-[85px] lg:h-[48px] shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:h-24 sm:w-36">
          <img src={data.thumbnail} alt={data.title} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
        </div>
        <div className="flex flex-col">
          <span className="mb-1 text-xs font-medium text-neutral-500">
            {rtl ? "دوره" : "Course"}
            <span className="font-bold mr-1 text-neutral-900">{data.title}</span>
          </span>
          <span className="text-sm text-neutral-600">
            {rtl ? "دکتر " : "Dr. "}
            {data.instructor}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1.5 text-xs font-medium text-neutral-500">
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span>{data.rating.toLocaleString(locale)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4 text-neutral-400" />
          <span>{data.studentCount.toLocaleString(locale)}</span>
        </div>
      </div>
    </div>
  )
}

export function PostCardFooter({ className, children }: React.ComponentProps<"div">) {
  return <div data-slot="post-card-footer" className={cn("mt-1 flex flex-wrap items-center gap-3", className)}>{children}</div>
}

export function PostCardFooterActions({ className, children }: React.ComponentProps<"div">) {
  return <div data-slot="post-card-footer-actions" className={cn("flex flex-wrap items-center gap-2", className)}>{children}</div>
}

// --- ACTION BUTTON ---
function getVariantStyles(variant: string, active?: boolean): string {
  switch (variant) {
    case "like":
      return active
        ? "bg-red-50 text-red-600 border-red-100"
        : "bg-white text-neutral-600 border-neutral-200 hover:bg-red-50 hover:text-red-500 hover:border-red-100"
    case "dislike":
      return active
        ? "bg-orange-50 text-orange-600 border-orange-100"
        : "bg-white text-neutral-600 border-neutral-200 hover:bg-orange-50 hover:text-orange-500 hover:border-orange-100"
    case "solid":
      return "bg-neutral-100 text-neutral-700 border-transparent hover:bg-neutral-200"
    case "ghost":
      return "bg-transparent border-transparent text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
    default:
      return "bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50"
  }
}

export interface PostCardActionButtonProps extends HTMLMotionProps<"button"> {
  icon?: React.ElementType
  label?: React.ReactNode
  active?: boolean
  variant?: "default" | "solid" | "like" | "dislike" | "ghost"
}

export function PostCardActionButton({
  icon: Icon,
  label,
  active,
  variant = "default",
  className,
  ...props
}: PostCardActionButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
        getVariantStyles(variant, active),
        !label && "px-2 py-2",
        className
      )}
      {...props}
    >
      {Icon && (
        <Icon
          className={cn("h-4 w-4", active && (variant === "like" || variant === "dislike") && "fill-current")}
        />
      )}
      {label && <span>{label}</span>}
    </motion.button>
  )
}
