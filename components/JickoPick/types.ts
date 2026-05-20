export type BadgeVariant = "author" | "mentor" | "course-mentor" | "admin"

export interface UserBadge {
  text: string
  variant: BadgeVariant
}

export interface CommentData {
  id: string
  avatar: string
  username: string
  badge?: UserBadge
  timestamp: string
  body: string
  likeCount: number
  isLiked?: boolean
  isSpecial?: boolean
  replyTo?: string
  replies?: CommentData[]
}
