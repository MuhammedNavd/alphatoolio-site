const CACHE_NAME = 'alphatoolio-offline-mxtes8uv';
const BASE = "/alphatoolio-site/";
const PRECACHE_URLS = [
  "/alphatoolio-site/",
  "/alphatoolio-site/index.html",
  "/alphatoolio-site/icon.svg",
  "/alphatoolio-site/favicon.ico",
  "/alphatoolio-site/logo.png",
  "/alphatoolio-site/manifest.webmanifest",
  "/alphatoolio-site/playground.html",
  "/alphatoolio-site/assets/ar-vEj_C-so.js",
  "/alphatoolio-site/assets/archive-tOfSJYx_.js",
  "/alphatoolio-site/assets/arrow-left-B7noSdXv.js",
  "/alphatoolio-site/assets/arrow-left-right-Bfv5dQKU.js",
  "/alphatoolio-site/assets/arrow-up-Dr53QJXK.js",
  "/alphatoolio-site/assets/batch-m10-1-ui-ByeE1Wnk.js",
  "/alphatoolio-site/assets/batch-m10-2-ui-C6Tz3z05.js",
  "/alphatoolio-site/assets/batch-m14-1-ui-DGf57ac0.js",
  "/alphatoolio-site/assets/batch-m3-1-ui-C0uZ90Vw.js",
  "/alphatoolio-site/assets/batch-m3-2-ui-DcrVrTzl.js",
  "/alphatoolio-site/assets/batch-m3-3-ui-CAyOCNEW.js",
  "/alphatoolio-site/assets/batch-m4-1-ui-7sjKUmHf.js",
  "/alphatoolio-site/assets/batch-m4-2-ui-DWdSFRkw.js",
  "/alphatoolio-site/assets/batch-m4-3-ui-DR7WgP1s.js",
  "/alphatoolio-site/assets/batch-m4-4-ui-C2gttdvT.js",
  "/alphatoolio-site/assets/batch-m4-5-ui-ZPlJBo5H.js",
  "/alphatoolio-site/assets/batch-m5-1-ui-BJ2z5y1u.js",
  "/alphatoolio-site/assets/batch-m5-2-ui-a-uO4dsdMK.js",
  "/alphatoolio-site/assets/batch-m5-2-ui-b-vWOwAhxA.js",
  "/alphatoolio-site/assets/batch-m5-3-ui-YvwTM-b4.js",
  "/alphatoolio-site/assets/batch-m5-4-ui-BjRkrffM.js",
  "/alphatoolio-site/assets/batch-m5-5-ui-DkPncyKH.js",
  "/alphatoolio-site/assets/batch-m6-1-ui-dVJIuiif.js",
  "/alphatoolio-site/assets/batch-m6-2-ui-Dx89X6Sg.js",
  "/alphatoolio-site/assets/batch-m6-3-ui-DKtYhhd8.js",
  "/alphatoolio-site/assets/batch-m7-1-ui-D5cfHo6d.js",
  "/alphatoolio-site/assets/batch-m7-2-ui-NXZzCxSP.js",
  "/alphatoolio-site/assets/batch-m8-1-ui-H_bDobNW.js",
  "/alphatoolio-site/assets/batch-m8-2-ui-ClO8r1bH.js",
  "/alphatoolio-site/assets/batch-m8-3-ui-CY2xOXBI.js",
  "/alphatoolio-site/assets/batch-m9-1-ui-nvMdkTZG.js",
  "/alphatoolio-site/assets/batch-m9-2-ui-DpTQgZOr.js",
  "/alphatoolio-site/assets/batch-m9-3-ui-C4-XesT0.js",
  "/alphatoolio-site/assets/batch-m9-4-ui-CLJ8TA6M.js",
  "/alphatoolio-site/assets/bho-DRuR_JsY.js",
  "/alphatoolio-site/assets/bn-uM8G_yO4.js",
  "/alphatoolio-site/assets/browser-BINKeTZl.js",
  "/alphatoolio-site/assets/browser-vDQpLLSj.js",
  "/alphatoolio-site/assets/calendar-Cbe1fLqe.js",
  "/alphatoolio-site/assets/camera-BIlvAtSI.js",
  "/alphatoolio-site/assets/ChangelogPage-BMDzn7_6.js",
  "/alphatoolio-site/assets/check-CftX-k1o.js",
  "/alphatoolio-site/assets/chevron-down-ZGuoiWdb.js",
  "/alphatoolio-site/assets/chevron-right-DIaUhV6i.js",
  "/alphatoolio-site/assets/circle-check-C0O9BVB2.js",
  "/alphatoolio-site/assets/CommandPaletteDialog-DI7sO4FS.js",
  "/alphatoolio-site/assets/ContactPage-D_Hyqmfj.js",
  "/alphatoolio-site/assets/copy-Clh75O09.js",
  "/alphatoolio-site/assets/create-L9dyCRzL.js",
  "/alphatoolio-site/assets/crop-Dkv5vqy4.js",
  "/alphatoolio-site/assets/de-CCiVdW6f.js",
  "/alphatoolio-site/assets/dev-utilities-BKe7KnJp.js",
  "/alphatoolio-site/assets/eraser-TObOyJlG.js",
  "/alphatoolio-site/assets/es-BRxA7Gkp.js",
  "/alphatoolio-site/assets/eye-off-C_qlnhfe.js",
  "/alphatoolio-site/assets/FavoritesPage-BbJWkB1s.js",
  "/alphatoolio-site/assets/file-plus-corner-dDSPgOY2.js",
  "/alphatoolio-site/assets/file-plus-DG3IgW7m.js",
  "/alphatoolio-site/assets/file-search-qvLmYnJT.js",
  "/alphatoolio-site/assets/fr-CD94rJaS.js",
  "/alphatoolio-site/assets/full.esm-C7nO-3Vc.js",
  "/alphatoolio-site/assets/git-branch-D_BpSrO2.js",
  "/alphatoolio-site/assets/hi-BJgqVzuC.js",
  "/alphatoolio-site/assets/id-Dky9EdUz.js",
  "/alphatoolio-site/assets/image-plus-C1fXUJBv.js",
  "/alphatoolio-site/assets/index-DAT0873i.css",
  "/alphatoolio-site/assets/index-DMQTJy3b.js",
  "/alphatoolio-site/assets/index-DrvQojPH.js",
  "/alphatoolio-site/assets/IndexedDBBackend-IERW0JqV.js",
  "/alphatoolio-site/assets/info-BSvdu0_n.js",
  "/alphatoolio-site/assets/ja-Dz5WD7np.js",
  "/alphatoolio-site/assets/jetbrains-mono-cyrillic-wght-normal-D73BlboJ.woff2",
  "/alphatoolio-site/assets/jetbrains-mono-greek-wght-normal-Bw9x6K1M.woff2",
  "/alphatoolio-site/assets/jetbrains-mono-latin-ext-wght-normal-DBQx-q_a.woff2",
  "/alphatoolio-site/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2",
  "/alphatoolio-site/assets/jetbrains-mono-vietnamese-wght-normal-Bt-aOZkq.woff2",
  "/alphatoolio-site/assets/js-yaml-DTurfdWx.js",
  "/alphatoolio-site/assets/KaTeX_AMS-Regular-BQhdFMY1.woff2",
  "/alphatoolio-site/assets/KaTeX_AMS-Regular-DMm9YOAa.woff",
  "/alphatoolio-site/assets/KaTeX_AMS-Regular-DRggAlZN.ttf",
  "/alphatoolio-site/assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf",
  "/alphatoolio-site/assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff",
  "/alphatoolio-site/assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2",
  "/alphatoolio-site/assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff",
  "/alphatoolio-site/assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2",
  "/alphatoolio-site/assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf",
  "/alphatoolio-site/assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf",
  "/alphatoolio-site/assets/KaTeX_Fraktur-Bold-BsDP51OF.woff",
  "/alphatoolio-site/assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2",
  "/alphatoolio-site/assets/KaTeX_Fraktur-Regular-CB_wures.ttf",
  "/alphatoolio-site/assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2",
  "/alphatoolio-site/assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff",
  "/alphatoolio-site/assets/KaTeX_Main-Bold-Cx986IdX.woff2",
  "/alphatoolio-site/assets/KaTeX_Main-Bold-Jm3AIy58.woff",
  "/alphatoolio-site/assets/KaTeX_Main-Bold-waoOVXN0.ttf",
  "/alphatoolio-site/assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2",
  "/alphatoolio-site/assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf",
  "/alphatoolio-site/assets/KaTeX_Main-BoldItalic-SpSLRI95.woff",
  "/alphatoolio-site/assets/KaTeX_Main-Italic-3WenGoN9.ttf",
  "/alphatoolio-site/assets/KaTeX_Main-Italic-BMLOBm91.woff",
  "/alphatoolio-site/assets/KaTeX_Main-Italic-NWA7e6Wa.woff2",
  "/alphatoolio-site/assets/KaTeX_Main-Regular-B22Nviop.woff2",
  "/alphatoolio-site/assets/KaTeX_Main-Regular-Dr94JaBh.woff",
  "/alphatoolio-site/assets/KaTeX_Main-Regular-ypZvNtVU.ttf",
  "/alphatoolio-site/assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf",
  "/alphatoolio-site/assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2",
  "/alphatoolio-site/assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff",
  "/alphatoolio-site/assets/KaTeX_Math-Italic-DA0__PXp.woff",
  "/alphatoolio-site/assets/KaTeX_Math-Italic-flOr_0UB.ttf",
  "/alphatoolio-site/assets/KaTeX_Math-Italic-t53AETM-.woff2",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Italic-DN2j7dab.woff",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff",
  "/alphatoolio-site/assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2",
  "/alphatoolio-site/assets/KaTeX_Script-Regular-C5JkGWo-.ttf",
  "/alphatoolio-site/assets/KaTeX_Script-Regular-D3wIWfF6.woff2",
  "/alphatoolio-site/assets/KaTeX_Script-Regular-D5yQViql.woff",
  "/alphatoolio-site/assets/KaTeX_Size1-Regular-C195tn64.woff",
  "/alphatoolio-site/assets/KaTeX_Size1-Regular-Dbsnue_I.ttf",
  "/alphatoolio-site/assets/KaTeX_Size1-Regular-mCD8mA8B.woff2",
  "/alphatoolio-site/assets/KaTeX_Size2-Regular-B7gKUWhC.ttf",
  "/alphatoolio-site/assets/KaTeX_Size2-Regular-Dy4dx90m.woff2",
  "/alphatoolio-site/assets/KaTeX_Size2-Regular-oD1tc_U0.woff",
  "/alphatoolio-site/assets/KaTeX_Size3-Regular-CTq5MqoE.woff",
  "/alphatoolio-site/assets/KaTeX_Size3-Regular-DgpXs0kz.ttf",
  "/alphatoolio-site/assets/KaTeX_Size4-Regular-BF-4gkZK.woff",
  "/alphatoolio-site/assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2",
  "/alphatoolio-site/assets/KaTeX_Size4-Regular-DWFBv043.ttf",
  "/alphatoolio-site/assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff",
  "/alphatoolio-site/assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2",
  "/alphatoolio-site/assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf",
  "/alphatoolio-site/assets/key-round-BywRhjwN.js",
  "/alphatoolio-site/assets/kn-fzww6bu3.js",
  "/alphatoolio-site/assets/ko-CjZSRBEq.js",
  "/alphatoolio-site/assets/LatexEditorTool-CZ8yxNCV.js",
  "/alphatoolio-site/assets/line-RxCT-1-A.js",
  "/alphatoolio-site/assets/loader-circle-Dg1g7hG6.js",
  "/alphatoolio-site/assets/lock-open-UFhgSV-E.js",
  "/alphatoolio-site/assets/m9-1-shared-CHAENmm1.js",
  "/alphatoolio-site/assets/mai-EW5D2osR.js",
  "/alphatoolio-site/assets/markdown-latex-BHGyUnTB.css",
  "/alphatoolio-site/assets/markdown-latex-Dgb8kjnA.js",
  "/alphatoolio-site/assets/marked.esm-B3wrdnkC.js",
  "/alphatoolio-site/assets/math-calculators-Deku501l.js",
  "/alphatoolio-site/assets/maximize-2-Bdh0dizP.js",
  "/alphatoolio-site/assets/monitor-DGqU6_CJ.js",
  "/alphatoolio-site/assets/nl-PaCUekoS.js",
  "/alphatoolio-site/assets/NotFoundPage-7YcuBGdQ.js",
  "/alphatoolio-site/assets/noto-sans-cyrillic-ext-wght-normal-DSNfmdVt.woff2",
  "/alphatoolio-site/assets/noto-sans-cyrillic-wght-normal-B2hlT84T.woff2",
  "/alphatoolio-site/assets/noto-sans-devanagari-wght-normal-Cv-Vwajv.woff2",
  "/alphatoolio-site/assets/noto-sans-greek-ext-wght-normal-12T8GTDR.woff2",
  "/alphatoolio-site/assets/noto-sans-greek-wght-normal-Ymb6dZNd.woff2",
  "/alphatoolio-site/assets/noto-sans-latin-ext-wght-normal-W1qJv59z.woff2",
  "/alphatoolio-site/assets/noto-sans-latin-wght-normal-BYSzYMf3.woff2",
  "/alphatoolio-site/assets/noto-sans-vietnamese-wght-normal-DLTJy58D.woff2",
  "/alphatoolio-site/assets/package-BQknztuC.js",
  "/alphatoolio-site/assets/papaparse.min-BIMqwDeJ.js",
  "/alphatoolio-site/assets/pause-BRMRrw3Z.js",
  "/alphatoolio-site/assets/pdf-M7pK-yKK.js",
  "/alphatoolio-site/assets/PDFButton-RCVAVUMp.js",
  "/alphatoolio-site/assets/PipelinesPage-JmIBOA-P.js",
  "/alphatoolio-site/assets/pl-CqraCxiI.js",
  "/alphatoolio-site/assets/play-iB2bjikC.js",
  "/alphatoolio-site/assets/plus-BDTP8Boz.js",
  "/alphatoolio-site/assets/PrivacyPage-XLARjZRK.js",
  "/alphatoolio-site/assets/pt-B3MYJUgz.js",
  "/alphatoolio-site/assets/purify.es-OCMfzXPk.js",
  "/alphatoolio-site/assets/RecentPage-Cuunzy-8.js",
  "/alphatoolio-site/assets/refresh-cw-k0Q0Ly9V.js",
  "/alphatoolio-site/assets/rotate-ccw-DzAnOo74.js",
  "/alphatoolio-site/assets/rotate-cw-CdQQOZrc.js",
  "/alphatoolio-site/assets/ru-DEk_03Hk.js",
  "/alphatoolio-site/assets/scissors-j5PrWya0.js",
  "/alphatoolio-site/assets/SettingsPage-BQ1ei-1Y.js",
  "/alphatoolio-site/assets/shield-exclamation-point-BBgAfoey.js",
  "/alphatoolio-site/assets/shuffle-DD9Qbq1h.js",
  "/alphatoolio-site/assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2",
  "/alphatoolio-site/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2",
  "/alphatoolio-site/assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2",
  "/alphatoolio-site/assets/SpreadsheetToPdfTool-BD829XdB.js",
  "/alphatoolio-site/assets/square-axis-dashed-vertical-CMeAWp_6.js",
  "/alphatoolio-site/assets/square-C0GVMIZh.js",
  "/alphatoolio-site/assets/ta-BPNH33CH.js",
  "/alphatoolio-site/assets/te-DAW7i1BI.js",
  "/alphatoolio-site/assets/terminal-DOz70YA5.js",
  "/alphatoolio-site/assets/trash-LfTFXKjy.js",
  "/alphatoolio-site/assets/triangle-exclamation-point-ByQNQ2gA.js",
  "/alphatoolio-site/assets/undo-2-BkTdyhHt.js",
  "/alphatoolio-site/assets/UniversalFileDialog-CBaAeeyJ.js",
  "/alphatoolio-site/assets/upload-CPdjocCq.js",
  "/alphatoolio-site/assets/UPNG-GZGuFY59.js",
  "/alphatoolio-site/assets/ur-CQOlFIbX.js",
  "/alphatoolio-site/assets/vi-DA6YigGa.js",
  "/alphatoolio-site/assets/volume-x--CYP9vIZ.js",
  "/alphatoolio-site/assets/word-BF5PqI4i.js",
  "/alphatoolio-site/assets/XMLParser-BtFrEwIN.js",
  "/alphatoolio-site/assets/zh-D1kvZvKZ.js",
  "/alphatoolio-site/assets/zoom-out-Ct7berrn.js",
  "/alphatoolio-site/assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "/alphatoolio-site/assets/_commonjsHelpers-D6-XlEtG.js"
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
