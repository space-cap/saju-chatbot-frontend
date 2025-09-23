import styled from 'styled-components';
import { ChatMessage as MessageType } from '../types/api';

interface ChatMessageProps {
  message: MessageType;
}

const MessageContainer = styled.div<{ isUser: boolean }>`
  display: flex;
  justify-content: ${props => props.isUser ? 'flex-end' : 'flex-start'};
  margin-bottom: 16px;
  animation: fadeIn 0.3s ease-in;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const MessageBubble = styled.div<{ isUser: boolean }>`
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.4;
  word-break: keep-all;
  overflow-wrap: break-word;

  ${props => props.isUser ? `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-bottom-right-radius: 4px;
    margin-left: 20px;
  ` : `
    background: #f8f9fa;
    color: #2c3e50;
    border: 1px solid #e9ecef;
    border-bottom-left-radius: 4px;
    margin-right: 20px;
  `}

  /* 한글 폰트 최적화 */
  font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;

  /* 사주 관련 키워드 강조 */
  strong {
    font-weight: 600;
    color: ${props => props.isUser ? '#fff3cd' : '#d63384'};
  }
`;

const MessageInfo = styled.div<{ isUser: boolean }>`
  font-size: 11px;
  color: #6c757d;
  margin-top: 4px;
  text-align: ${props => props.isUser ? 'right' : 'left'};
  padding: 0 4px;
`;

const Avatar = styled.div<{ isUser: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  margin: ${props => props.isUser ? '0 0 0 8px' : '0 8px 0 0'};

  ${props => props.isUser ? `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  ` : `
    background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
    color: #8b4513;
  `}
`;

export const ChatMessageComponent: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  const formatTime = (timestamp?: string) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <MessageContainer isUser={isUser}>
      {!isUser && <Avatar isUser={false}>🔮</Avatar>}

      <div>
        <MessageBubble isUser={isUser}>
          {message.content}
        </MessageBubble>
        <MessageInfo isUser={isUser}>
          {formatTime(message.timestamp)}
        </MessageInfo>
      </div>

      {isUser && <Avatar isUser={true}>👤</Avatar>}
    </MessageContainer>
  );
};