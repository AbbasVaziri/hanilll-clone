"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, ChevronDown } from "lucide-react"
import {
  CommentCard,
  PostCardAvatar,
} from "@/components/ui/post-card"
import { cn } from "@/lib/utils"
import type { CommentData } from "./types"
import { CommentBadge } from "./comment-badge"
import { SpecialReactions } from "./special-reactions"

export interface CommentNodeProps {
  comment: CommentData
  onReply: (id: string, username: string) => void
  onLike: (id: string) => void
  activeReplyId: string | null
  setActiveReplyId: (id: string | null) => void
  onSubmitReply: (parentId: string, text: string) => void
  onLoadMoreReplies?: (parentId: string) => void
  showLoadMore?: boolean
}

export function CommentNode({
  comment,
  onReply,
  onLike,
  activeReplyId,
  setActiveReplyId,
  onSubmitReply,
  onLoadMoreReplies,
  showLoadMore = false,
}: CommentNodeProps) {
  const [localReplyText, setLocalReplyText] = useState("")
  const isReplying = activeReplyId === comment.id
  const hasReplies = !!comment.replies && comment.replies.length > 0

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!localReplyText.trim()) return
    onSubmitReply(comment.id, localReplyText)
    setLocalReplyText("")
  }

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <CommentCard
        avatar={comment.avatar}
        username={comment.username}
        badgeSlot={comment.badge ? <CommentBadge badge={comment.badge} /> : undefined}
        timestamp={comment.timestamp}
        replyTo={comment.replyTo}
        body={comment.body}
        likeCount={comment.likeCount}
        isLiked={comment.isLiked}
        likeSlot={comment.isSpecial ? (
          <SpecialReactions
            count={comment.likeCount}
            active={!!comment.isLiked}
            onClick={() => onLike(comment.id)}
          />
        ) : undefined}
        onReply={() => onReply(comment.id, comment.username)}
        onLike={() => onLike(comment.id)}
        className={cn(
          "flex-1 border border-neutral-100 shadow-sm rounded-3xl",
          comment.isSpecial
            ? "bg-gradient-to-l from-amber-50/40 via-amber-50/10 to-transparent border-amber-200/50 shadow-sm shadow-amber-100/30"
            : "bg-white hover:bg-neutral-50/50"
        )}
      />

      <AnimatePresence>
        {isReplying && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden w-full flex gap-3 pr-10 sm:pr-14"
          >
            <PostCardAvatar
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80"
              fallback="ش"
              className="h-8 w-8 mt-1 shrink-0 rounded-xl"
            />
            <form onSubmit={handleSubmit} className="flex-1 bg-neutral-50 border border-neutral-200/80 rounded-2xl p-3 shadow-inner flex flex-col gap-2.5">
              <span className="text-[11px] font-bold text-neutral-400">
                پاسخ به @{comment.username}
              </span>
              <textarea
                value={localReplyText}
                onChange={(e) => setLocalReplyText(e.target.value)}
                placeholder="پاسخ خود را بنویسید..."
                className="w-full bg-transparent border-0 outline-none focus:ring-0 text-sm placeholder:text-neutral-400 text-neutral-800 resize-none h-16 leading-relaxed"
                autoFocus
              />
              <div className="flex items-center justify-end gap-2 border-t border-neutral-200/50 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveReplyId(null)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-700 hover:bg-neutral-200/50 rounded-full transition-all"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={!localReplyText.trim()}
                  className={cn(
                    "flex items-center gap-1.5 px-4.5 py-1.5 rounded-full text-xs font-bold text-white transition-all shadow-sm",
                    localReplyText.trim()
                      ? "bg-cyan-600 hover:bg-cyan-700 shadow-cyan-100 cursor-pointer"
                      : "bg-neutral-300 shadow-none cursor-not-allowed"
                  )}
                >
                  <span>ارسال</span>
                  <Send className="h-3 w-3 rotate-180" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {hasReplies && (
        <div className="relative mr-5 pr-5 sm:mr-6 sm:pr-6 border-r border-dashed border-neutral-200/80 mt-3 flex flex-col gap-4">
          {comment.replies!.map((reply) => (
            <CommentNode
              key={reply.id}
              comment={reply}
              onReply={onReply}
              onLike={onLike}
              activeReplyId={activeReplyId}
              setActiveReplyId={setActiveReplyId}
              onSubmitReply={onSubmitReply}
            />
          ))}

          {showLoadMore && onLoadMoreReplies && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center py-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onLoadMoreReplies(comment.id)}
                className="flex items-center gap-2 px-4 py-2 border border-neutral-200/70 bg-white hover:bg-neutral-50 text-neutral-600 rounded-full text-xs font-bold shadow-sm transition-all"
              >
                <span>مشاهده پاسخ‌های بیشتر</span>
                <ChevronDown className="h-4 w-4 text-neutral-400 animate-bounce" />
              </motion.button>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  )
}
