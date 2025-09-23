export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

export interface ChatRequest {
  user_id: string;
  session_id: string;
  message: string;
  history?: ChatMessage[];
}

export interface ChatResponse {
  response: string;
  session_id: string;
  history: ChatMessage[];
  user_birth_info?: {
    birth_year: number;
    birth_month: number;
    birth_day: number;
    birth_hour: number;
    birth_minute: number;
    gender: string;
    lunar_calendar: boolean;
  };
}

export interface ApiError {
  detail: string;
  status_code: number;
}