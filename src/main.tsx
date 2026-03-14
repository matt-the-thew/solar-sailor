import React from "react";
import ReactDOM from "react-dom/client";
import "./globals.css";
import Map from "./Map";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <div data-tauri-drag-region className="w-screen h-screen">
      <Map />
    </div>
  </React.StrictMode>,
);
