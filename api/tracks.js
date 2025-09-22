let tracks = [
  { id: 1, title: "Song One", artist: "Artist A", releaseDate: "2025-09-01", genre: "Pop", status: "Published" },
  { id: 2, title: "Song Two", artist: "Artist B", releaseDate: "2025-09-05", genre: "Rock", status: "Draft" }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(tracks);
  } else if (req.method === "POST") {
    const newTrack = { ...req.body, id: tracks.length + 1, status: "Draft" };
    tracks.push(newTrack);
    res.status(201).json(newTrack);
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
