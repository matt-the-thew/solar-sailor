import "./styles/solar.css";

export default function Map() {
  return (
    <div
      data-tauri-drag-region
      className="w-full h-full bg-[#D0CCCB] flex items-center justify-center"
    >
      <ol>
        <li className="sun"></li>
        <li className="mercury"></li>
        <li className="venus"></li>
        <li className="earth"></li>
        <li className="mars"></li>
        <li className="jupiter"></li>
        <li className="saturn"></li>
        <li className="uranus"></li>
        <li className="neptune"></li>
      </ol>
    </div>
  );
}
