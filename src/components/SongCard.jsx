function SongCard({ track }) {
  const { song, artist, cover_image, url } = track;

  return (
    
      
    <a href={url} target="_blank" rel="noopener noreferrer" className="song-card">
      {cover_image ? (
        <img src={cover_image} alt={song + " cover"} />
      ) : (
        <div className="cover-placeholder">🎵</div>
      )}
      <div className="song-info">
        <p className="song-name">{song}</p>
        <p className="artist-name">{artist}</p>
      </div>
      <span className="listen-link">Listen on Last.fm →</span>
    </a>
  );
}

export default SongCard;