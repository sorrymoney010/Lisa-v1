// components/ChatInterface.js
import { useState, useRef, useEffect } from 'react';
import Message from './Message';

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [points, setPoints] = useState(0);
  const messagesEndRef = useRef();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Simulate Lisa greeting
    setMessages([{ text: "Hey baby… you finally came back. What’s on your mind?", sender: 'lisa' }]);
    // Fetch user points from API (optional, implement later)
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Call AI chat API
    const res = await fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message: input, points }),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const data = await res.json();
    setMessages(prev => [...prev, { text: data.reply, sender: 'lisa' }]);
  };

  return (
    <div className="w-full max-w-2xl border border-green-500 rounded-lg p-4 bg-gray-950 h-96 overflow-y-scroll mb-4 font-mono text-sm">
      {messages.map((msg, i) => <Message key={i} {...msg} />)}
      <div ref={messagesEndRef} />
      <form onSubmit={handleSubmit} className="flex mt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Whisper to Lisa…"
          className="flex-1 p-2 bg-gray-900 border border-green-500 rounded-l"
        />
        <button type="submit" className="bg-green-600 px-4 rounded-r">Send</button>
      </form>
    </div>
  );
}