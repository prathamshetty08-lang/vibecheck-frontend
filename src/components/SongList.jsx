import SongCard from './SongCard';

function SongList({ tracks }) {
  if (!tracks || tracks.length === 0) return null;

  return (
    <div className="song-list">
      {tracks.map((track, i) => (
        <SongCard key={i} track={track} />
      ))}
    </div>
  );
}

export default SongList;