// MediaDisplay.jsx
// Shared component for displaying multimedia content (images, videos, audio)

export default function MediaDisplay({ multimedia, className = "" }) {
  if (!multimedia) return null;

  const isImage = multimedia.endsWith(".jpg") || multimedia.endsWith(".png") || multimedia.endsWith(".jpeg") || multimedia.endsWith(".gif");
  const isVideo = multimedia.endsWith(".mp4") || multimedia.endsWith(".webm");
  const isAudio = multimedia.endsWith(".mp3") || multimedia.endsWith(".wav");

  return (
    <div className={`my-6 flex justify-center ${className}`}>
      {isImage && (
        <img
          src={`/images/${multimedia}`}
          alt="Multimedia"
          className="h-38 md:h-68 rounded-lg shadow"
        />
      )}
      {isVideo && (
        <video controls className="h-38 md:h-68 rounded-lg shadow">
          <source src={`/videos/${multimedia}`} type={`video/${multimedia.split('.').pop()}`} />
        </video>
      )}
      {isAudio && (
        <audio controls className="w-full">
          <source src={`/audios/${multimedia}`} type={`audio/${multimedia.endsWith('.mp3') ? 'mpeg' : 'wav'}`} />
        </audio>
      )}
    </div>
  );
}
