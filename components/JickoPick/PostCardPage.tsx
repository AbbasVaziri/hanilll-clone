"use client"

import React, { useState, useCallback } from "react"
import { AnimatePresence } from "framer-motion"
import { TopicCard, type ReactionData } from "@/components/ui/post-card"
import type { CommentData } from "./types"
import { initialComments, additionalRepliesForC3 } from "./mock-data"
import { CommentNode } from "./comment-node"
import { TopicReplyForm } from "./topic-reply-form"

function DiscussionHeader({ replyCount }: { replyCount: number }) {
  return (
    <div className="flex items-center gap-2 border-b border-neutral-100 pb-3 mb-6">
      <span className="h-2 w-2 rounded-full bg-cyan-500" />
      <h2 className="text-sm sm:text-base font-extrabold text-neutral-800">
        گفتگوها ({replyCount.toLocaleString("fa-IR")})
      </h2>
    </div>
  )
}

export default function PostDemo() {
  const [topicReactions, setTopicReactions] = useState<ReactionData[]>([
    { id: "1", emoji: <img src="/images/JickoPick/Type=Pokerface.png" alt="Pokerface" className="w-4 h-4" />, count: 1, active: false },
    { id: "2", emoji: <img src="/images/JickoPick/Type=Dislike.png" alt="Dislike" className="w-4 h-4" />, count: 2, active: false },
    { id: "3", emoji: <img src="/images/JickoPick/Type=Flower.png" alt="Flower" className="w-4 h-4" />, count: 5, active: false },
    { id: "4", emoji: <img src="/images/JickoPick/Type=Like.png" alt="Like" className="w-4 h-4" />, count: 7, active: false },
    { id: "5", emoji: <img src="/images/JickoPick/Type=Heart.png" alt="Heart" className="w-4 h-4" />, count: 48, active: true },
  ])

  const [topicStats, setTopicStats] = useState({ replyCount: 53, engagementCount: 41 })
  const [comments, setComments] = useState<CommentData[]>(initialComments)
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null)
  const [replyToName, setReplyToName] = useState("")
  const [expandedC3Count, setExpandedC3Count] = useState(0)
  const [isBookmarked, setIsBookmarked] = useState(false)

  const handleTopicReactionClick = useCallback((id: string) => {
    setTopicReactions((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, active: !r.active, count: r.active ? r.count - 1 : r.count + 1 } : r
      )
    )
    setTopicStats((prev) => ({ ...prev, engagementCount: prev.engagementCount + 1 }))
  }, [])

  const toggleLikeInTree = useCallback((id: string, list: CommentData[]): CommentData[] => {
    return list.map((item) => {
      if (item.id === id) {
        const newIsLiked = !item.isLiked
        return { ...item, isLiked: newIsLiked, likeCount: newIsLiked ? item.likeCount + 1 : item.likeCount - 1 }
      }
      if (item.replies && item.replies.length > 0) {
        return { ...item, replies: toggleLikeInTree(id, item.replies) }
      }
      return item
    })
  }, [])

  const handleLikeComment = useCallback((id: string) => {
    setComments((prev) => toggleLikeInTree(id, prev))
  }, [toggleLikeInTree])

  const handleSubmitReply = useCallback((parentId: string, text: string) => {
    const newReply: CommentData = {
      id: `reply_${Date.now()}`,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
      username: "شما",
      timestamp: "الان",
      replyTo: replyToName,
      body: text,
      likeCount: 0,
      isLiked: false,
      replies: [],
    }

    const appendReply = (list: CommentData[]): CommentData[] => {
      return list.map((item) => {
        if (item.id === parentId) {
          return { ...item, replies: [...(item.replies || []), newReply] }
        }
        if (item.replies && item.replies.length > 0) {
          return { ...item, replies: appendReply(item.replies) }
        }
        return item
      })
    }

    setComments((prev) => appendReply(prev))
    setActiveReplyId(null)
    setTopicStats((prev) => ({ ...prev, replyCount: prev.replyCount + 1 }))
  }, [replyToName])

  const handleReplySetup = useCallback((id: string, username: string) => {
    setReplyToName(username)
    setActiveReplyId(id)
  }, [])

  const handleLoadMoreReplies = useCallback((parentId: string) => {
    const injectReplies = (list: CommentData[]): CommentData[] => {
      return list.map((item) => {
        if (item.id === parentId) {
          const updatedChildReplies = item.replies?.map((child) => {
            if (child.id === "c3_1") {
              return { ...child, replies: [...(child.replies || []), ...additionalRepliesForC3] }
            }
            return child
          })
          return { ...item, replies: updatedChildReplies }
        }
        return item
      })
    }

    setComments((prev) => injectReplies(prev))
    setExpandedC3Count((prev) => prev + additionalRepliesForC3.length)
    setTopicStats((prev) => ({ ...prev, replyCount: prev.replyCount + additionalRepliesForC3.length }))
  }, [])

  const mappedTopicReactions = topicReactions.map((reaction) => ({
    ...reaction,
    onClick: () => handleTopicReactionClick(reaction.id),
  }))

  const handleTopicReply = (text: string) => {
    const newComment: CommentData = {
      id: `c_${Date.now()}`,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
      username: "شما",
      timestamp: "الان",
      body: text,
      likeCount: 0,
      isLiked: false,
      replies: [],
    }
    setComments((prev) => [newComment, ...prev])
    setActiveReplyId(null)
    setTopicStats((prev) => ({ ...prev, replyCount: prev.replyCount + 1 }))
  }

  return (
    <div className="max-w-[1000px] mx-auto py-8 sm:px-6 lg:px-8 select-none" dir="rtl">
      <div className="">
        <section>
          <TopicCard
            rtl={true}
            size="lg"
            avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80"
            username="Hoda Karimi"
            timestamp="۲۰ ساعت پیش"
            categoryTag="سبک زندگی و خانواده"
            body={
              <span className="leading-relaxed text-sm sm:text-base">
                کسی تونسته بعد از دوره «مدیریت زمان» واقعاً روتین ثابت بسازه؟
                {"\n"}
                من هر بار سه روز خوبم بعد دوباره بهم میریزم.
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis unde sint dolorum ipsum. Aspernatur aut explicabo quod corporis molestiae dolorem sequi cumque vero officiis, fuga saepe provident libero alias nisi!
              </span>
            }
            embeddedCard={{
              title: "مدیریت زمان",
              instructor: "دکتر سید دانیال معین آل داوود",
              rating: 4.3,
              studentCount: 325,
              thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80",
            }}
            reactions={mappedTopicReactions}
            replyCount={topicStats.replyCount}
            engagementCount={topicStats.engagementCount}
            onReply={() => handleReplySetup("topic_post", "Hoda Karimi")}
            className="bg-white rounded-[1.5rem]"
          />
        </section>

        <TopicReplyForm
          isOpen={activeReplyId === "topic_post"}
          onClose={() => setActiveReplyId(null)}
          onSubmit={handleTopicReply}
        />

        <section className="mt-12 space-y-6">
          <DiscussionHeader replyCount={topicStats.replyCount} />
          <div className="space-y-6">
            <AnimatePresence initial={false}>
              {comments.map((comment) => (
                <CommentNode
                  key={comment.id}
                  comment={comment}
                  onReply={handleReplySetup}
                  onLike={handleLikeComment}
                  activeReplyId={activeReplyId}
                  setActiveReplyId={setActiveReplyId}
                  onSubmitReply={handleSubmitReply}
                  onLoadMoreReplies={handleLoadMoreReplies}
                  showLoadMore={comment.id === "c3" && expandedC3Count === 0}
                />
              ))}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </div>
  )
}
