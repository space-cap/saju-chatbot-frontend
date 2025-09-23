import axios, { type AxiosResponse } from 'axios';
import { type ChatRequest, type ChatResponse, type ApiError } from '../types/api';

// 개발 환경에서는 프록시 사용, 프로덕션에서는 직접 연결
const API_BASE_URL = import.meta.env.DEV ? '/api' : 'http://localhost:8000';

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
      // 프록시를 통해 docs 엔드포인트 확인
      await apiClient.get('/docs');
      return true;
    } catch (error: any) {
      // 서버가 응답했다면 (status_code가 있다면) 연결은 성공
      if (error.status_code) {
        return true;
      }
      // 네트워크 에러는 연결 실패
      console.warn('서버 연결 확인 실패:', error);
      return false;
    }
  }
}

export default SajuChatService;