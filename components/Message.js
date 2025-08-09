// components/Message.js
export default function Message({ text, sender }) {
  const isLisa = sender === 'lisa';
  return (
    <div
      className={`mb-2 p-2 rounded ${
        isLisa ? 'bg-green-700 text-black self-start' : 'bg-gray-800 text-green-300 self-end'
      } max-w-[80%]`}
      style={{ alignSelf: isLisa ? 'flex-start' : 'flex-end' }}
    >
      {text}
    </div>
  );
}