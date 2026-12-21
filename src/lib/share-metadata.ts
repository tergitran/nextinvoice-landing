import type { Metadata } from "next";

const image = {
  url: "/fintra-share.png",
  width: 1640,
  height: 720,
  type: "image/png",
  alt: "Fintra – Đồng bộ và quản lý hóa đơn điện tử",
};

export const shareMetadata = {
  openGraph: {
    siteName: "Fintra",
    locale: "vi_VN",
    type: "website",
    images: [image],
  },
  twitter: { card: "summary_large_image", images: [image] },
} satisfies Metadata;
