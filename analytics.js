/* 集馨診所 GA4：瀏覽器層級內部流量排除 */
(function () {
  'use strict';
  var id = 'G-41JZH0EK7W', key = 'jixin_analytics_internal_v1', internal = false;
  var url = new URL(location.href), mode = url.searchParams.get('internal');
  try {
    internal = localStorage.getItem(key) === '1';
    if (mode === '1') { internal = true; localStorage.setItem(key, '1'); }
    if (mode === '0') { internal = false; localStorage.removeItem(key); }
  } catch (e) { if (mode === '1') internal = true; if (mode === '0') internal = false; }
  if (mode === '1' || mode === '0') {
    url.searchParams.delete('internal');
    try { history.replaceState(history.state, '', url.href); } catch (e) {}
  }
  window['ga-disable-' + id] = internal;
  window.dataLayer = window.dataLayer || [];
  window.gtag = internal ? function () {} : function () { window.dataLayer.push(arguments); };
  if (!internal) {
    window.gtag('js', new Date());
    window.gtag('config', id);
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  if (mode === '1' || mode === '0') {
    document.addEventListener('DOMContentLoaded', function () {
      var note = document.createElement('div');
      note.setAttribute('role', 'status');
      note.textContent = internal ? '內部瀏覽模式：此頁不傳送 GA4 資料。' : '一般瀏覽模式：恢復 GA4 統計。';
      note.style.cssText = 'position:fixed;bottom:16px;left:16px;right:16px;max-width:420px;margin:auto;padding:12px 16px;background:#38584d;color:white;border-radius:8px;z-index:99999;font-size:14px;text-align:center;';
      document.body.appendChild(note);
      setTimeout(function () { note.remove(); }, 5000);
    });
  }
})();
