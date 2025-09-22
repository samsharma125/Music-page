import Link from "next/link";

export default function TrackTable({ tracks }) {
  return (
    <table className="min-w-full border border-gray-200 mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2 border">Title</th>
          <th className="px-4 py-2 border">Artist</th>
          <th className="px-4 py-2 border">Release Date</th>
          <th className="px-4 py-2 border">Status</th>
          <th className="px-4 py-2 border">Details</th>
        </tr>
      </thead>
      <tbody>
        {tracks.map((track) => (
          <tr key={track.id} className="hover:bg-gray-50">
            <td className="border px-4 py-2">{track.title}</td>
            <td className="border px-4 py-2">{track.artist}</td>
            <td className="border px-4 py-2">{track.releaseDate}</td>
            <td className="border px-4 py-2">{track.status}</td>
            <td className="border px-4 py-2 text-blue-600">
              <Link href={`/track/${track.id}`}>View</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
