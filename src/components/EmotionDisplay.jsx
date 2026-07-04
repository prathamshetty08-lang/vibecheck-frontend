function EmotionDisplay({ emotion, confidence }) {
  if (!emotion) return null;

  return (
    <div className="emotion-display">
      <h2>{emotion}</h2>
      <p>{(confidence * 100).toFixed(1)}% confident</p>
    </div>
  );
}

export default EmotionDisplay;