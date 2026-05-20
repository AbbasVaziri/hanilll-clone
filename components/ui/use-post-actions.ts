import { useState, useCallback } from "react"

interface UsePostActionsProps {
  initialLikes?: number
  initialDislikes?: number
  initialIsLiked?: boolean
  initialIsDisliked?: boolean
}

interface UsePostActionsReturn {
  likes: number
  dislikes: number
  isLiked: boolean
  isDisliked: boolean
  handleLike: () => void
  handleDislike: () => void
}

export function usePostActions({
  initialLikes = 0,
  initialDislikes = 0,
  initialIsLiked = false,
  initialIsDisliked = false,
}: UsePostActionsProps = {}): UsePostActionsReturn {
  const [likes, setLikes] = useState(initialLikes)
  const [dislikes, setDislikes] = useState(initialDislikes)
  const [isLiked, setIsLiked] = useState(initialIsLiked)
  const [isDisliked, setIsDisliked] = useState(initialIsDisliked)

  const handleLike = useCallback(() => {
    if (isLiked) {
      setLikes((prev) => prev - 1)
      setIsLiked(false)
    } else {
      setLikes((prev) => prev + 1)
      setIsLiked(true)
      if (isDisliked) {
        setDislikes((prev) => prev - 1)
        setIsDisliked(false)
      }
    }
  }, [isLiked, isDisliked])

  const handleDislike = useCallback(() => {
    if (isDisliked) {
      setDislikes((prev) => prev - 1)
      setIsDisliked(false)
    } else {
      setDislikes((prev) => prev + 1)
      setIsDisliked(true)
      if (isLiked) {
        setLikes((prev) => prev - 1)
        setIsLiked(false)
      }
    }
  }, [isLiked, isDisliked])

  return { likes, dislikes, isLiked, isDisliked, handleLike, handleDislike }
}
