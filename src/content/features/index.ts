import { dongBoHoaDon } from "./dong-bo-hoa-don";
import { kiemTraMaSoThue } from "./kiem-tra-ma-so-thue";
import { quanLyNhieuMaSoThue } from "./quan-ly-nhieu-ma-so-thue";
import { taiHoaDonGoc } from "./tai-hoa-don-goc";
import type { FeaturePage } from "./types";
import { xuatBangKeExcel } from "./xuat-bang-ke-excel";

export type { FeatureBlock, FeatureList, FeaturePage, Screenshot } from "./types";

/** Order here is the order in the menu, footer and home page. */
export const FEATURES: FeaturePage[] = [
  dongBoHoaDon,
  taiHoaDonGoc,
  xuatBangKeExcel,
  kiemTraMaSoThue,
  quanLyNhieuMaSoThue,
];

export const featureHref = (slug: string) => `/tinh-nang/${slug}`;

export function getFeature(slug: string): FeaturePage | undefined {
  return FEATURES.find((feature) => feature.slug === slug);
}
