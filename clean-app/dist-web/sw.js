const CACHE_NAME = 'alphatoolio-offline-mxw5ugkk';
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
  "/assets/archive-DW6f3CgP.js",
  "/assets/arrow-left-right-Y7laeHBd.js",
  "/assets/arrow-left-XSBdD8pw.js",
  "/assets/arrow-up-DfIuK_CG.js",
  "/assets/batch-m10-1-ui-B1DW-NfX.js",
  "/assets/batch-m10-2-ui-DOlgxDCO.js",
  "/assets/batch-m14-1-ui-DqpaphQB.js",
  "/assets/batch-m3-1-ui-dJ22AG9u.js",
  "/assets/batch-m3-2-ui-D9MHHtul.js",
  "/assets/batch-m3-3-ui-BRmP03fG.js",
  "/assets/batch-m4-1-ui-CpjE7z-9.js",
  "/assets/batch-m4-2-ui-CbQHxUfy.js",
  "/assets/batch-m4-3-ui-BM7MW_9F.js",
  "/assets/batch-m4-4-ui-B284AcUJ.js",
  "/assets/batch-m4-5-ui-BLyxidKy.js",
  "/assets/batch-m5-1-ui-DDiwgsgn.js",
  "/assets/batch-m5-2-ui-a-9nRYPduX.js",
  "/assets/batch-m5-2-ui-b-BzMM6jJo.js",
  "/assets/batch-m5-3-ui-B3nD7wdk.js",
  "/assets/batch-m5-4-ui-q18ak_JR.js",
  "/assets/batch-m5-5-ui-EIReqMgc.js",
  "/assets/batch-m6-1-ui-DkhCH0F5.js",
  "/assets/batch-m6-2-ui-C3XS7ffE.js",
  "/assets/batch-m6-3-ui-BlJKCnUI.js",
  "/assets/batch-m7-1-ui-C2tHaebo.js",
  "/assets/batch-m7-2-ui-DXKkJsS8.js",
  "/assets/batch-m8-1-ui-CAeOtdDv.js",
  "/assets/batch-m8-2-ui-CUhYQsmk.js",
  "/assets/batch-m8-3-ui-C4w4bmNt.js",
  "/assets/batch-m9-1-ui-BQ4nBY2M.js",
  "/assets/batch-m9-2-ui-C9whNrOb.js",
  "/assets/batch-m9-3-ui-BsdLfD8o.js",
  "/assets/batch-m9-4-ui-DMcxl447.js",
  "/assets/bho-ChUhbJs7.js",
  "/assets/bn-C2LB6fQK.js",
  "/assets/browser-BINKeTZl.js",
  "/assets/browser-vDQpLLSj.js",
  "/assets/calendar-BavTjNpS.js",
  "/assets/camera-CoefXAVn.js",
  "/assets/ChangelogPage-QLf44-KG.js",
  "/assets/check-C5Q-d6r6.js",
  "/assets/chevron-down-DM5cSEr_.js",
  "/assets/chevron-right-DwabZdwp.js",
  "/assets/circle-check-cfrOdSQC.js",
  "/assets/CommandPaletteDialog-BSUTjLwI.js",
  "/assets/ContactPage-W34UMhi3.js",
  "/assets/copy-DdpHxVkX.js",
  "/assets/create-L9dyCRzL.js",
  "/assets/crop-qktTDSyF.js",
  "/assets/de-D51anDjS.js",
  "/assets/dev-utilities-CwdP681D.js",
  "/assets/eraser-DW0kaxx5.js",
  "/assets/es-DpsXNX9H.js",
  "/assets/eye-off-Cs9WY-0y.js",
  "/assets/FavoritesPage-_vq8FiRx.js",
  "/assets/file-plus-BSken1B1.js",
  "/assets/file-plus-corner-BsKXr_0a.js",
  "/assets/file-search-CC9AsNd8.js",
  "/assets/fr-2YJo66cY.js",
  "/assets/full.esm-C7nO-3Vc.js",
  "/assets/hi-CX_ghIhc.js",
  "/assets/id-DJQgr5bQ.js",
  "/assets/image-plus-CcsmQyKr.js",
  "/assets/index-C5-JUD7j.css",
  "/assets/index-DMQTJy3b.js",
  "/assets/index-zHN77Qz0.js",
  "/assets/IndexedDBBackend-MQkDGL_v.js",
  "/assets/info-Dur8r_AI.js",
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
  "/assets/key-round-qd1TBgKa.js",
  "/assets/kn-BU5Cu_YQ.js",
  "/assets/ko-s-XwWlty.js",
  "/assets/LatexEditorTool-KqGE_N-e.js",
  "/assets/line-RxCT-1-A.js",
  "/assets/loader-circle-CcBgdgCk.js",
  "/assets/lock-open-DJkFYFgQ.js",
  "/assets/m9-1-shared-DDR2Xnxi.js",
  "/assets/mai-aLYjOeKw.js",
  "/assets/markdown-latex-C-EwFotM.css",
  "/assets/markdown-latex-YmNi-Faq.js",
  "/assets/marked.esm-B3wrdnkC.js",
  "/assets/math-calculators-D54Zwd1w.js",
  "/assets/maximize-2-DNUvaeHX.js",
  "/assets/monitor-BRx4S3yZ.js",
  "/assets/nl-Fc0EvXy9.js",
  "/assets/NotFoundPage-CQIdDp5v.js",
  "/assets/noto-sans-cyrillic-ext-wght-normal-DSNfmdVt.woff2",
  "/assets/noto-sans-cyrillic-wght-normal-B2hlT84T.woff2",
  "/assets/noto-sans-devanagari-wght-normal-Cv-Vwajv.woff2",
  "/assets/noto-sans-greek-ext-wght-normal-12T8GTDR.woff2",
  "/assets/noto-sans-greek-wght-normal-Ymb6dZNd.woff2",
  "/assets/noto-sans-latin-ext-wght-normal-W1qJv59z.woff2",
  "/assets/noto-sans-latin-wght-normal-BYSzYMf3.woff2",
  "/assets/noto-sans-vietnamese-wght-normal-DLTJy58D.woff2",
  "/assets/package-CZ264svt.js",
  "/assets/papaparse.min-BIMqwDeJ.js",
  "/assets/pause-jssLA9wB.js",
  "/assets/pdf-M7pK-yKK.js",
  "/assets/PDFButton-RCVAVUMp.js",
  "/assets/PipelinesPage-IOtSC4J2.js",
  "/assets/pl--aflL3CR.js",
  "/assets/play-CEN7l7fU.js",
  "/assets/plus-GwGZ4xxX.js",
  "/assets/PrivacyPage-K6FTA214.js",
  "/assets/pt-DVxKbwVD.js",
  "/assets/purify.es-OCMfzXPk.js",
  "/assets/RecentPage-DeWyWtuJ.js",
  "/assets/refresh-cw-Dvea9_3d.js",
  "/assets/rotate-ccw-CqUqOHrx.js",
  "/assets/rotate-cw-C-bQrqTc.js",
  "/assets/ru-DzAue0Ts.js",
  "/assets/scissors-DKx5K-BZ.js",
  "/assets/SettingsPage-BTCP---r.js",
  "/assets/shield-exclamation-point-D9SfvjBL.js",
  "/assets/shuffle-3scOecY0.js",
  "/assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2",
  "/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2",
  "/assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2",
  "/assets/SpreadsheetToPdfTool-DdNMeUIz.js",
  "/assets/square-axis-dashed-vertical-DpI7qcV1.js",
  "/assets/square-BU6rtRuL.js",
  "/assets/ta-BnuBFdcG.js",
  "/assets/te--FiHv3KA.js",
  "/assets/terminal-NqY9P1d7.js",
  "/assets/trash-BIEaXLuh.js",
  "/assets/triangle-exclamation-point-Yegwrk7S.js",
  "/assets/undo-2-COC7ctfW.js",
  "/assets/UniversalFileDialog-BxFkB1nk.js",
  "/assets/upload-rwRBDCP6.js",
  "/assets/UPNG-NyLCAdZ3.js",
  "/assets/ur-CxPqo42U.js",
  "/assets/vi-mNQ8Orm9.js",
  "/assets/volume-x-Crz7rvRu.js",
  "/assets/word-BF5PqI4i.js",
  "/assets/XMLParser-BtFrEwIN.js",
  "/assets/zh-D6uL-C5z.js",
  "/assets/zoom-out-BoCJxp92.js",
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
