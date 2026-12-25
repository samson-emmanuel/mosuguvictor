export default function Player({ video, started, onStart }) {
  return (
    <div className="player">
      {started ? (
        <iframe
          key={video.id}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button onClick={onStart} aria-label={`Play ${video.title}`}>
          <img src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`} alt="" width="1280" height="720" />
          <span className="play-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
        </button>
      )}
    </div>
  )
}
