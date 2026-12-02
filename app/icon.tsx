import { ImageResponse } from "next/og";
import logo from "../public/logo-ons-heise-trots.png";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#050607",
      }}
    >
      <img
        src={logo.src}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "88% 24%",
        }}
      />
    </div>,
    { ...size },
  );
}
