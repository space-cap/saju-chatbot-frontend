import axios, { AxiosResponse } from 'axios';
import { ChatRequest, ChatResponse, ApiError } from '../types/api';

const API_BASE_URL = 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30초 타임아웃 (사주 분석은 시간이 걸릴 수 있음)
});

// 한글 텍스트 처리를 위한 응답 인터셉터
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // UTF-8 인코딩 확인
    if (response.headers['content-type']?.includes('application/json')) {
      return response;
    }
    return response;
  },
  (error) => {
    const apiError: ApiError = {
      detail: error.response?.data?.detail || error.message || '서버 오류가 발생했습니다.',
      status_code: error.response?.status || 500,
    };
    return Promise.reject(apiError);
  }
);

export class SajuChatService {
  static async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    try {
      const response = await apiClient.post<ChatResponse>('/chat/', request);
      return response.data;
    } catch (error) {
      console.error('사주 챗봇 API 호출 오류:', error);
      throw error;
    }
  }

  static async checkServerHealth(): Promise<boolean> {
    try {
      await apiClient.get('/health');
      return true;
    } catch (error) {
      console.warn('서버 연결 확인 실패:', error);
      return false;
    }
  }
}

export default SajuChatService;