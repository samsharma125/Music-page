
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";

export default function TrackDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [track, setTrack] = useState(null);

  useEffect(() => {
    if (id) {
      fetch("/api/tracks")
        .then((res) => res.json())
        .then((data) => {
          const t = data.find((track) => track.id === parseInt(id));
          setTrack(t);
        });
    }
  }, [id]);

  if (!track) return <div className="p-6">Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-md mx-auto bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-4">{track.title}</h1>
        <p><strong>Artist:</strong> {track.artist}</p>
        <p><strong>Release Date:</strong> {track.releaseDate}</p>
        <p><strong>Genre:</strong> {track.genre}</p>
        <p><strong>Status:</strong> {track.status}</p>
      </div>
    </>
  );
}
