import { useState } from 'react';

function MoodInput({ onCheck, loading }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!text.trim() || loading) return;
    onCheck(text);
  };

  return (
    <div className="mood-input">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="How are you feeling?"
        disabled={loading}
      />
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Checking...' : 'Check My Vibe'}
      </button>
    </div>
  );
}

export default MoodInput;