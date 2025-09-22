import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TrackTable from "../components/TrackTable";

export default function Dashboard() {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetch("/api/tracks")
      .then((res) => res.json())
      .then((data) => setTracks(data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <TrackTable tracks={tracks} />
      </div>
    </>
  );
}
