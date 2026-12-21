const CACHE_NAME = 'alphatoolio-offline-mxxnb9yn';
const BASE = "/";
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/icon.svg",
  "/favicon.ico",
  "/logo.png",
  "/manifest.webmanifest",
  "/playground.html",
  "/assets/ar-CyECooce.js",
  "/assets/archive-CuVCIocX.js",
  "/assets/arrow-left-DJDedThN.js",
  "/assets/arrow-left-right-C95jCXuM.js",
  "/assets/arrow-up-B6Wu-fGP.js",
  "/assets/batch-m10-1-ui-DrCJ5O9X.js",
  "/assets/batch-m10-2-ui-CTH3pago.js",
  "/assets/batch-m14-1-ui-B47BzeuY.js",
  "/assets/batch-m3-1-ui-B1TfHUnO.js",
  "/assets/batch-m3-2-ui-KA5f52N4.js",
  "/assets/batch-m3-3-ui-B_BPa44H.js",
  "/assets/batch-m4-1-ui-C-5ICboD.js",
  "/assets/batch-m4-2-ui-CNRJxrFd.js",
  "/assets/batch-m4-3-ui-BKCUMAFP.js",
  "/assets/batch-m4-4-ui-DjPqPsdf.js",
  "/assets/batch-m4-5-ui-z5etfrva.js",
  "/assets/batch-m5-1-ui-CkNxjMRd.js",
  "/assets/batch-m5-2-ui-a-BYSTUa5U.js",
  "/assets/batch-m5-2-ui-b-2_j13znI.js",
  "/assets/batch-m5-3-ui-CBJWmEOB.js",
  "/assets/batch-m5-4-ui-CMEaja6D.js",
  "/assets/batch-m5-5-ui-Bmsi86oX.js",
  "/assets/batch-m6-1-ui-BBzlDgix.js",
  "/assets/batch-m6-2-ui-BGLlfG6h.js",
  "/assets/batch-m6-3-ui-BH5biWw5.js",
  "/assets/batch-m7-1-ui-FMBejbb7.js",
  "/assets/batch-m7-2-ui-K_9y9nd3.js",
  "/assets/batch-m8-1-ui-CVdZEHay.js",
  "/assets/batch-m8-2-ui-CF64IFs5.js",
  "/assets/batch-m8-3-ui-CW6Ygamo.js",
  "/assets/batch-m9-1-ui-DPdVYso-.js",
  "/assets/batch-m9-2-ui-CNdQxiaa.js",
  "/assets/batch-m9-3-ui-CZtL75dR.js",
  "/assets/batch-m9-4-ui-BnOTw7pb.js",
  "/assets/bho-ChUhbJs7.js",
  "/assets/bn-C2LB6fQK.js",
  "/assets/browser-BINKeTZl.js",
  "/assets/browser-vDQpLLSj.js",
  "/assets/calendar-CsvojCpa.js",
  "/assets/camera-CI4d2_uG.js",
  "/assets/ChangelogPage-BOHhURNd.js",
  "/assets/check-Dg0f0XE9.js",
  "/assets/chevron-down-DWSZSI7I.js",
  "/assets/chevron-right-aIqlqD_N.js",
  "/assets/circle-check-dJfLfLdF.js",
  "/assets/CommandPaletteDialog-CCMmBCHF.js",
  "/assets/ContactPage-C-cOlF0L.js",
  "/assets/copy-CaqOnVeT.js",
  "/assets/create-L9dyCRzL.js",
  "/assets/crop-2_IpbYvy.js",
  "/assets/de-D51anDjS.js",
  "/assets/dev-utilities-Deq_Wg9A.js",
  "/assets/eraser-2Se0jgq-.js",
  "/assets/es-DpsXNX9H.js",
  "/assets/eye-off-C-k6Gm_P.js",
  "/assets/FavoritesPage-BkCVepXZ.js",
  "/assets/file-plus-corner-c4DlRVqY.js",
  "/assets/file-plus-NZTPeUpb.js",
  "/assets/file-search-DEvSD7Zx.js",
  "/assets/fr-2YJo66cY.js",
  "/assets/full.esm-C7nO-3Vc.js",
  "/assets/hi-CX_ghIhc.js",
  "/assets/id-DJQgr5bQ.js",
  "/assets/image-plus-Cq1dPNMz.js",
  "/assets/index-C5-JUD7j.css",
  "/assets/index-DMQTJy3b.js",
  "/assets/index-s4v2giKQ.js",
  "/assets/IndexedDBBackend-BbyfTq2H.js",
  "/assets/info-iS6k7L3F.js",
  "/assets/ja-CHEt6PbW.js",
  "/assets/jetbrains-mono-cyrillic-wght-normal-D73BlboJ.woff2",
  "/assets/jetbrains-mono-greek-wght-normal-Bw9x6K1M.woff2",
  "/assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2",
  "/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2",
  "/assets/jetbrains-mono-vietnamese-wght-normal-Bt-aOZkq.woff2",
  "/assets/js-yaml-DTurfdWx.js",
  "/assets/KaTeX_AMS-Regular-BQhdFMY1.woff2",
  "/assets/KaTeX_AMS-Regular-DMm9YOAa.woff",
  "/assets/KaTeX_AMS-Regular-DRggAlZN.ttf",
  "/assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf",
  "/assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff",
  "/assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2",
  "/assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff",
  "/assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2",
  "/assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf",
  "/assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf",
  "/assets/KaTeX_Fraktur-Bold-BsDP51OF.woff",
  "/assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2",
  "/assets/KaTeX_Fraktur-Regular-CB_wures.ttf",
  "/assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2",
  "/assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff",
  "/assets/KaTeX_Main-Bold-Cx986IdX.woff2",
  "/assets/KaTeX_Main-Bold-Jm3AIy58.woff",
  "/assets/KaTeX_Main-Bold-waoOVXN0.ttf",
  "/assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2",
  "/assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf",
  "/assets/KaTeX_Main-BoldItalic-SpSLRI95.woff",
  "/assets/KaTeX_Main-Italic-3WenGoN9.ttf",
  "/assets/KaTeX_Main-Italic-BMLOBm91.woff",
  "/assets/KaTeX_Main-Italic-NWA7e6Wa.woff2",
  "/assets/KaTeX_Main-Regular-B22Nviop.woff2",
  "/assets/KaTeX_Main-Regular-Dr94JaBh.woff",
  "/assets/KaTeX_Main-Regular-ypZvNtVU.ttf",
  "/assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf",
  "/assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2",
  "/assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff",
  "/assets/KaTeX_Math-Italic-DA0__PXp.woff",
  "/assets/KaTeX_Math-Italic-flOr_0UB.ttf",
  "/assets/KaTeX_Math-Italic-t53AETM-.woff2",
  "/assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf",
  "/assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2",
  "/assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff",
  "/assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2",
  "/assets/KaTeX_SansSerif-Italic-DN2j7dab.woff",
  "/assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf",
  "/assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf",
  "/assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff",
  "/assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2",
  "/assets/KaTeX_Script-Regular-C5JkGWo-.ttf",
  "/assets/KaTeX_Script-Regular-D3wIWfF6.woff2",
  "/assets/KaTeX_Script-Regular-D5yQViql.woff",
  "/assets/KaTeX_Size1-Regular-C195tn64.woff",
  "/assets/KaTeX_Size1-Regular-Dbsnue_I.ttf",
  "/assets/KaTeX_Size1-Regular-mCD8mA8B.woff2",
  "/assets/KaTeX_Size2-Regular-B7gKUWhC.ttf",
  "/assets/KaTeX_Size2-Regular-Dy4dx90m.woff2",
  "/assets/KaTeX_Size2-Regular-oD1tc_U0.woff",
  "/assets/KaTeX_Size3-Regular-CTq5MqoE.woff",
  "/assets/KaTeX_Size3-Regular-DgpXs0kz.ttf",
  "/assets/KaTeX_Size4-Regular-BF-4gkZK.woff",
  "/assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2",
  "/assets/KaTeX_Size4-Regular-DWFBv043.ttf",
  "/assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff",
  "/assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2",
  "/assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf",
  "/assets/key-round-BlGTvgGh.js",
  "/assets/kn-BU5Cu_YQ.js",
  "/assets/ko-s-XwWlty.js",
  "/assets/LatexEditorTool-DuVf-DgA.js",
  "/assets/line-RxCT-1-A.js",
  "/assets/loader-circle-xpZ4g-UT.js",
  "/assets/lock-open-Ml8-o_31.js",
  "/assets/m9-1-shared-Cw5SiH_N.js",
  "/assets/mai-aLYjOeKw.js",
  "/assets/markdown-latex-BJKviDzt.js",
  "/assets/markdown-latex-C-EwFotM.css",
  "/assets/marked.esm-B3wrdnkC.js",
  "/assets/math-calculators-JdBVhHQv.js",
  "/assets/maximize-2-CJ01VX2_.js",
  "/assets/monitor-yGmEb1FR.js",
  "/assets/nl-Fc0EvXy9.js",
  "/assets/NotFoundPage-yoYx9hGD.js",
  "/assets/noto-sans-cyrillic-ext-wght-normal-DSNfmdVt.woff2",
  "/assets/noto-sans-cyrillic-wght-normal-B2hlT84T.woff2",
  "/assets/noto-sans-devanagari-wght-normal-Cv-Vwajv.woff2",
  "/assets/noto-sans-greek-ext-wght-normal-12T8GTDR.woff2",
  "/assets/noto-sans-greek-wght-normal-Ymb6dZNd.woff2",
  "/assets/noto-sans-latin-ext-wght-normal-W1qJv59z.woff2",
  "/assets/noto-sans-latin-wght-normal-BYSzYMf3.woff2",
  "/assets/noto-sans-vietnamese-wght-normal-DLTJy58D.woff2",
  "/assets/package-CMgiH8YQ.js",
  "/assets/papaparse.min-BIMqwDeJ.js",
  "/assets/pause-BsYtriI6.js",
  "/assets/pdf-M7pK-yKK.js",
  "/assets/PDFButton-RCVAVUMp.js",
  "/assets/PipelinesPage-D-7kiay9.js",
  "/assets/pl--aflL3CR.js",
  "/assets/play-qZMYVB3L.js",
  "/assets/plus-B5UQgn6t.js",
  "/assets/PrivacyPage-Bt6taq6G.js",
  "/assets/pt-DVxKbwVD.js",
  "/assets/purify.es-OCMfzXPk.js",
  "/assets/RecentPage-Dbp8Gtbm.js",
  "/assets/refresh-cw-wmmvm4cJ.js",
  "/assets/rotate-ccw-qMaZbT2l.js",
  "/assets/rotate-cw-DY06fMDr.js",
  "/assets/ru-DzAue0Ts.js",
  "/assets/scissors-DVA5ySns.js",
  "/assets/SettingsPage-pd9PcJ1Z.js",
  "/assets/shield-exclamation-point-BUz3JNhO.js",
  "/assets/shuffle-uaa9MKRi.js",
  "/assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2",
  "/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2",
  "/assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2",
  "/assets/spreadsheet-pdf-DrEXhnd3.js",
  "/assets/SpreadsheetToPdfTool-C00rv8w6.js",
  "/assets/square-axis-dashed-vertical-BCPVKX_P.js",
  "/assets/square-C6hZI54B.js",
  "/assets/ta-BnuBFdcG.js",
  "/assets/te--FiHv3KA.js",
  "/assets/terminal-DcFgHYCO.js",
  "/assets/trash-D5wQHcfe.js",
  "/assets/triangle-exclamation-point-D1igFome.js",
  "/assets/undo-2-CBivJLmm.js",
  "/assets/UniversalFileDialog-VwjursEp.js",
  "/assets/upload-DqN5HsHM.js",
  "/assets/UPNG-nv_Ue0vS.js",
  "/assets/ur-CxPqo42U.js",
  "/assets/vi-mNQ8Orm9.js",
  "/assets/volume-x-mDDh2UZJ.js",
  "/assets/word-BF5PqI4i.js",
  "/assets/XMLParser-BtFrEwIN.js",
  "/assets/zh-D6uL-C5z.js",
  "/assets/zoom-out-CQRGpUxv.js",
  "/assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "/assets/_commonjsHelpers-D6-XlEtG.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isStatic =
    url.pathname.startsWith(BASE + 'assets/') ||
    url.pathname.startsWith(BASE + 'pdfjs/') ||
    url.pathname.startsWith(BASE + 'tex/') ||
    url.pathname.startsWith(BASE + 'icons/') ||
    url.pathname === BASE + 'playground.html' ||
    url.pathname === BASE + 'icon.svg' ||
    url.pathname === BASE + 'favicon.ico' ||
    url.pathname === BASE + 'logo.png' ||
    url.pathname === BASE + 'og.png' ||
    url.pathname === BASE + 'manifest.webmanifest';

  if (isStatic) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        const shell = await caches.match(BASE + 'index.html');
        return shell || Response.error();
      })
  );
});
