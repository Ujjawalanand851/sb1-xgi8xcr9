export default function Transcript({ text, isInterim }) {
  if (!text) return null;

  return (
    <div
      className={`mt-4 p-3 rounded-lg glass-card border ${
        isInterim ? 'border-gray-600' : 'border-teal-500'
      }`}
      role="status"
      aria-live="polite"
    >
      <p className={`text-sm ${isInterim ? 'text-gray-400 italic' : 'text-gray-200'}`}>
        {isInterim ? 'Listening: ' : 'You said: '}
        {text}
      </p>
    </div>
  );
}
