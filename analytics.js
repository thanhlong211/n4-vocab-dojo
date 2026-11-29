// Cấu hình Google Analytics 4 (GA4) cho N4 Vocab Dojo
// Hướng dẫn: Tạo Property tại https://analytics.google.com và dán Measurement ID vào dưới đây (VD: 'G-ABC123XYZ0')
const GA_MEASUREMENT_ID = 'G-EFS2LKFVVM';

(function initAnalytics() {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  const hasValidId = typeof GA_MEASUREMENT_ID === 'string' && /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID.trim());
  if (hasValidId) {
    const id = GA_MEASUREMENT_ID.trim();
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);

    gtag('js', new Date());
    gtag('config', id, {
      anonymize_ip: true,
      send_page_view: true
    });
  }

  // Hàm ghi nhận sự kiện học tập (an toàn cả khi chưa điền mã GA4 hoặc đang chạy offline)
  window.trackEvent = function trackEvent(eventName, params = {}) {
    if (!hasValidId || typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', eventName, params);
    } catch (_) {}
  };
})();
