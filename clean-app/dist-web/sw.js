const CACHE_NAME = 'alphatoolio-offline-mxuu9637';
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
  "/assets/archive-r88AZivA.js",
  "/assets/arrow-left-right-BJIjrR-l.js",
  "/assets/arrow-left-s--WHc-Y.js",
  "/assets/arrow-up-CC6j5q6x.js",
  "/assets/batch-m10-1-ui-CkNb9HYr.js",
  "/assets/batch-m10-2-ui-Dk-QjMfV.js",
  "/assets/batch-m14-1-ui-DD3c7z-6.js",
  "/assets/batch-m3-1-ui-_TQyFLZA.js",
  "/assets/batch-m3-2-ui-BsdpG7YG.js",
  "/assets/batch-m3-3-ui-B43zm0uf.js",
  "/assets/batch-m4-1-ui-De-V_rwJ.js",
  "/assets/batch-m4-2-ui-HfRl9-Du.js",
  "/assets/batch-m4-3-ui-ClAuIhlE.js",
  "/assets/batch-m4-4-ui-BzEA_7zP.js",
  "/assets/batch-m4-5-ui-U5NAxAUo.js",
  "/assets/batch-m5-1-ui-B7JJB956.js",
  "/assets/batch-m5-2-ui-a-DS_VbN7a.js",
  "/assets/batch-m5-2-ui-b-PDCtAEPy.js",
  "/assets/batch-m5-3-ui-APjbZDxp.js",
  "/assets/batch-m5-4-ui-CfRjcxG8.js",
  "/assets/batch-m5-5-ui-6qu5VbKf.js",
  "/assets/batch-m6-1-ui-Gluxh1II.js",
  "/assets/batch-m6-2-ui-NX6jePxM.js",
  "/assets/batch-m6-3-ui-jikKvaEK.js",
  "/assets/batch-m7-1-ui-D-4Xv4f4.js",
  "/assets/batch-m7-2-ui-T4VzuAfl.js",
  "/assets/batch-m8-1-ui-Dw_Ea94L.js",
  "/assets/batch-m8-2-ui-0_5wK7Wj.js",
  "/assets/batch-m8-3-ui-DSwnUXYm.js",
  "/assets/batch-m9-1-ui-Bizg9tsU.js",
  "/assets/batch-m9-2-ui-DBRgDH9S.js",
  "/assets/batch-m9-3-ui-DRYMz90Q.js",
  "/assets/batch-m9-4-ui-Djn8yh-U.js",
  "/assets/bho-ChUhbJs7.js",
  "/assets/bn-C2LB6fQK.js",
  "/assets/browser-BINKeTZl.js",
  "/assets/browser-vDQpLLSj.js",
  "/assets/calendar-CaA_7fNY.js",
  "/assets/camera-D6jvHEaP.js",
  "/assets/ChangelogPage-GKERwhXO.js",
  "/assets/check-CBgAjICf.js",
  "/assets/chevron-down-CcrcCoUW.js",
  "/assets/chevron-right-DP3IBGl0.js",
  "/assets/circle-check-DQdOIVgp.js",
  "/assets/CommandPaletteDialog-BYgMzhOI.js",
  "/assets/ContactPage-Cl7sCwzz.js",
  "/assets/copy-CyjpTPAt.js",
  "/assets/create-L9dyCRzL.js",
  "/assets/crop-BO9wy7ni.js",
  "/assets/de-D51anDjS.js",
  "/assets/dev-utilities-DtYxtzJP.js",
  "/assets/eraser-CBjccdwH.js",
  "/assets/es-DpsXNX9H.js",
  "/assets/eye-off-DrYEKo8D.js",
  "/assets/FavoritesPage-CCcmJNb0.js",
  "/assets/file-plus-corner-BHptslmk.js",
  "/assets/file-plus-DhKupoXS.js",
  "/assets/file-search-sBuCc2Ya.js",
  "/assets/fr-2YJo66cY.js",
  "/assets/full.esm-C7nO-3Vc.js",
  "/assets/hi-CX_ghIhc.js",
  "/assets/id-DJQgr5bQ.js",
  "/assets/image-plus-QawZDY7s.js",
  "/assets/index-CID074Au.js",
  "/assets/index-DcUya75I.css",
  "/assets/index-DMQTJy3b.js",
  "/assets/IndexedDBBackend-Yo5L6DCh.js",
  "/assets/info-DksAdgJK.js",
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
  "/assets/key-round-0aRA3flC.js",
  "/assets/kn-BU5Cu_YQ.js",
  "/assets/ko-s-XwWlty.js",
  "/assets/LatexEditorTool-C3LqWhSD.js",
  "/assets/line-RxCT-1-A.js",
  "/assets/loader-circle-BnXfrGjF.js",
  "/assets/lock-open-Cl740I5N.js",
  "/assets/m9-1-shared-CNw-TnYq.js",
  "/assets/mai-aLYjOeKw.js",
  "/assets/markdown-latex-BHyZYNRx.js",
  "/assets/markdown-latex-C-EwFotM.css",
  "/assets/marked.esm-B3wrdnkC.js",
  "/assets/math-calculators-DEu5YEft.js",
  "/assets/maximize-2-DfCcLMUJ.js",
  "/assets/monitor-3-7vPQ2r.js",
  "/assets/nl-Fc0EvXy9.js",
  "/assets/NotFoundPage-CQnNiqZA.js",
  "/assets/noto-sans-cyrillic-ext-wght-normal-DSNfmdVt.woff2",
  "/assets/noto-sans-cyrillic-wght-normal-B2hlT84T.woff2",
  "/assets/noto-sans-devanagari-wght-normal-Cv-Vwajv.woff2",
  "/assets/noto-sans-greek-ext-wght-normal-12T8GTDR.woff2",
  "/assets/noto-sans-greek-wght-normal-Ymb6dZNd.woff2",
  "/assets/noto-sans-latin-ext-wght-normal-W1qJv59z.woff2",
  "/assets/noto-sans-latin-wght-normal-BYSzYMf3.woff2",
  "/assets/noto-sans-vietnamese-wght-normal-DLTJy58D.woff2",
  "/assets/package-3tIHpLIW.js",
  "/assets/papaparse.min-BIMqwDeJ.js",
  "/assets/pause-Tnhj7Zp_.js",
  "/assets/pdf-M7pK-yKK.js",
  "/assets/PDFButton-RCVAVUMp.js",
  "/assets/PipelinesPage-DTxGahHK.js",
  "/assets/pl--aflL3CR.js",
  "/assets/play-BmutzTGv.js",
  "/assets/plus-BbgsosIt.js",
  "/assets/PrivacyPage-_ruc3MFq.js",
  "/assets/pt-DVxKbwVD.js",
  "/assets/purify.es-OCMfzXPk.js",
  "/assets/RecentPage-D7Oa2qgM.js",
  "/assets/refresh-cw-bYOzJ1tf.js",
  "/assets/rotate-ccw-BWOiFion.js",
  "/assets/rotate-cw-D7y81Yjg.js",
  "/assets/ru-DzAue0Ts.js",
  "/assets/scissors-BVQinIMf.js",
  "/assets/SettingsPage-wSpT-ZyD.js",
  "/assets/shield-exclamation-point-xoi0ZcjS.js",
  "/assets/shuffle-DBZxItHK.js",
  "/assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2",
  "/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2",
  "/assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2",
  "/assets/SpreadsheetToPdfTool-Fi3w_4L_.js",
  "/assets/square-axis-dashed-vertical-BPU7Yp0n.js",
  "/assets/square-DicYXUoJ.js",
  "/assets/ta-BnuBFdcG.js",
  "/assets/te--FiHv3KA.js",
  "/assets/terminal-DtCu_ZD8.js",
  "/assets/trash-BwDSUBV4.js",
  "/assets/triangle-exclamation-point-D-hwQZPK.js",
  "/assets/undo-2-CScDFx7r.js",
  "/assets/UniversalFileDialog-DJwDtAcC.js",
  "/assets/upload-CScCs95c.js",
  "/assets/UPNG-CpfmfJZn.js",
  "/assets/ur-CxPqo42U.js",
  "/assets/vi-mNQ8Orm9.js",
  "/assets/volume-x-Fd58zFle.js",
  "/assets/word-BF5PqI4i.js",
  "/assets/XMLParser-BtFrEwIN.js",
  "/assets/zh-D6uL-C5z.js",
  "/assets/zoom-out-CyzRnKtl.js",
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
