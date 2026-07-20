import { useState } from 'react';
import MoodInput from './components/MoodInput';
import EmotionDisplay from './components/EmotionDisplay';
import SongList from './components/SongList';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkVibe = async (text) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('https://vibecheck-tcoz.onrender.com/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Server responded with ' + response.status);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Could not reach VibeCheck. Is the Flask server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>VibeCheck</h1>
      <MoodInput onCheck={checkVibe} loading={loading} />

      {error && <p className="error">{error}</p>}

      {result && (
        <>
          <EmotionDisplay
            emotion={result.emotion}
            confidence={result.confidence}
          />
          <SongList tracks={result.tracks} />
        </>
      )}
    </div>
  );
}

export default App;