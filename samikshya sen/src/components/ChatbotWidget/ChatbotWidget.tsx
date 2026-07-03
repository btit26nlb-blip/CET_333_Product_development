import { useState } from 'react';
import { MessageSquare, Send, X, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './ChatbotWidget.module.css';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      text: 'Hi there! 👋 How can I help you today? Ask me about our AI services, products, or anything else!',
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = () => {
    if (!message.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: message.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setMessage('');
    setIsLoading(true);

    (async () => {
      try {
        const response = await fetch('http://localhost:4000/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userMsg.text }),
        });

          let botText = "I apologize, but I could not generate a response.";
          if (!response.ok) {
            try {
              const errData = await response.json();
              botText = errData.message || botText;
            } catch (e) {
              // ignore parse error
            }
          } else {
            const json = await response.json();
            botText = json.reply || botText;
          }

          const botMsg: Message = {
            id: Date.now().toString(),
            type: 'bot',
            text: botText,
            timestamp: new Date(),
          };

        setMessages((prev) => [...prev, botMsg]);
      } catch (error) {
        console.error('Chat error:', error);
        const errorMsg: Message = {
          id: Date.now().toString(),
          type: 'bot',
          text: "Sorry, I'm having trouble connecting. Please try again.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        setIsLoading(false);
      }
    })();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={styles.widget}>
      {open ? (
        <motion.div
          className={styles.drawer}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.header}>
            <div className={styles.headerContent}>
              <div className={styles.title}>💬 Adera AI Chat</div>
              <div className={styles.subtitle}>Instant support available</div>
            </div>
            <motion.button
              onClick={() => setOpen(false)}
              className={styles.iconButton}
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={18} />
            </motion.button>
          </div>

          <div className={styles.history}>
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                className={`${styles.messageWrapper} ${styles[msg.type]}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={styles.message}>
                  <p>{msg.text}</p>
                </div>
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                className={`${styles.messageWrapper} ${styles.bot}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className={`${styles.message} ${styles.loadingMessage}`}>
                  <span className={styles.typingDot}></span>
                  <span className={styles.typingDot}></span>
                  <span className={styles.typingDot}></span>
                </div>
              </motion.div>
            )}
          </div>

          <div className={styles.inputRow}>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your question..."
              disabled={isLoading}
              maxLength={500}
            />
            <motion.button
              onClick={sendMessage}
              className={styles.sendButton}
              disabled={isLoading || !message.trim()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isLoading ? (
                <Loader size={18} className={styles.loadingIcon} />
              ) : (
                <Send size={18} />
              )}
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.button
          className={styles.openButton}
          onClick={() => setOpen(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <MessageSquare size={20} />
          <span>Chat</span>
        </motion.button>
      )}
    </div>
  );
}
