import Navbar from "../components/Navbar";
import TrackForm from "../components/TrackForm";

export default function Upload() {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <TrackForm />
      </div>
    </>
  );
}
