export interface Message {
  _id: string;
  title: string;
  content: string;
  createDateTime: number;
  status: "active" | "inactive";
  priority?: "low" | "medium" | "high";
  targetAudience?: "all" | "students" | "instructors";
}

// New interface to match the actual API response
export interface ApiMessage {
  _id: string;
  type: string;
  messageType: string;
  title: string;
  description: string;
  targetingType: string;
  roles: string[];
  targetUsers: string[];
  createdBy: string;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface MessagesResponse {
  status: string;
  data: {
    messages: Message[];
    totalCount: number;
  };
}

// New interface for the actual API response
export interface ApiMessagesResponse {
  status: string;
  total: number;
  totalPages: number;
  results: number;
  data: {
    messages: ApiMessage[];
  };
}
