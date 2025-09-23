import styled from 'styled-components';
import ReactMarkdown from 'react-markdown';
import { type ChatMessage as MessageType } from '../types/api';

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

  /* 마크다운 스타일링 */
  p {
    margin: 0 0 8px 0;
    &:last-child {
      margin-bottom: 0;
    }
  }

  h1, h2, h3, h4, h5, h6 {
    margin: 8px 0 4px 0;
    font-weight: 600;
    color: ${props => props.isUser ? '#fff3cd' : '#495057'};
  }

  ul, ol {
    margin: 8px 0;
    padding-left: 20px;
  }

  li {
    margin: 2px 0;
  }

  strong {
    font-weight: 600;
    color: ${props => props.isUser ? '#fff3cd' : '#d63384'};
  }

  em {
    font-style: italic;
    color: ${props => props.isUser ? '#e6f3ff' : '#6c757d'};
  }

  code {
    background: ${props => props.isUser ? 'rgba(255,255,255,0.2)' : '#f8f9fa'};
    padding: 2px 4px;
    border-radius: 3px;
    font-family: 'Courier New', monospace;
    font-size: 13px;
  }

  blockquote {
    border-left: 3px solid ${props => props.isUser ? '#fff3cd' : '#d63384'};
    margin: 8px 0;
    padding-left: 12px;
    font-style: italic;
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
          {isUser ? (
            message.content
          ) : (
            <ReactMarkdown>{message.content}</ReactMarkdown>
          )}
        </MessageBubble>
        <MessageInfo isUser={isUser}>
          {formatTime(message.timestamp)}
        </MessageInfo>
      </div>

      {isUser && <Avatar isUser={true}>👤</Avatar>}
    </MessageContainer>
  );
};