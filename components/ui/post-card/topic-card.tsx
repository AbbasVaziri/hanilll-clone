"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Heart, ThumbsDown, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { EmbeddedCardData, ReactionData } from "./shared"
import {
  PostCardRoot,
  PostCardAvatarGroup,
  PostCardAvatar,
  PostCardContent,
  PostCardHeader,
  PostCardAuthorInfo,
  PostCardUsername,
  PostCardTimestamp,
  PostCardCategoryBadge,
  PostCardBodyText,
  PostCardEmbedded,
  PostCardFooter,
  PostCardFooterActions,
} from "./shared"
import { PostCardActionButton } from "./shared"

export interface TopicCardProps {
  size?: "sm" | "md" | "lg"
  avatar?: string
  username: string
  timestamp: string
  categoryTag?: string
  body: React.ReactNode
  embeddedCard?: EmbeddedCardData
  reactions?: ReactionData[]
  likeCount?: number
  dislikeCount?: number
  replyCount?: number
  engagementCount?: number
  isLiked?: boolean
  isDisliked?: boolean
  rtl?: boolean
  onReply?: () => void
  onLike?: () => void
  onDislike?: () => void
  onMore?: () => void
  avatarSlot?: React.ReactNode
  headerActionSlot?: React.ReactNode
  footerActionSlot?: React.ReactNode
  className?: string
}

function TopicFooterActions({
  reactions,
  likeCount,
  isLiked,
  dislikeCount,
  isDisliked,
  onLike,
  onDislike,
  locale,
  footerActionSlot,
}: {
  reactions?: ReactionData[]
  likeCount: number
  isLiked?: boolean
  dislikeCount?: number
  isDisliked?: boolean
  onLike?: () => void
  onDislike?: () => void
  locale: string
  footerActionSlot?: React.ReactNode
}) {
  return (
    <PostCardFooterActions className="flex-wrap gap-2 flex-row-reverse justify-end mb-4">
      {reactions && reactions.length > 0 ? (
        reactions.map((reaction) => (
          <motion.button
            key={reaction.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={reaction.onClick}
            className={cn(
              "flex justify-center items-center p-2 w-14 gap-1.5 rounded-full border text-sm font-semibold transition-colors",
              reaction.active
                ? "border-cyan-100 bg-cyan-50 text-cyan-800"
                : "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50",
              reaction.className
            )}
          >
            <span>{reaction.count.toLocaleString(locale)}</span>
            <div className="flex items-center justify-center">{reaction.emoji}</div>
          </motion.button>
        ))
      ) : (
        <>
          <PostCardActionButton
            icon={Heart}
            label={likeCount.toLocaleString(locale)}
            variant="like"
            active={isLiked}
            onClick={onLike}
          />
          {dislikeCount !== undefined && (
            <PostCardActionButton
              icon={ThumbsDown}
              label={dislikeCount.toLocaleString(locale)}
              variant="dislike"
              active={isDisliked}
              onClick={onDislike}
            />
          )}
        </>
      )}
      {footerActionSlot}
    </PostCardFooterActions>
  )
}

function TopicFloatingButtons({
  replyCount,
  engagementCount,
  onReply,
  locale,
  rtl,
}: {
  replyCount: number
  engagementCount: number
  onReply?: () => void
  locale: string
  rtl: boolean
}) {
  return (
    <>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReply}
        className="absolute -bottom-5 end-6 flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-semibold text-neutral-600 shadow-sm transition-colors hover:bg-neutral-100"
      >
        <span>{replyCount.toLocaleString(locale)} {rtl ? "گفتگو" : "Comments"}</span>
        {rtl ? <ChevronLeft className="h-4 w-4 text-neutral-400" /> : <ChevronRight className="h-4 w-4 text-neutral-400" />}
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        className="absolute -bottom-5 start-6 flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-semibold text-neutral-600 shadow-sm transition-colors hover:bg-neutral-100"
      >
        <img src="/images/JickoPick/emoji-normal.png" alt="" />
        <span>{engagementCount.toLocaleString(locale)}</span>
      </motion.button>
    </>
  )
}

export function TopicCard({
  size = "lg",
  avatar,
  username,
  timestamp,
  categoryTag,
  body,
  embeddedCard,
  reactions,
  likeCount = 0,
  dislikeCount,
  replyCount = 0,
  engagementCount = 0,
  isLiked,
  isDisliked,
  rtl = true,
  onReply,
  onLike,
  onDislike,
  onMore,
  avatarSlot,
  headerActionSlot,
  footerActionSlot,
  className,
}: TopicCardProps) {
  const locale = rtl ? "fa-IR" : "en-US"

  return (
    <div className="flex gap-4">
      <PostCardAvatarGroup>
        {avatarSlot ?? <PostCardAvatar src={avatar} fallback={username?.charAt(0)} />}
      </PostCardAvatarGroup>

      <PostCardRoot variant="topic" size={size} rtl={rtl} className={className}>
        <PostCardContent>
          <PostCardHeader>
            <PostCardAuthorInfo>
              <PostCardUsername>{username}</PostCardUsername>
              <span className="text-neutral-300">•</span>
              <PostCardTimestamp>{timestamp}</PostCardTimestamp>
              {categoryTag && <PostCardCategoryBadge>{categoryTag}</PostCardCategoryBadge>}
            </PostCardAuthorInfo>
            <div className="flex items-center gap-2">
              {headerActionSlot ?? (
                <PostCardActionButton icon={MoreHorizontal} variant="ghost" onClick={onMore} />
              )}
            </div>
          </PostCardHeader>

          <PostCardBodyText>{body}</PostCardBodyText>

          {embeddedCard && <PostCardEmbedded data={embeddedCard} />}

          <PostCardFooter className="justify-start">
            <TopicFooterActions
              reactions={reactions}
              likeCount={likeCount}
              isLiked={isLiked}
              dislikeCount={dislikeCount}
              isDisliked={isDisliked}
              onLike={onLike}
              onDislike={onDislike}
              locale={locale}
              footerActionSlot={footerActionSlot}
            />
          </PostCardFooter>
        </PostCardContent>

        <TopicFloatingButtons
          replyCount={replyCount}
          engagementCount={engagementCount}
          onReply={onReply}
          locale={locale}
          rtl={rtl}
        />
      </PostCardRoot>
    </div>
  )
}
