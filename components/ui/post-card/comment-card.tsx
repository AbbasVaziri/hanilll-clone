"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Heart, Reply, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ReactionData } from "./shared"
import {
  PostCardRoot,
  PostCardAvatarGroup,
  PostCardAvatar,
  PostCardContent,
  PostCardHeader,
  PostCardAuthorInfo,
  PostCardUsername,
  PostCardTimestamp,
  PostCardBodyText,
  PostCardFooter,
  PostCardFooterActions,
} from "./shared"
import { PostCardActionButton } from "./shared"

export interface CommentCardProps {
  size?: "sm" | "md" | "lg"
  avatar?: string
  username: string
  badgeSlot?: React.ReactNode
  timestamp: string
  replyTo?: string
  body: React.ReactNode
  reactions?: ReactionData[]
  likeCount?: number
  isLiked?: boolean
  likeSlot?: React.ReactNode
  rtl?: boolean
  onReply?: () => void
  onLike?: () => void
  onMore?: () => void
  avatarSlot?: React.ReactNode
  headerActionSlot?: React.ReactNode
  footerActionSlot?: React.ReactNode
  className?: string
}

export function CommentCard({
  size = "md",
  avatar,
  username,
  badgeSlot,
  timestamp,
  replyTo,
  body,
  reactions,
  likeCount = 0,
  isLiked,
  likeSlot,
  rtl = true,
  onReply,
  onLike,
  onMore,
  avatarSlot,
  headerActionSlot,
  footerActionSlot,
  className,
}: CommentCardProps) {
  const locale = rtl ? "fa-IR" : "en-US"

  return (
    <div className="flex gap-4">
      <PostCardAvatarGroup>
        {avatarSlot ?? <PostCardAvatar src={avatar} fallback={username?.charAt(0)} />}
      </PostCardAvatarGroup>

      <PostCardRoot variant="comment" size={size} rtl={rtl} className={className}>
        <PostCardContent>
          <PostCardHeader>
            <PostCardAuthorInfo>
              <PostCardUsername className="text-sm sm:text-base font-bold text-neutral-800">
                {username}
              </PostCardUsername>
              {badgeSlot}
              <span className="text-neutral-300 text-xs">•</span>
              <PostCardTimestamp className="text-xs text-neutral-400">
                {timestamp}
              </PostCardTimestamp>
            </PostCardAuthorInfo>
            <div className="flex items-center gap-2">
              {headerActionSlot ?? (
                <PostCardActionButton
                  icon={MoreHorizontal}
                  variant="ghost"
                  className="h-8 w-8 rounded-full hover:bg-neutral-100"
                />
              )}
            </div>
          </PostCardHeader>

          {replyTo && (
            <div className="flex items-center gap-1 text-[11px] font-semibold text-neutral-500 my-0.5 bg-neutral-100/60 hover:bg-neutral-100 px-2 py-0.5 rounded-lg w-fit transition-colors select-none">
              <Reply className="h-3 w-3 rotate-180 text-neutral-400" />
              <span>{rtl ? "در پاسخ به" : "Reply to"}</span>
              <span className="font-bold text-neutral-700">{replyTo}</span>
            </div>
          )}

          <PostCardBodyText className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-medium mt-1">
            {body}
          </PostCardBodyText>

          <PostCardFooter className="justify-end pt-2 border-t border-neutral-50 mt-1">
            <PostCardFooterActions className="gap-2.5">
              <PostCardActionButton
                icon={Reply}
                label={rtl ? "پاسخ دادن" : "Reply"}
                variant="solid"
                onClick={onReply}
                className="bg-neutral-100/70 hover:bg-neutral-200 text-neutral-600 font-bold"
              />

              {reactions && reactions.length > 0 ? (
                reactions.map((reaction) => (
                  <motion.button
                    key={reaction.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={reaction.onClick}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all shadow-sm",
                      reaction.active
                        ? "border-cyan-100 bg-cyan-50 text-cyan-800"
                        : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50",
                      reaction.className
                    )}
                  >
                    <div className="flex items-center justify-center">{reaction.emoji}</div>
                    <span>{reaction.count.toLocaleString(locale)}</span>
                  </motion.button>
                ))
              ) : likeSlot ? (
                likeSlot
              ) : (
                <PostCardActionButton
                  icon={Heart}
                  label={likeCount.toLocaleString(locale)}
                  variant="like"
                  active={isLiked}
                  onClick={onLike}
                  className="border-neutral-100"
                />
              )}

              {footerActionSlot}
            </PostCardFooterActions>
          </PostCardFooter>
        </PostCardContent>
      </PostCardRoot>
    </div>
  )
}
