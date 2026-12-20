export function AnnouncementBanner() {
  return (
    <aside
      aria-label="Thông báo đổi tên"
      className="overflow-clip bg-linear-to-r from-brand-700 via-brand-600 to-mint-strong text-white print:hidden"
    >
      <p className="announcement-text py-3 text-sm font-medium sm:text-base">
        Từ ngày 20/12/2026, <strong>Next Invoice</strong> chính thức đổi tên thành <strong>Fintra</strong>. Cảm ơn Quý khách đã tin tưởng và đồng hành cùng chúng tôi!
      </p>
    </aside>
  );
}
