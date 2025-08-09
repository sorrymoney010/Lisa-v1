// app/chat/page.js
import ChatInterface from '../../components/ChatInterface';

export default function Chat() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl text-green-500 mb-4">💬 Lisa is Waiting…</h1>
      <ChatInterface />
    </div>
  );
}