"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Send } from "lucide-react"
import { PostCardAvatar } from "@/components/ui/post-card"

export function TopicReplyForm({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (text: string) => void
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          className="overflow-hidden bg-white border border-cyan-100 rounded-3xl p-4 shadow-md flex gap-4"
        >
          <PostCardAvatar
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80"
            fallback="ش"
            className="h-10 w-10 mt-1 shrink-0 rounded-2xl"
          />
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              const textarea = form.elements.namedItem("topicReplyText") as HTMLTextAreaElement
              if (!textarea.value.trim()) return
              onSubmit(textarea.value)
              textarea.value = ""
            }}
            className="flex-1 flex flex-col gap-3"
          >
            <div>
              <h3 className="text-xs font-bold text-cyan-700">افزودن گفتگوی جدید</h3>
              <p className="text-[10px] text-neutral-400 font-semibold mt-0.5">
                تجربت رو با هانیلی‌ها درمیون بذار...
              </p>
            </div>
            <textarea
              name="topicReplyText"
              placeholder="بنویسید..."
              className="w-full border border-neutral-100 rounded-2xl p-3 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none resize-none h-20 bg-neutral-50/30"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 text-xs font-bold text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-all"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-1.5 rounded-full text-xs font-bold transition-all shadow-md shadow-cyan-50"
              >
                <span>ارسال</span>
                <Send className="h-3 w-3 rotate-180" />
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
