import React, { useState, type KeyboardEvent } from 'react';
import styled from 'styled-components';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const InputContainer = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px;
  background: white;
  border-top: 1px solid #e9ecef;
  border-radius: 0 0 12px 12px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
`;

const MessageInput = styled.textarea<{ disabled: boolean }>`
  flex: 1;
  min-height: 20px;
  max-height: 120px;
  padding: 12px 16px;
  border: 2px solid #e9ecef;
  border-radius: 20px;
  font-size: 14px;
  font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
  line-height: 1.4;
  resize: none;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  &::placeholder {
    color: #adb5bd;
    font-size: 13px;
  }

  ${props => props.disabled && `
    background-color: #f8f9fa;
    color: #6c757d;
    cursor: not-allowed;
  `}

  /* 한글 입력 최적화 */
  ime-mode: active;
  word-break: keep-all;
  overflow-wrap: break-word;
`;

const SendButton = styled.button<{ disabled: boolean }>`
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 22px;
  background: ${props => props.disabled ? '#adb5bd' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: white;
  font-size: 18px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  align-self: flex-end;

  &:hover:not(:disabled) {
    transform: scale(1.05);
    box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }
`;

const CharCounter = styled.div<{ isNearLimit: boolean }>`
  font-size: 11px;
  color: ${props => props.isNearLimit ? '#dc3545' : '#6c757d'};
  padding: 4px 8px;
  align-self: center;
  min-width: 40px;
  text-align: center;
`;

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = "사주에 대해 궁금한 점을 물어보세요..."
}) => {
  const [message, setMessage] = useState('');
  const MAX_LENGTH = 500;

  const handleSend = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !disabled) {
      onSendMessage(trimmedMessage);
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      if (e.shiftKey) {
        // Shift + Enter로 줄바꿈
        return;
      } else {
        e.preventDefault();
        handleSend();
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= MAX_LENGTH) {
      setMessage(value);
    }
  };

  const canSend = message.trim().length > 0 && !disabled;
  const isNearLimit = message.length > MAX_LENGTH * 0.8;

  return (
    <InputContainer>
      <MessageInput
        value={message}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder={disabled ? "처리 중입니다..." : placeholder}
        disabled={disabled}
        rows={1}
        style={{
          height: 'auto',
          minHeight: '44px',
        }}
        onInput={(e) => {
          const target = e.target as HTMLTextAreaElement;
          target.style.height = 'auto';
          target.style.height = Math.min(target.scrollHeight, 120) + 'px';
        }}
      />

      <CharCounter isNearLimit={isNearLimit}>
        {message.length}/{MAX_LENGTH}
      </CharCounter>

      <SendButton
        onClick={handleSend}
        disabled={!canSend}
        title={disabled ? "처리 중..." : "메시지 전송 (Enter)"}
      >
        {disabled ? '⏳' : '📤'}
      </SendButton>
    </InputContainer>
  );
};