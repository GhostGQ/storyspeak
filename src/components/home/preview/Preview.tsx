'use client';

import {useState} from 'react';
import styles from './Preview.module.css';
import Link from 'next/link';

interface Message {
  text: string;
  isUser: boolean;
}

const Preview = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "You're at a busy airport and can't find your gate. A friendly staff member approaches you. What do you say?",
      isUser: false,
    },
  ]);
  const [showOptions, setShowOptions] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showRestart, setShowRestart] = useState(false);

  const replyOptions = [
    'Excuse me, could you help me find Gate 12?',
    "I'm lost. Where is my gate?",
    'Hi! I need directions to the international terminal.',
  ];

  const handleReplyClick = (selectedReply: string) => {
    // Add user message
    setMessages(prev => [...prev, {text: selectedReply, isUser: true}]);
    setShowOptions(false);
    setIsProcessing(true);

    // Add AI response after delay
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          text: "Perfect! Gate 12 is in Terminal B. Go straight, take the escalator up, and it's on your right. Your flight boards in 30 minutes. Have a great trip! ✈️",
          isUser: false,
        },
      ]);
      setIsProcessing(false);

      // Show restart button after another delay
      setTimeout(() => {
        setShowRestart(true);
      }, 500);
    }, 1000);
  };

  return (
    <section className='section' id='preview'>
      <div className='section-header'>
        <h2>Try It Now</h2>
        <p>Click any response to see how the story unfolds</p>
      </div>
      <div className={styles.previewContainer}>
        <div className={styles.chatPreview}>
          {messages.map((message, index) => (
            <div
              key={index}
              className={`${styles.previewMessage} ${
                message.isUser ? '' : styles.ai
              }`}
              style={
                message.isUser
                  ? {
                      background: '#000000',
                      color: '#FFFFFF',
                      marginLeft: '48px',
                      marginRight: '0',
                    }
                  : {}
              }
            >
              {message.text}
            </div>
          ))}
        </div>

        {showOptions && (
          <div
            className={styles.replyOptions}
            style={{
              opacity: isProcessing ? '0.5' : '1',
              pointerEvents: isProcessing ? 'none' : 'auto',
            }}
          >
            {replyOptions.map((option, index) => (
              <div
                key={index}
                className={styles.replyOption}
                onClick={() => handleReplyClick(option)}
              >
                {option}
              </div>
            ))}
          </div>
        )}

        {showRestart && (
          <Link
            href='#start'
            className='btn-primary'
            style={{marginTop: '16px'}}
          >
            Try Another Story →
          </Link>
        )}
      </div>
    </section>
  );
};

export default Preview;
