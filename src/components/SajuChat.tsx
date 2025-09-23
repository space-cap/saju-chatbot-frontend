import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { ChatMessageComponent } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { type ChatMessage, type ChatResponse } from '../types/api';
import SajuChatService from '../services/api';

const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ChatTitle = styled.h1`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
`;

const ChatSubtitle = styled.p`
  margin: 8px 0 0 0;
  font-size: 14px;
  opacity: 0.9;
  font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #f8f9fa;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f3f4;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c8cd;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8b2b9;
  }
`;

const WelcomeMessage = styled.div`
  text-align: center;
  color: #6c757d;
  padding: 40px 20px;

  h3 {
    color: #495057;
    margin-bottom: 16px;
    font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
  }

  p {
    margin: 8px 0;
    font-size: 14px;
    line-height: 1.6;
    font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
  }

  .examples {
    margin-top: 24px;
    text-align: left;
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;

    .example-item {
      background: white;
      padding: 12px 16px;
      margin: 8px 0;
      border-radius: 8px;
      border-left: 4px solid #667eea;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s ease;

      &:hover {
        background: #f0f0f0;
        transform: translateX(4px);
      }
    }
  }
`;

const LoadingIndicator = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;

  .dots {
    display: flex;
    gap: 4px;

    span {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #667eea;
      animation: bounce 1.4s ease-in-out infinite both;

      &:nth-child(1) { animation-delay: -0.32s; }
      &:nth-child(2) { animation-delay: -0.16s; }
      &:nth-child(3) { animation-delay: 0s; }
    }
  }

  @keyframes bounce {
    0%, 80%, 100% {
      transform: scale(0);
    } 40% {
      transform: scale(1);
    }
  }
`;

const ErrorMessage = styled.div`
  background: #f8d7da;
  color: #721c24;
  padding: 12px 16px;
  margin: 16px;
  border-radius: 8px;
  border: 1px solid #f5c6cb;
  font-size: 14px;
  text-align: center;
`;

const ConnectionStatus = styled.div<{ connected: boolean }>`
  padding: 8px 16px;
  background: ${props => props.connected ? '#d4edda' : '#f8d7da'};
  color: ${props => props.connected ? '#155724' : '#721c24'};
  font-size: 12px;
  text-align: center;
  border-bottom: 1px solid ${props => props.connected ? '#c3e6cb' : '#f5c6cb'};
`;

export const SajuChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const [userId] = useState(() => `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const [serverConnected, setServerConnected] = useState<boolean | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    checkServerConnection();
  }, []);

  const checkServerConnection = async () => {
    try {
      const connected = await SajuChatService.checkServerHealth();
      setServerConnected(connected);
    } catch (error) {
      setServerConnected(false);
    }
  };

  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: messageContent,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response: ChatResponse = await SajuChatService.sendMessage({
        user_id: userId,
        session_id: sessionId,
        message: messageContent,
        history: messages,
      });

      // full_history에서 사용자에게 표시할 메시지들만 필터링
      const displayableMessages = response.full_history.filter((msg: any) => {
        // user 또는 assistant 역할이면서 content가 비어있지 않은 메시지만 표시
        return (msg.role === 'user' || msg.role === 'assistant') &&
               msg.content &&
               msg.content.trim() !== '';
      });

      // 현재 화면에 표시된 메시지 수와 비교하여 새로운 메시지들만 추출
      const currentMessageCount = messages.length + 1; // 방금 추가한 사용자 메시지 포함
      const newMessages = displayableMessages.slice(currentMessageCount);

      // timestamp가 없는 메시지들에 timestamp 추가
      const messagesWithTimestamp = newMessages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
        timestamp: msg.timestamp || new Date().toISOString(),
      }));

      setMessages(prev => [...prev, ...messagesWithTimestamp]);

    } catch (error: any) {
      console.error('메시지 전송 오류:', error);
      setError(error.detail || '메시지 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleClick = (example: string) => {
    handleSendMessage(example);
  };

  const exampleQuestions = [
    "안녕하세요! 사주를 봐주세요.",
    "1990년 5월 15일 오후 2시에 태어났어요.",
    "제 운세가 어떤가요?",
    "올해 연애운은 어떨까요?",
  ];

  return (
    <ChatContainer>
      <ChatHeader>
        <ChatTitle>🔮 사주 운세 챗봇</ChatTitle>
        <ChatSubtitle>당신의 사주를 분석하고 운세를 알려드립니다</ChatSubtitle>
      </ChatHeader>

      {serverConnected !== null && (
        <ConnectionStatus connected={serverConnected}>
          {serverConnected ? '✅ 서버 연결됨' : '❌ 서버 연결 실패 - localhost:8000이 실행 중인지 확인해주세요'}
        </ConnectionStatus>
      )}

      <MessagesContainer>
        {messages.length === 0 ? (
          <WelcomeMessage>
            <h3>🌟 사주 운세 상담에 오신 것을 환영합니다!</h3>
            <p>생년월일과 시간을 알려주시면 정확한 사주 분석을 해드립니다.</p>
            <p>아래 예시를 클릭하거나 직접 메시지를 입력해보세요:</p>

            <div className="examples">
              {exampleQuestions.map((example, index) => (
                <div
                  key={index}
                  className="example-item"
                  onClick={() => handleExampleClick(example)}
                >
                  💬 {example}
                </div>
              ))}
            </div>
          </WelcomeMessage>
        ) : (
          messages.map((message, index) => (
            <ChatMessageComponent key={index} message={message} />
          ))
        )}

        {isLoading && (
          <LoadingIndicator>
            <div className="dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </LoadingIndicator>
        )}

        {error && (
          <ErrorMessage>
            ⚠️ {error}
          </ErrorMessage>
        )}

        <div ref={messagesEndRef} />
      </MessagesContainer>

      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isLoading || serverConnected === false}
        placeholder={
          serverConnected === false
            ? "서버에 연결할 수 없습니다..."
            : isLoading
            ? "답변을 생성 중입니다..."
            : "사주에 대해 궁금한 점을 물어보세요..."
        }
      />
    </ChatContainer>
  );
};