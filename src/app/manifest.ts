import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fintra — Quản lý Hóa đơn Điện tử",
    short_name: "Fintra",
    description: "Tự động hóa đồng bộ & quản lý hóa đơn điện tử chuẩn Tổng cục Thuế",
    start_url: "/",
    display: "standalone",
    background_color: "#12123A",
    theme_color: "#5B3DF5",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
