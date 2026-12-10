// src/components/Wallpaper.jsx — desktop wallpaper (blue sky, clouds, rolling hills)
import { memo } from "react";
import wallpaper from "../assets/wallpaper.webp";

function Wallpaper() {
  return (
    <img
      src={wallpaper}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      fetchPriority="high"
      style={{
        position:       "absolute",
        inset:          0,
        width:          "100%",
        height:         "100%",
        objectFit:      "cover",
        objectPosition: "center bottom",
        imageRendering: "auto",
        background:     "linear-gradient(#2a72ec, #8cc4fa)", // shows while the image loads
        userSelect:     "none",
      }}
    />
  );
}

export default memo(Wallpaper);
