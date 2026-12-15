// ==UserScript==
// @name         Fatih Patch - Akıllı Tahta Tarayıcı Paketi
// @namespace    https://github.com/hasanbkaylan/fatih-patch
// @version      1.11.0
// @description  Akıllı tahtalar için Material Design 3 arayüzlü kalıcı % zoom engeli, YouTube Ders Modu + Shorts Oto-Kaydırıcı + Ek Açıklama/Sinematik Kapatıcı, %500 Ses Artırıcı, Google Görseller Tam Ekran Önizleyici, animasyon kapatıcı, çerez susturucu, dokunmatik PDF açıcı, sadeleştirilmiş QR kodlu dosya paylaşımı ve sola/ortaya/sağa kaydırılabilir kontrol çubuğu.
// @icon         data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="230" fill="%231F2A37"/><g transform="translate(-25 25)"><g transform="translate(580 285) rotate(-5)"><rect x="-260" y="-77" width="540" height="190" rx="95" fill="%23000" opacity=".22"/><rect x="-270" y="-95" width="540" height="190" rx="95" fill="%23EDB183"/><circle cx="-220" cy="-30" r="9" fill="%23C98455"/><circle cx="-176" cy="-30" r="9" fill="%23C98455"/><circle cx="-198" cy="0" r="9" fill="%23C98455"/><circle cx="-220" cy="30" r="9" fill="%23C98455"/><circle cx="-176" cy="30" r="9" fill="%23C98455"/><circle cx="176" cy="-30" r="9" fill="%23C98455"/><circle cx="220" cy="-30" r="9" fill="%23C98455"/><circle cx="198" cy="0" r="9" fill="%23C98455"/><circle cx="176" cy="30" r="9" fill="%23C98455"/><circle cx="220" cy="30" r="9" fill="%23C98455"/><rect x="-27" y="-72" width="144" height="144" rx="26" fill="%23FBE3CB"/></g><g transform="translate(535 520) rotate(4)"><rect x="-215" y="-77" width="450" height="190" rx="95" fill="%23000" opacity=".22"/><rect x="-225" y="-95" width="450" height="190" rx="95" fill="%23EDB183"/><circle cx="-175" cy="-30" r="9" fill="%23C98455"/><circle cx="-131" cy="-30" r="9" fill="%23C98455"/><circle cx="-153" cy="0" r="9" fill="%23C98455"/><circle cx="-175" cy="30" r="9" fill="%23C98455"/><circle cx="-131" cy="30" r="9" fill="%23C98455"/><circle cx="131" cy="-30" r="9" fill="%23C98455"/><circle cx="175" cy="-30" r="9" fill="%23C98455"/><circle cx="153" cy="0" r="9" fill="%23C98455"/><circle cx="131" cy="30" r="9" fill="%23C98455"/><circle cx="175" cy="30" r="9" fill="%23C98455"/><rect x="-32" y="-72" width="144" height="144" rx="26" fill="%23FBE3CB"/></g><g transform="translate(370 500) rotate(-87)"><rect x="-340" y="-77" width="700" height="190" rx="95" fill="%23000" opacity=".22"/><rect x="-350" y="-95" width="700" height="190" rx="95" fill="%23EDB183"/><circle cx="-300" cy="-30" r="9" fill="%23C98455"/><circle cx="-256" cy="-30" r="9" fill="%23C98455"/><circle cx="-278" cy="0" r="9" fill="%23C98455"/><circle cx="-300" cy="30" r="9" fill="%23C98455"/><circle cx="-256" cy="30" r="9" fill="%23C98455"/><circle cx="256" cy="-30" r="9" fill="%23C98455"/><circle cx="300" cy="-30" r="9" fill="%23C98455"/><circle cx="278" cy="0" r="9" fill="%23C98455"/><circle cx="256" cy="30" r="9" fill="%23C98455"/><circle cx="300" cy="30" r="9" fill="%23C98455"/><rect x="-172" y="-72" width="144" height="144" rx="26" fill="%23FBE3CB"/></g></g></svg>
// @match        *://*/*
// @updateURL    https://raw.githubusercontent.com/hasanbkaylan/fatih-patch/main/fatih-patch.user.js
// @downloadURL  https://raw.githubusercontent.com/hasanbkaylan/fatih-patch/main/fatih-patch.user.js
// @require      https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js#sha384=8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @connect      *
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const FATIH_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="230" fill="#1F2A37"/><g transform="translate(-25 25)"><g transform="translate(580 285) rotate(-5)"><rect x="-260" y="-77" width="540" height="190" rx="95" fill="#000" opacity=".22"/><rect x="-270" y="-95" width="540" height="190" rx="95" fill="#EDB183"/><circle cx="-220" cy="-30" r="9" fill="#C98455"/><circle cx="-176" cy="-30" r="9" fill="#C98455"/><circle cx="-198" cy="0" r="9" fill="#C98455"/><circle cx="-220" cy="30" r="9" fill="#C98455"/><circle cx="-176" cy="30" r="9" fill="#C98455"/><circle cx="176" cy="-30" r="9" fill="#C98455"/><circle cx="220" cy="-30" r="9" fill="#C98455"/><circle cx="198" cy="0" r="9" fill="#C98455"/><circle cx="176" cy="30" r="9" fill="#C98455"/><circle cx="220" cy="30" r="9" fill="#C98455"/><rect x="-27" y="-72" width="144" height="144" rx="26" fill="#FBE3CB"/></g><g transform="translate(535 520) rotate(4)"><rect x="-215" y="-77" width="450" height="190" rx="95" fill="#000" opacity=".22"/><rect x="-225" y="-95" width="450" height="190" rx="95" fill="#EDB183"/><circle cx="-175" cy="-30" r="9" fill="#C98455"/><circle cx="-131" cy="-30" r="9" fill="#C98455"/><circle cx="-153" cy="0" r="9" fill="#C98455"/><circle cx="-175" cy="30" r="9" fill="#C98455"/><circle cx="-131" cy="30" r="9" fill="#C98455"/><circle cx="131" cy="-30" r="9" fill="#C98455"/><circle cx="175" cy="-30" r="9" fill="#C98455"/><circle cx="153" cy="0" r="9" fill="#C98455"/><circle cx="131" cy="30" r="9" fill="#C98455"/><circle cx="175" cy="30" r="9" fill="#C98455"/><rect x="-32" y="-72" width="144" height="144" rx="26" fill="#FBE3CB"/></g><g transform="translate(370 500) rotate(-87)"><rect x="-340" y="-77" width="700" height="190" rx="95" fill="#000" opacity=".22"/><rect x="-350" y="-95" width="700" height="190" rx="95" fill="#EDB183"/><circle cx="-300" cy="-30" r="9" fill="#C98455"/><circle cx="-256" cy="-30" r="9" fill="#C98455"/><circle cx="-278" cy="0" r="9" fill="#C98455"/><circle cx="-300" cy="30" r="9" fill="#C98455"/><circle cx="-256" cy="30" r="9" fill="#C98455"/><circle cx="256" cy="-30" r="9" fill="#C98455"/><circle cx="300" cy="-30" r="9" fill="#C98455"/><circle cx="278" cy="0" r="9" fill="#C98455"/><circle cx="256" cy="30" r="9" fill="#C98455"/><circle cx="300" cy="30" r="9" fill="#C98455"/><rect x="-172" y="-72" width="144" height="144" rx="26" fill="#FBE3CB"/></g></g></svg>`;

    const DEFAULT_SETTINGS = {
        setupDone: false,
        zoomBlock: true,
        ytClassMode: true,
        ytCleanPlayer: true,
        ytAdSpeedup: true,
        ytShortsAuto: false,
        ytQuality720: true,
        gImagesViewer: true,
        turboAnim: true,
        cookieMute: true,
        exitGuard: false,
        pdfViewer: true,
        pdfAutoFullscreen: true,
        waHelper: true,
        dockMenu: true
    };

    function getSettings() {
        const saved = GM_getValue('fp_settings', {});
        return Object.assign({}, DEFAULT_SETTINGS, saved);
    }

    function saveSettings(newSettings) {
        GM_setValue('fp_settings', newSettings);
    }

    const settings = getSettings();
    const host = location.hostname.toLowerCase();

    // -------------------------------------------------------------------------
    // 1. KALICI % YAKINLAŞTIRMA ENGELİ (İki parmak geçici zoom açık kalır)
    // -------------------------------------------------------------------------
    if (settings.zoomBlock) {
        window.addEventListener('wheel', function (e) {
            if (e.ctrlKey) {
                e.preventDefault();
            }
        }, { passive: false, capture: true });
    }

    // -------------------------------------------------------------------------
    // 2. SAYFADAN ÇIKMA KORUMASI
    // -------------------------------------------------------------------------
    let bypassExitGuard = false;
    if (settings.exitGuard && !onReceiveSite()) {
        window.addEventListener('beforeunload', function (e) {
            if (bypassExitGuard) return;
            e.preventDefault();
            e.returnValue = '';
        });
    }

    // -------------------------------------------------------------------------
    // 3. MATERIAL DESIGN 3 STİLLERİ & ERKEN CSS
    // -------------------------------------------------------------------------
    let earlyCss = `
        [data-fp-ui], [data-fp-ui] * {
            box-sizing: border-box;
            font-family: "Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .fp-m3-switch {
            position: relative;
            width: 52px;
            height: 32px;
            flex-shrink: 0;
        }
        .fp-m3-switch input {
            opacity: 0;
            width: 0;
            height: 0;
            position: absolute;
        }
        .fp-m3-track {
            position: absolute;
            inset: 0;
            border-radius: 9999px;
            background: #e2e8f0;
            border: 2px solid #74777f;
            transition: background 0.2s cubic-bezier(0.2, 0, 0, 1), border-color 0.2s;
            cursor: pointer;
        }
        .fp-m3-thumb {
            position: absolute;
            top: 50%;
            left: 6px;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: #74777f;
            transform: translateY(-50%);
            transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1), width 0.2s, height 0.2s, background 0.2s;
        }
        .fp-m3-switch input:checked + .fp-m3-track {
            background: #1a56db;
            border-color: #1a56db;
        }
        .fp-m3-switch input:checked + .fp-m3-track .fp-m3-thumb {
            width: 24px;
            height: 24px;
            background: #ffffff;
            transform: translate(18px, -50%);
        }
        .fp-m3-btn-filled {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: none;
            border-radius: 9999px;
            background: #1a56db;
            color: #ffffff;
            font-size: 14px;
            font-weight: 500;
            padding: 12px 22px;
            cursor: pointer;
            text-decoration: none;
            transition: background 0.15s, box-shadow 0.15s;
        }
        .fp-m3-btn-filled:hover {
            background: #1546b8;
            box-shadow: 0 2px 8px rgba(26, 86, 219, 0.35);
        }
        .fp-m3-btn-tonal {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: none;
            border-radius: 9999px;
            background: #d3e3fd;
            color: #041e49;
            font-size: 14px;
            font-weight: 500;
            padding: 10px 18px;
            cursor: pointer;
            text-decoration: none;
        }
        .fp-m3-btn-tonal:hover {
            background: #c2d7fa;
        }
        .fp-m3-btn-outlined {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: 1px solid #74777f;
            border-radius: 9999px;
            background: transparent;
            color: #1a56db;
            font-size: 14px;
            font-weight: 500;
            padding: 10px 18px;
            cursor: pointer;
            text-decoration: none;
        }
        .fp-m3-close-icon {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: none;
            background: #e2e8f0;
            color: #1f1f1f;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background 0.15s;
            flex-shrink: 0;
        }
        .fp-m3-close-icon:hover {
            background: #cbd5e1;
        }
        .fp-dock-btn {
            height: 44px;
            border-radius: 14px;
            border: none;
            background: #eef3fc;
            color: #041e49;
            font-size: 13px;
            font-weight: 600;
            padding: 0 14px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            transition: background 0.15s, transform 0.1s;
        }
        .fp-dock-btn:hover {
            background: #d3e3fd;
        }
        .fp-dock-btn.active {
            background: #1a56db;
            color: #ffffff;
        }
        .fp-dock-move {
            width: 34px;
            height: 44px;
            border-radius: 9999px;
            border: 1px dashed #94a3b8;
            background: #e8def8;
            color: #1d192b;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background 0.15s, opacity 0.2s, transform 0.1s;
            flex-shrink: 0;
        }
        .fp-dock-move:hover:not(:disabled) {
            background: #d0bcff;
        }
        .fp-dock-move:disabled {
            opacity: 0.3;
            cursor: default;
        }
        .fp-chip {
            border: 1px solid #cbd5e1;
            background: #f8fafc;
            color: #1f1f1f;
            border-radius: 9999px;
            padding: 6px 12px;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
        }
        .fp-chip.active {
            background: #d3e3fd;
            border-color: #1a56db;
            color: #041e49;
        }
        .fp-ss-hidden {
            display: none !important;
        }
    `;

    if (settings.turboAnim) {
        earlyCss += `
            *:not([data-fp-ui]):not([data-fp-ui] *) {
                animation-duration: 0.001ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.001ms !important;
                scroll-behavior: auto !important;
            }
        `;
    }

    if (settings.cookieMute) {
        earlyCss += `
            #onetrust-banner-sdk,
            #CybotCookiebotDialog,
            .cc-window,
            .cookie-banner,
            .cookie-consent,
            [id*="cookie-banner" i],
            [class*="cookie-banner" i],
            [id*="cookieConsent" i],
            [class*="cookieConsent" i],
            [aria-label*="cookie" i],
            [aria-label*="çerez" i] {
                display: none !important;
                visibility: hidden !important;
                pointer-events: none !important;
            }
            html, body {
                overflow: auto !important;
            }
        `;
    }

    if (host.includes('youtube.com')) {
        if (settings.ytClassMode) {
            earlyCss += `
                ytd-browse[page-subtype="home"] #contents,
                ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,
                #related,
                #secondary,
                #comments,
                ytd-comments {
                    display: none !important;
                }
            `;
        }
        if (settings.ytCleanPlayer) {
            earlyCss += `
                #cinematics,
                #cinematics-canvas,
                .ytp-cinematic-lighting,
                .ytp-ce-element,
                .ytp-cards-teaser,
                .ytp-cards-button {
                    display: none !important;
                    opacity: 0 !important;
                    pointer-events: none !important;
                }
            `;
        }
    }

    if (settings.gImagesViewer && host.includes('google.') && /[?&](tbm=isch|udm=2)\b/.test(location.search)) {
        earlyCss += `
            #Sva75c, #islsp, #rhs, div[jsname="CGzTbd"], div[jsname="N9Xkfe"], div[jsname="figiqf"], div[role="complementary"] {
                display: none !important;
                visibility: hidden !important;
                pointer-events: none !important;
            }
        `;
    }



    GM_addStyle(earlyCss);

    function onReady(fn) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', fn);
        } else {
            fn();
        }
    }

    onReady(function () {
        if (window.top !== window.self) return;

        if (!settings.setupDone) {
            showSetupModal(false);
        }

        GM_registerMenuCommand('⚙️ Fatih Patch Ayarları', function () {
            showSetupModal(true);
        });

        if (settings.dockMenu) {
            injectM3ControlDock();
        }

        if (host.includes('youtube.com')) {
            initYouTubeHelpers();
        }

        if (settings.gImagesViewer && host.includes('google.')) {
            initGoogleImagesLightbox();
        }

        if (settings.waHelper && host.includes('web.whatsapp.com')) {
            initWhatsAppHelper();
        }

        if (settings.pdfViewer && onReceiveSite()) {
            initReceiveSitePdfAutoOpen();
        }

        if (settings.pdfViewer) {
            if (onShelfSite()) setTimeout(showShelf, 0);
            initPdfInterceptor();
        }

        document.addEventListener('click', function (e) {
            const fpLink = e.target.closest('[data-fp-ui] a[href]');
            if (fpLink && fpLink.target !== '_blank') {
                bypassExitGuard = true;
            }
        }, true);
    });

    // -------------------------------------------------------------------------
    // %500 SES ARTIRICI (Web Audio API GainNode)
    // -------------------------------------------------------------------------
    let audioCtx = null;
    let currentBoost = 100;
    const hookedMedia = new WeakMap();

    // Başka alan adından CORS izni olmadan gelen medya Web Audio'ya bağlanırsa
    // ses tamamen kesilir ve bağlantı geri alınamaz. Yalnızca güvenli kaynakları bağla.
    function canBoost(el) {
        if (el.srcObject || !el.currentSrc) return false;
        if (el.crossOrigin !== null) return true;
        try {
            const u = new URL(el.currentSrc, location.href);
            return u.protocol === 'blob:' || u.protocol === 'data:' || u.origin === location.origin;
        } catch (err) {
            return false;
        }
    }

    // Sonradan yüklenen veya kaynağı değişen medyaya da uygula
    document.addEventListener('loadedmetadata', function () {
        if (currentBoost > 100) applyAudioBoost(currentBoost);
    }, true);

    function applyAudioBoost(percent) {
        currentBoost = percent;
        const gainVal = Math.max(1, Math.min(5, percent / 100));

        const mediaEls = document.querySelectorAll('video, audio');
        if (mediaEls.length > 0 && !audioCtx && percent > 100) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
        }

        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }

        mediaEls.forEach(el => {
            if (!audioCtx) return;
            try {
                let gainNode = hookedMedia.get(el);
                if (!gainNode && percent > 100 && canBoost(el)) {
                    const source = audioCtx.createMediaElementSource(el);
                    gainNode = audioCtx.createGain();
                    source.connect(gainNode);
                    gainNode.connect(audioCtx.destination);
                    hookedMedia.set(el, gainNode);
                }
                if (gainNode) {
                    gainNode.gain.setValueAtTime(gainVal, audioCtx.currentTime);
                }
            } catch (err) {
                // CORS korumalı medyalarda geç
            }
        });
    }

    const mediaObserver = new MutationObserver(function () {
        if (currentBoost > 100) {
            applyAudioBoost(currentBoost);
        }
    });
    onReady(() => {
        mediaObserver.observe(document.body, { childList: true, subtree: true });
    });

    // -------------------------------------------------------------------------
    // MATERIAL DESIGN 3 YÜZEN KONTROL MENÜSÜ
    // -------------------------------------------------------------------------
    function injectM3ControlDock() {
        let dockPos = GM_getValue('fp_dock_pos', 'right');
        if (!['left', 'center', 'right'].includes(dockPos)) dockPos = 'right';

        const dock = document.createElement('div');
        dock.id = 'fp-m3-dock';
        dock.setAttribute('data-fp-ui', '1');
        dock.style.cssText = `
            position: fixed; bottom: 16px; z-index: 2147483642;
            display: flex; flex-direction: column; gap: 10px;
            transition: left 0.38s cubic-bezier(0.2, 0, 0, 1), transform 0.38s cubic-bezier(0.2, 0, 0, 1);
        `;

        const volCard = document.createElement('div');
        volCard.id = 'fp-vol-card';
        volCard.style.cssText = `
            display: none; width: 270px; background: #fefbff; color: #1f1f1f;
            border-radius: 22px; padding: 16px;
            box-shadow: 0 12px 32px rgba(0,0,0,0.22); border: 1px solid #d3e3fd;
        `;
        volCard.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                <span style="font-size:14px;font-weight:600;color:#1f1f1f;">Ses Artırıcı</span>
                <span id="fp-vol-val" style="background:#1a56db;color:#fff;font-size:12px;font-weight:700;padding:3px 10px;border-radius:9999px;">%100</span>
            </div>
            <input id="fp-vol-slider" type="range" min="100" max="500" step="25" value="100" style="width:100%;accent-color:#1a56db;cursor:pointer;margin-bottom:12px;">
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:space-between;">
                ${[100, 200, 300, 500].map(v => `<button type="button" class="fp-chip ${v === 100 ? 'active' : ''}" data-boost="${v}">%${v}</button>`).join('')}
            </div>
        `;

        const bar = document.createElement('div');
        bar.style.cssText = `
            display: flex; align-items: center; gap: 6px;
            background: #fefbff; padding: 6px; border-radius: 24px;
            box-shadow: 0 6px 24px rgba(0,0,0,0.18); border: 1px solid #d3e3fd;
        `;

        const isYt = host.includes('youtube.com');

        bar.innerHTML = `
            <button id="fp-move-left" class="fp-dock-move" title="Çubuğu Sola Kaydır">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
            </button>
            ${isYt ? `<button id="fp-shorts-auto-btn" class="fp-dock-btn ${settings.ytShortsAuto ? 'active' : ''}" title="Shorts Otomatik Kaydırma" style="display:none;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" transform="rotate(90 12 12)"/></svg>
                <span>Oto Kaydır</span>
            </button>` : ''}
            <button id="fp-menu-btn" class="fp-dock-btn" title="Ayarlar (Açmak için 7 kez dokunun)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
            </button>
            <button id="fp-vol-btn" class="fp-dock-btn" title="Ses Artır (%500'e kadar)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                <span id="fp-vol-btn-lbl">%100</span>
            </button>
            ${settings.waHelper ? `<button id="fp-transfer-btn" class="fp-dock-btn" title="Telefondan Dosya Al" aria-label="Dosya Al">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 11h8V3H3v8zm2-6h4v4H5V5zm8-2v8h8V3h-8zm6 6h-4V5h4v4zM3 21h8v-8H3v8zm2-6h4v4H5v4zm13-2h-2v3h-3v2h3v3h2v-3h3v-2h-3v-3z"/></svg>
                <span>Dosya Al</span>
            </button>` : ''}
            ${settings.pdfViewer ? `<button id="fp-pdf-open-btn" class="fp-dock-btn" title="PDF Rafı" aria-label="PDF Rafı">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z"/></svg>
            </button>` : ''}
            <button id="fp-fs-btn" class="fp-dock-btn" title="Tam Ekran">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
            </button>
            <button id="fp-move-right" class="fp-dock-move" title="Çubuğu Sağa Kaydır">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
            </button>
        `;

        dock.appendChild(volCard);
        dock.appendChild(bar);
        document.body.appendChild(dock);

        const moveLeftBtn = document.getElementById('fp-move-left');
        const moveRightBtn = document.getElementById('fp-move-right');

        function applyDockPosition(pos) {
            dockPos = pos;
            GM_setValue('fp_dock_pos', pos);
            if (pos === 'left') {
                dock.style.left = '16px';
                dock.style.transform = 'translateX(0)';
                dock.style.alignItems = 'flex-start';
            } else if (pos === 'center') {
                dock.style.left = '50%';
                dock.style.transform = 'translateX(-50%)';
                dock.style.alignItems = 'center';
            } else {
                dock.style.left = 'calc(100% - 16px)';
                dock.style.transform = 'translateX(-100%)';
                dock.style.alignItems = 'flex-end';
            }
            moveLeftBtn.disabled = (pos === 'left');
            moveRightBtn.disabled = (pos === 'right');
        }

        applyDockPosition(dockPos);

        moveLeftBtn.onclick = () => {
            if (dockPos === 'right') applyDockPosition('center');
            else if (dockPos === 'center') applyDockPosition('left');
        };
        moveRightBtn.onclick = () => {
            if (dockPos === 'left') applyDockPosition('center');
            else if (dockPos === 'center') applyDockPosition('right');
        };

        const volBtn = document.getElementById('fp-vol-btn');
        const volBtnLbl = document.getElementById('fp-vol-btn-lbl');
        const volVal = document.getElementById('fp-vol-val');
        const volSlider = document.getElementById('fp-vol-slider');

        function updateBoostUi(val) {
            const v = Number(val);
            volVal.textContent = '%' + v;
            volBtnLbl.textContent = '%' + v;
            volSlider.value = v;
            volBtn.classList.toggle('active', v > 100);
            volCard.querySelectorAll('.fp-chip').forEach(c => {
                c.classList.toggle('active', Number(c.getAttribute('data-boost')) === v);
            });
            applyAudioBoost(v);
        }

        volBtn.onclick = () => {
            volCard.style.display = volCard.style.display === 'none' ? 'block' : 'none';
        };

        // Başka bir yere basınca ses artırıcı penceresi kapanır
        document.addEventListener('pointerdown', function (e) {
            if (volCard.style.display !== 'none' && !e.target.closest('#fp-vol-card') && !e.target.closest('#fp-vol-btn')) {
                volCard.style.display = 'none';
            }
        }, true);

        volSlider.oninput = (e) => updateBoostUi(e.target.value);
        volCard.querySelectorAll('.fp-chip').forEach(chip => {
            chip.onclick = () => updateBoostUi(chip.getAttribute('data-boost'));
        });

        const transferBtn = document.getElementById('fp-transfer-btn');
        if (transferBtn) transferBtn.onclick = () => {
            if (onReceiveSite()) return;
            window.open(RECEIVE_URL, '_blank');
        };
        const pdfOpenBtn = document.getElementById('fp-pdf-open-btn');
        if (pdfOpenBtn) pdfOpenBtn.onclick = openShelf;

        document.getElementById('fp-fs-btn').onclick = () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(() => {});
            } else {
                document.exitFullscreen().catch(() => {});
            }
        };

        let menuTapCount = 0;
        let menuTapTimer = null;
        document.getElementById('fp-menu-btn').onclick = () => {
            menuTapCount++;
            clearTimeout(menuTapTimer);
            menuTapTimer = setTimeout(() => {
                menuTapCount = 0;
            }, 2500);

            if (menuTapCount >= 7) {
                menuTapCount = 0;
                clearTimeout(menuTapTimer);
                showSetupModal(true);
            }
        };

        if (isYt) {
            const shortsBtn = document.getElementById('fp-shorts-auto-btn');
            shortsBtn.onclick = () => {
                settings.ytShortsAuto = !settings.ytShortsAuto;
                saveSettings(settings);
                shortsBtn.classList.toggle('active', settings.ytShortsAuto);
            };
            setInterval(() => {
                shortsBtn.style.display = location.pathname.startsWith('/shorts') ? 'inline-flex' : 'none';
            }, 600);
        }
    }

    // -------------------------------------------------------------------------
    // MATERIAL DESIGN 3 AÇILIŞ KURULUM VE AYAR EKRANI
    // -------------------------------------------------------------------------
    function showSetupModal(isEdit) {
        const existing = document.getElementById('fp-setup-overlay');
        if (existing) existing.remove();

        const current = getSettings();
        const overlay = document.createElement('div');
        overlay.id = 'fp-setup-overlay';
        overlay.setAttribute('data-fp-ui', '1');
        overlay.style.cssText = `
            position: fixed; inset: 0; z-index: 2147483647;
            background: rgba(15, 23, 42, 0.55);
            backdrop-filter: blur(4px);
            display: flex; align-items: center; justify-content: center;
            padding: 20px;
        `;

        const items = [
            { key: 'zoomBlock', title: 'Kalıcı % Yakınlaştırma Engeli', desc: 'İki parmakla geçici yakınlaştırma açık kalır, kalıcı % zoom engellenir' },
            { key: 'ytClassMode', title: 'YouTube Ders Modu', desc: 'Ana sayfa önerileri, yan liste ve yorumlar gizlenir (Shorts sekmesi açık)' },
            { key: 'ytCleanPlayer', title: 'Ek Açıklamalar ve Sinematik Işıklandırma', desc: 'YouTube oynatıcısında bu iki ayarı otomatik kapalı tutar' },
            { key: 'ytShortsAuto', title: 'Shorts Otomatik Kaydırma', desc: 'YouTube Shorts videosu bitince otomatik olarak sonraki videoya geçer' },
            { key: 'ytQuality720', title: 'YouTube 720p Sabit Kalite', desc: 'Eski tahtalarda kasmayı önlemek için video kalitesini otomatik 720p yapar' },
            { key: 'ytAdSpeedup', title: 'YouTube Reklam Hızlandırıcı', desc: 'Reklamları sessize alıp 16x hızlandırır ve atla butonuna basar' },
            { key: 'gImagesViewer', title: 'Google Görseller Tam Ekran Önizleyici', desc: 'Yan panel yerine yüksek kaliteli ve yakınlaştırılabilir önizleme açar' },
            { key: 'pdfViewer', title: 'Dokunmatik PDF Açıcı', desc: 'PDF linklerini akıcı kaydırmalı ve net yakınlaştırmalı açar' },
            { key: 'pdfAutoFullscreen', title: 'PDF Açılınca Tam Ekran', desc: 'PDF açıldığında otomatik olarak tam ekrana geçer' },
            { key: 'waHelper', title: 'QR Kodlu Dosya Aktarımı', desc: 'WhatsApp Web yerine doğrudan tahtaya güvenli dosya alma ekranı sunar' },
            { key: 'turboAnim', title: 'Animasyon Kapatıcı', desc: 'Eski akıllı tahtalarda sayfa geçişlerini hızlandırır' },
            { key: 'cookieMute', title: 'Çerez Kutusu Susturucu', desc: 'Ekranı kaplayan çerez onay pencerelerini gizler' },
            { key: 'exitGuard', title: 'Sayfadan Çıkma Koruması', desc: 'Yanlışlıkla sekme veya sayfa kapatmayı önler' },
            { key: 'dockMenu', title: 'Alt Kontrol Çubuğu (%500 Ses, Tam Ekran)', desc: 'Tahta için sola/ortaya/sağa kaydırılabilir hızlı çubuğu gösterir' }
        ];

        const switchesHtml = items.map(item => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 16px;border-radius:16px;background:#ffffff;border:1px solid #e2e8f0;">
                <div style="min-width:0;">
                    <div style="font-size:14px;font-weight:500;color:#1f1f1f;">${item.title}</div>
                    <div style="font-size:12px;color:#5e5e5e;margin-top:2px;line-height:1.35;">${item.desc}</div>
                </div>
                <label class="fp-m3-switch">
                    <input type="checkbox" data-fp-key="${item.key}" ${current[item.key] ? 'checked' : ''}>
                    <span class="fp-m3-track"><span class="fp-m3-thumb"></span></span>
                </label>
            </div>
        `).join('');

        overlay.innerHTML = `
            <div style="background:#f3f6fc;color:#1f1f1f;max-width:940px;width:100%;border-radius:28px;padding:28px;box-shadow:0 24px 48px rgba(0,0,0,0.22);max-height:92vh;display:flex;flex-direction:column;">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                    <div style="display:flex;align-items:center;gap:12px;">
                        <div style="width:44px;height:44px;border-radius:12px;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;">
                            ${FATIH_LOGO_SVG}
                        </div>
                        <div>
                            <h2 style="margin:0;font-size:22px;font-weight:500;color:#1f1f1f;">Fatih Patch</h2>
                            <div style="font-size:13px;color:#444746;">Akıllı Tahta Tarayıcı Ayarları</div>
                        </div>
                    </div>
                    ${isEdit ? `<button id="fp-close-setup" class="fp-m3-close-icon" title="Kapat">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                    </button>` : ''}
                </div>

                <div style="overflow-y:auto;padding-right:4px;margin:14px 0 18px;display:flex;flex-direction:column;gap:16px;">
                    <div style="background:#e8f0fe;border-radius:20px;padding:16px;">
                        <div style="font-size:13px;font-weight:600;color:#041e49;margin-bottom:10px;letter-spacing:0.2px;">
                            ÖNERİLEN TARAYICI EKLENTİLERİ (TEK TIKLA KUR)
                        </div>
                        <div style="display:flex;flex-wrap:wrap;gap:10px;">
                            <a href="https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh" target="_blank" rel="noopener" class="fp-m3-btn-filled" style="flex:1;min-width:220px;">
                                uBlock Origin Lite Kur
                            </a>
                            <a href="https://chromewebstore.google.com/detail/enhanced-h264ify/omkfmpieigblcllmkgbflkikinpkodlk" target="_blank" rel="noopener" class="fp-m3-btn-tonal" style="flex:1;min-width:220px;">
                                enhanced-h264ify Kur
                            </a>
                        </div>
                    </div>

                    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(360px, 1fr));gap:10px;">
                        ${switchesHtml}
                    </div>
                </div>

                <button id="fp-save-setup" class="fp-m3-btn-filled" style="width:100%;padding:14px 24px;font-size:16px;">
                    Kaydet ve Başlat
                </button>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                e.stopPropagation();
            }
        });

        if (isEdit) {
            const closeBtn = document.getElementById('fp-close-setup');
            if (closeBtn) closeBtn.onclick = () => overlay.remove();
        }

        document.getElementById('fp-save-setup').onclick = function () {
            const updated = Object.assign({}, current, { setupDone: true });
            overlay.querySelectorAll('input[data-fp-key]').forEach(cb => {
                updated[cb.getAttribute('data-fp-key')] = cb.checked;
            });
            saveSettings(updated);
            overlay.remove();
            bypassExitGuard = true;
            location.reload();
        };
    }

    // -------------------------------------------------------------------------
    // GOOGLE GÖRSELLER TAM GENİŞLİK + YÜKSEK KALİTE ÖNİZLEYİCİ
    // (Yan panel açılmaz, yalnızca "Ziyaret Et" butonuna basınca siteye gider)
    // -------------------------------------------------------------------------
    function initGoogleImagesLightbox() {
        let lightboxClosedAt = 0;

        function isGoogleImagesPage() {
            return /[?&](tbm=isch|udm=2)\b/.test(location.search);
        }

        function openImageLightbox(thumbSrc, initialHighUrl, initialRefUrl) {
            const existing = document.getElementById('fp-img-lightbox');
            if (existing) existing.remove();

            const box = document.createElement('div');
            box.id = 'fp-img-lightbox';
            box.setAttribute('data-fp-ui', '1');
            box.style.cssText = `
                position: fixed; inset: 0; z-index: 2147483646;
                background: rgba(15, 23, 42, 0.94);
                backdrop-filter: blur(6px);
                display: flex; flex-direction: column;
                overflow: hidden;
            `;

            box.innerHTML = `
                <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;">
                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                        <div id="fp-img-badge" style="background:rgba(255,255,255,0.14);color:#e2e8f0;font-size:13px;font-weight:500;padding:8px 16px;border-radius:9999px;">
                            Yüksek kalite yükleniyor...
                        </div>
                        <a id="fp-img-visit" href="#" target="_blank" rel="noopener" class="fp-m3-btn-tonal" style="display:none;padding:8px 16px;font-size:13px;">
                            Ziyaret Et
                        </a>
                    </div>
                    <button id="fp-img-close" title="Kapat" style="width:48px;height:48px;border-radius:50%;border:none;background:#b3261e;color:#fff;font-size:22px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);">
                        ✕
                    </button>
                </div>

                <div id="fp-img-stage" style="flex:1;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab;padding:12px;">
                    <img id="fp-img-el" src="${thumbSrc}" alt="" draggable="false"
                         style="max-width:94vw;max-height:78vh;object-fit:contain;border-radius:12px;transform-origin:center center;transition:transform 0.08s ease-out;user-select:none;">
                </div>

                <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 20px;">
                    <div style="display:flex;align-items:center;gap:8px;background:#fefbff;padding:6px 10px;border-radius:9999px;box-shadow:0 6px 20px rgba(0,0,0,0.35);">
                        <button id="fp-img-out" class="fp-m3-btn-tonal" style="padding:8px 16px;font-size:18px;">−</button>
                        <span id="fp-img-zoom-lbl" style="font-size:14px;font-weight:600;color:#1f1f1f;min-width:52px;text-align:center;">%100</span>
                        <button id="fp-img-in" class="fp-m3-btn-tonal" style="padding:8px 16px;font-size:18px;">+</button>
                        <button id="fp-img-reset" class="fp-m3-btn-filled" style="padding:8px 16px;">Sıfırla</button>
                    </div>
                </div>
            `;

            document.body.appendChild(box);

            const imgEl = document.getElementById('fp-img-el');
            const stage = document.getElementById('fp-img-stage');
            const badge = document.getElementById('fp-img-badge');
            const visitBtn = document.getElementById('fp-img-visit');
            const zoomLbl = document.getElementById('fp-img-zoom-lbl');

            if (initialRefUrl) {
                visitBtn.href = initialRefUrl;
                visitBtn.style.display = 'inline-flex';
            }

            let scale = 1;
            let tx = 0;
            let ty = 0;
            let dragging = false;
            let startX = 0;
            let startY = 0;
            let swappedToHighRes = false;

            function applyTransform() {
                zoomLbl.textContent = '%' + Math.round(scale * 100);
                imgEl.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
            }

            function closeBox() {
                lightboxClosedAt = Date.now();
                clearInterval(hiResTimer);
                document.removeEventListener('keydown', onKey);
                box.remove();
            }

            function onKey(e) {
                if (e.key === 'Escape') closeBox();
            }
            document.addEventListener('keydown', onKey);
            document.getElementById('fp-img-close').onclick = closeBox;

            document.getElementById('fp-img-in').onclick = () => {
                scale = Math.min(5, scale + 0.35);
                applyTransform();
            };
            document.getElementById('fp-img-out').onclick = () => {
                scale = Math.max(0.5, scale - 0.35);
                if (scale <= 1) { tx = 0; ty = 0; }
                applyTransform();
            };
            document.getElementById('fp-img-reset').onclick = () => {
                scale = 1; tx = 0; ty = 0;
                applyTransform();
            };

            stage.addEventListener('wheel', function (e) {
                e.preventDefault();
                e.stopPropagation();
                scale = Math.max(0.5, Math.min(5, scale + (e.deltaY < 0 ? 0.25 : -0.25)));
                if (scale <= 1) { tx = 0; ty = 0; }
                applyTransform();
            }, { passive: false });

            let downOnStage = false;
            let lastTapTime = 0;
            const activePointers = new Map();
            let pinchStartDist = 0;
            let pinchStartScale = 1;
            let pinchStartTx = 0;
            let pinchStartTy = 0;
            let pinchMidX = 0;
            let pinchMidY = 0;

            stage.addEventListener('pointerdown', function (e) {
                e.preventDefault();
                e.stopPropagation();
                activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

                if (activePointers.size === 1) {
                    downOnStage = (e.target === stage);
                    if (!downOnStage) {
                        dragging = true;
                        startX = e.clientX - tx;
                        startY = e.clientY - ty;
                        stage.style.cursor = 'grabbing';
                    }
                } else if (activePointers.size === 2) {
                    downOnStage = false;
                    dragging = false;
                    imgEl.style.transition = 'none';
                    const pts = Array.from(activePointers.values());
                    pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
                    pinchStartScale = scale;
                    pinchStartTx = tx;
                    pinchStartTy = ty;
                    const rect = stage.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    pinchMidX = (pts[0].x + pts[1].x) / 2 - cx;
                    pinchMidY = (pts[0].y + pts[1].y) / 2 - cy;
                }
            });

            stage.addEventListener('pointermove', function (e) {
                if (!activePointers.has(e.pointerId)) return;
                activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

                if (activePointers.size === 2) {
                    const pts = Array.from(activePointers.values());
                    const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                    const newScale = Math.max(0.5, Math.min(6, pinchStartScale * (dist / pinchStartDist)));
                    const rect = stage.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    const curMidX = (pts[0].x + pts[1].x) / 2 - cx;
                    const curMidY = (pts[0].y + pts[1].y) / 2 - cy;
                    const ratio = newScale / pinchStartScale;
                    scale = newScale;
                    if (scale <= 1) {
                        tx = 0;
                        ty = 0;
                    } else {
                        tx = curMidX - (pinchMidX - pinchStartTx) * ratio;
                        ty = curMidY - (pinchMidY - pinchStartTy) * ratio;
                    }
                    applyTransform();
                } else if (activePointers.size === 1 && dragging && scale > 1) {
                    imgEl.style.transition = 'none';
                    tx = e.clientX - startX;
                    ty = e.clientY - startY;
                    applyTransform();
                }
            });

            function onPointerEnd(e) {
                activePointers.delete(e.pointerId);
                if (activePointers.size === 1) {
                    const rem = Array.from(activePointers.values())[0];
                    dragging = true;
                    startX = rem.x - tx;
                    startY = rem.y - ty;
                } else if (activePointers.size === 0) {
                    dragging = false;
                    stage.style.cursor = 'grab';
                    imgEl.style.transition = 'transform 0.08s ease-out';
                }
            }
            stage.addEventListener('pointerup', onPointerEnd);
            stage.addEventListener('pointercancel', onPointerEnd);

            stage.addEventListener('click', function (e) {
                if (e.target === stage && downOnStage) {
                    downOnStage = false;
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                    closeBox();
                    return;
                }
                if (e.target === imgEl) {
                    const now = Date.now();
                    if (now - lastTapTime < 280) {
                        lastTapTime = 0;
                        scale = scale > 1.2 ? 1 : 2.2;
                        tx = 0;
                        ty = 0;
                        applyTransform();
                    } else {
                        lastTapTime = now;
                    }
                }
            });

            function tryLoadHighRes(url) {
                if (!url || swappedToHighRes) return;
                const loader = new Image();
                loader.onload = function () {
                    if (swappedToHighRes) return;
                    swappedToHighRes = true;
                    imgEl.src = url;
                    badge.textContent = `Yüksek Kalite (${loader.naturalWidth} × ${loader.naturalHeight})`;
                    clearInterval(hiResTimer);
                };
                loader.src = url;
            }

            if (initialHighUrl) {
                tryLoadHighRes(initialHighUrl);
            }

            const hiResTimer = setInterval(function () {
                if (swappedToHighRes) return;
                const candidates = Array.from(document.querySelectorAll('img.sFlh5c, img[jsname="kn3ccd"], img[jsname="JuXWc"]'))
                    .filter(im => !im.closest('[data-fp-ui]') && im.src && /^https?:\/\//i.test(im.src) && !/encrypted-tbn|gstatic\.com\/images/i.test(im.src));

                const best = candidates[candidates.length - 1];
                if (best && best.src !== imgEl.src) {
                    tryLoadHighRes(best.src);
                }

                // Gizli panelden Ziyaret Et linkini al
                if (!visitBtn.href || visitBtn.href.endsWith('#')) {
                    const refLink = document.querySelector('#Sva75c a[href^="http"]:not([href*="google."]), #islsp a[href^="http"]:not([href*="google."])');
                    if (refLink) {
                        visitBtn.href = refLink.href;
                        visitBtn.style.display = 'inline-flex';
                    }
                }
            }, 250);

            setTimeout(() => {
                if (!swappedToHighRes && badge) {
                    badge.textContent = 'Önizleme';
                    clearInterval(hiResTimer);
                }
            }, 6000);
        }

        // Görsel sonuçlarına tıklanınca yan paneli ve siteye gitmeyi tamamen engelle
        window.addEventListener('click', function (e) {
            if (!isGoogleImagesPage()) return;
            if (Date.now() - lightboxClosedAt < 400) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                return;
            }
            if (e.target.closest('[data-fp-ui]')) return;
            if (e.target.closest('g-scrolling-carousel, [role="navigation"], #top_nav, #hdtb, #searchform, form[role="search"]')) return;

            let thumbCard = e.target.closest('div[data-ri], div[data-tbnid], div[data-docid], div.eA0Zlc, div.ivg-i, div.F0uyec, div.isv-r');
            if (!thumbCard && e.target.closest('#rso img, #islrg img')) {
                thumbCard = e.target.closest('#rso a, #islrg a') || e.target.closest('div');
            }
            if (!thumbCard) return;

            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            const img = thumbCard.querySelector('img') || (e.target.tagName === 'IMG' ? e.target : null);
            if (!img || !img.src) return;

            let highUrl = img.getAttribute('data-iurl') || thumbCard.getAttribute('data-ou') || '';
            let refUrl = thumbCard.getAttribute('data-lpage') || '';

            const imgresLink = thumbCard.querySelector('a[href*="/imgres"]') || e.target.closest('a[href*="/imgres"]');
            if (imgresLink) {
                try {
                    const u = new URL(imgresLink.href);
                    highUrl = u.searchParams.get('imgurl') || highUrl;
                    refUrl = u.searchParams.get('imgrefurl') || refUrl;
                } catch (err) {}
            }

            if (!refUrl) {
                const extLink = thumbCard.querySelector('a[href^="http"]:not([href*="google."])') || e.target.closest('a[href^="http"]:not([href*="google."])');
                if (extLink) refUrl = extLink.href;
            }

            openImageLightbox(img.src, highUrl, refUrl);
        }, true);
    }

    // -------------------------------------------------------------------------
    // YOUTUBE YARDIMCILARI (Ek Açıklamalar/Sinematik + Reklam + Autoplay + Shorts)
    // -------------------------------------------------------------------------
    function initYouTubeHelpers() {
        let wasMutedBeforeAd = false;
        let lastShortAdvance = 0;
        let lastSetupUrl = '';

        function applyPlayerSettings() {
            if ((!settings.ytCleanPlayer && !settings.ytQuality720) || !location.pathname.startsWith('/watch')) return;
            if (lastSetupUrl === location.href) return;

            const player = document.querySelector('.html5-video-player');
            if (player && player.classList.contains('ad-showing')) return;

            const gearBtn = document.querySelector('.ytp-settings-button');
            const settingsMenu = document.querySelector('.ytp-settings-menu');
            if (!gearBtn || !settingsMenu) return;

            lastSetupUrl = location.href;

            if (settings.ytQuality720 && player) {
                try {
                    const rawPlayer = player.wrappedJSObject || player;
                    if (typeof rawPlayer.setPlaybackQualityRange === 'function') {
                        rawPlayer.setPlaybackQualityRange('hd720', 'hd720');
                    }
                    if (typeof rawPlayer.setPlaybackQuality === 'function') {
                        rawPlayer.setPlaybackQuality('hd720');
                    }
                } catch (err) {}
            }

            const prevOpacity = settingsMenu.style.opacity;
            settingsMenu.style.opacity = '0';
            settingsMenu.style.pointerEvents = 'none';

            function finishMenu() {
                if (settingsMenu.style.display !== 'none') {
                    gearBtn.click();
                }
                settingsMenu.style.opacity = prevOpacity;
                settingsMenu.style.pointerEvents = '';
            }

            gearBtn.click();
            setTimeout(() => {
                const items = Array.from(document.querySelectorAll('.ytp-panel-menu .ytp-menuitem'));
                if (settings.ytCleanPlayer) {
                    items.forEach(item => {
                        const label = (item.textContent || '').toLowerCase();
                        const checked = item.getAttribute('aria-checked') === 'true';
                        if (checked && (/ek açıklama|annotations|sinematik|ambient/i.test(label))) {
                            item.click();
                        }
                    });
                }

                if (settings.ytQuality720) {
                    const qualityItem = items.find(item => {
                        const lbl = (item.querySelector('.ytp-menuitem-label')?.textContent || item.textContent || '').trim();
                        return /^(kalite|quality)/i.test(lbl);
                    });
                    const currentQ = (qualityItem?.querySelector('.ytp-menuitem-content')?.textContent || '').trim();
                    if (qualityItem && !/720p/i.test(currentQ)) {
                        qualityItem.click();
                        setTimeout(() => {
                            const qItems = Array.from(document.querySelectorAll('.ytp-quality-menu .ytp-menuitem, .ytp-panel-menu .ytp-menuitem'));
                            const target720 = qItems.find(q => /^720p(|60)/i.test((q.textContent || '').trim()))
                                || qItems.find(q => /720p/i.test(q.textContent || ''));
                            if (target720) target720.click();
                            finishMenu();
                        }, 130);
                        return;
                    }
                }
                finishMenu();
            }, 120);
        }

        setInterval(function () {
            applyPlayerSettings();

            if (settings.ytClassMode) {
                const autoNext = document.querySelector('.ytp-autonext-toggle-button[aria-checked="true"]');
                if (autoNext) autoNext.click();
            }

            if (settings.ytAdSpeedup) {
                const player = document.querySelector('.html5-video-player');
                const video = document.querySelector('video');
                const skipBtn = document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern');

                if (skipBtn) skipBtn.click();

                if (player && player.classList.contains('ad-showing') && video) {
                    if (video.playbackRate < 10) {
                        wasMutedBeforeAd = video.muted;
                    }
                    video.muted = true;
                    video.playbackRate = 16;
                } else if (video && video.playbackRate > 4) {
                    video.playbackRate = 1;
                    video.muted = wasMutedBeforeAd;
                }
            }

            if (settings.ytShortsAuto && location.pathname.startsWith('/shorts')) {
                const activeVideo = document.querySelector('ytd-reel-video-renderer[is-active] video') || document.querySelector('ytd-shorts video');
                if (activeVideo && activeVideo.duration > 1) {
                    activeVideo.loop = false;
                    const nearEnd = activeVideo.ended || (activeVideo.currentTime >= activeVideo.duration - 0.35);
                    if (nearEnd && Date.now() - lastShortAdvance > 1500) {
                        lastShortAdvance = Date.now();
                        const nextBtn = document.querySelector('#navigation-button-down button');
                        if (nextBtn) {
                            nextBtn.click();
                        } else {
                            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40, bubbles: true }));
                        }
                    }
                }
            }
        }, 350);
    }

    // -------------------------------------------------------------------------
    // QR SVG ÜRETİCİ
    // -------------------------------------------------------------------------
    function createQrSvg(url, cellSize) {
        try {
            const qr = qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            return qr.createSvgTag({ cellSize: cellSize || 4, margin: 2 });
        } catch (err) {
            return '<div style="padding:12px;background:#f1f5f9;border-radius:12px;">' + url + '</div>';
        }
    }

    // -------------------------------------------------------------------------
    // DOSYA AKTARIMI (al.html / aktar.html) & WHATSAPP WEB YARDIMCISI
    // -------------------------------------------------------------------------
    const RECEIVE_URL = 'https://hasanbkaylan.github.io/fatih-patch/al.html';

    function onReceiveSite() {
        return location.hostname === 'hasanbkaylan.github.io' && location.pathname === '/fatih-patch/al.html';
    }

    function initWhatsAppHelper() {
        const card = document.createElement('div');
        card.id = 'fp-wa-helper';
        card.setAttribute('data-fp-ui', '1');
        card.style.cssText = `
            position: fixed; inset: 0; z-index: 2147483645;
            background: rgba(15, 23, 42, 0.6);
            backdrop-filter: blur(4px);
            display: flex; align-items: center; justify-content: center;
            padding: 20px;
        `;

        const qrSvg = createQrSvg(RECEIVE_URL, 4);

        card.innerHTML = `
            <div style="background:#fefbff;color:#1f1f1f;max-width:660px;width:100%;border-radius:28px;padding:32px;box-shadow:0 24px 48px rgba(0,0,0,0.28);text-align:center;">
                <div style="display:inline-block;background:#d3e3fd;color:#041e49;font-size:12px;font-weight:600;padding:6px 14px;border-radius:9999px;margin-bottom:12px;">
                    HIZLI TAHTA AKTARIMI
                </div>
                <h2 style="margin:0 0 8px;font-size:26px;font-weight:500;color:#1f1f1f;">WhatsApp Açmadan Dosya Gönderin</h2>
                <p style="margin:0 0 24px;font-size:16px;color:#444746;">
                    Tahtada dosya alma ekranını açın; telefonda çıkan QR kodu okutarak PDF ve dosyalarınızı doğrudan aktarın.
                </p>

                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;background:#f3f6fc;border-radius:20px;padding:24px;margin-bottom:24px;">
                    <div style="background:#ffffff;padding:12px;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
                        ${qrSvg}
                    </div>
                    <div style="flex:1;min-width:220px;text-align:left;font-size:15px;color:#1f1f1f;line-height:1.65;">
                        <div style="margin-bottom:10px;"><strong>1.</strong> Aşağıdaki düğmeden <strong>Dosya Alma Ekranını</strong> açın.</div>
                        <div><strong>2.</strong> Ekrandaki QR kodu telefon kamerasıyla okutup dosyanızı seçin; PDF’ler otomatik açılır.</div>
                    </div>
                </div>

                <div style="display:flex;flex-wrap:wrap;gap:12px;">
                    <a href="${RECEIVE_URL}" class="fp-m3-btn-filled" style="flex:2;min-width:240px;padding:16px 24px;font-size:16px;">
                        Dosya Alma Ekranını Aç
                    </a>
                    <button id="fp-wa-dismiss" class="fp-m3-btn-tonal" style="flex:1;min-width:150px;padding:16px 20px;">
                        WhatsApp'ı Aç
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(card);
        document.getElementById('fp-wa-dismiss').onclick = () => card.remove();
    }

    function initReceiveSitePdfAutoOpen() {
        const openedBlobUrls = new Set();
        let allowManualDownload = false;

        async function openReceivedPdf(blobUrl, filename) {
            try {
                const res = await fetch(blobUrl);
                const blob = await res.blob();
                const cleanName = (filename || 'gelen-dosya.pdf').replace(/\.pdf$/i, '');
                const source = 'file:' + (filename || 'gelen-dosya.pdf') + ':' + blob.size;
                const book = { id: pdfKey(source), source: source, name: cleanName, file: blob, used: Date.now() };
                try {
                    await idb('books', 'readwrite', s => s.put(book));
                    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
                } catch (err) { /* depolama doluysa yine de aç */ }
                const buf = await blob.arrayBuffer();
                autoFullscreen();
                openTouchPdfViewer({ data: new Uint8Array(buf), id: book.source, book: book.id });
            } catch (err) { /* yoksay */ }
        }

        const downloadAgainBtn = document.getElementById('downloadAgainBtn');
        if (downloadAgainBtn) {
            downloadAgainBtn.addEventListener('click', function () {
                allowManualDownload = true;
                setTimeout(() => { allowManualDownload = false; }, 200);
            }, true);
        }

        // al.html dosya geldiğinde triggerDownload ile <a download="*.pdf" href="blob:..."> tıklar
        // Tarayıcının yeni sekmede kendi PDF görüntüleyicisini açmasını engeller, sadece bizimkini açar
        document.addEventListener('click', function (e) {
            const a = e.target.closest('a[download][href^="blob:"]');
            if (!a || a.closest('[data-fp-ui]')) return;
            const name = a.getAttribute('download') || '';
            if (!/\.pdf$/i.test(name)) return;
            if (allowManualDownload) return;
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            if (openedBlobUrls.has(a.href)) return;
            openedBlobUrls.add(a.href);
            openReceivedPdf(a.href, name);
        }, true);

        // "Dosyayı Ekranda Aç" düğmesine basıldığında da PDF ise kendi PDF açıcımızda aç
        const openScreenBtn = document.getElementById('openScreenBtn');
        if (openScreenBtn) {
            openScreenBtn.addEventListener('click', function (e) {
                const nameEl = document.getElementById('fileName');
                const name = (nameEl && nameEl.textContent || '').trim();
                const lastUrl = Array.from(openedBlobUrls).pop();
                if (/\.pdf$/i.test(name) && lastUrl) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    openReceivedPdf(lastUrl, name);
                }
            }, true);
        }
    }

    // -------------------------------------------------------------------------
    // DOKUNMATİK MATERIAL DESIGN 3 PDF AÇICI
    // -------------------------------------------------------------------------
    function initPdfInterceptor() {
        document.addEventListener('click', function (e) {
            const link = e.target.closest('a[href]');
            if (!link || link.closest('[data-fp-ui]')) return;
            const url = link.href;
            if (!url || !/\.pdf(\?|#|$)/i.test(url)) return;

            e.preventDefault();
            e.stopPropagation();
            openTouchPdfViewer(url);
        }, true);
    }

    // -------------------------------------------------------------------------
    // PDF RAFI
    // Depo siteye bağlı olduğu için raf hep aynı adreste açılır (IndexedDB)
    // -------------------------------------------------------------------------
    const SHELF_URL = 'https://hasanbkaylan.github.io/fatih-patch/raf.html';

    function onShelfSite() {
        return location.hostname === 'hasanbkaylan.github.io' && location.pathname === '/fatih-patch/raf.html';
    }

    let dbPromise = null;
    function idb(store, mode, action) {
        if (!dbPromise) {
            dbPromise = new Promise((done, fail) => {
                const req = indexedDB.open('fp-raf', 1);
                req.onupgradeneeded = () => {
                    req.result.createObjectStore('books', { keyPath: 'id' });
                    req.result.createObjectStore('pages');
                };
                req.onsuccess = () => done(req.result);
                req.onerror = () => fail(req.error);
            });
        }
        return dbPromise.then(db => new Promise((done, fail) => {
            const tx = db.transaction(store, mode);
            const req = action(tx.objectStore(store));
            tx.oncomplete = () => done(req.result);
            tx.onerror = tx.onabort = () => fail(tx.error);
        }));
    }

    function openShelf() {
        if (onShelfSite()) setTimeout(showShelf, 0);
        else window.open(SHELF_URL, '_blank');
    }

    function openBook(book) {
        book.used = Date.now();
        idb('books', 'readwrite', s => s.put(book)).catch(() => {});
        autoFullscreen();
        book.file.arrayBuffer().then(buf => {
            openTouchPdfViewer({ data: new Uint8Array(buf), id: book.source, book: book.id });
        });
    }

    const PDF_CSS = `
        #fp-shelf { position:fixed; inset:0; z-index:2147483645; overflow:auto; background:#0f1218; color:#e8eaf0; }
        #fp-shelf, #fp-shelf *, #fp-pdf-overlay, #fp-pdf-overlay * { -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; -webkit-tap-highlight-color:transparent; }
        #fp-shelf img, #fp-pdf-overlay img { pointer-events:none; -webkit-user-drag:none; }
        #fp-shelf input, #fp-pdf-overlay input { -webkit-user-select:text; user-select:text; }
        #fp-shelf .fps-actions { display:flex; flex-wrap:wrap; gap:12px; align-items:center; }
        #fp-shelf .fps-full { position:fixed; top:16px; right:16px; z-index:1; display:flex; align-items:center; justify-content:center; width:56px; height:56px; border:1px solid #2b3140; border-radius:16px; background:#181c25; color:#fff; cursor:pointer; }
        #fp-dialog { position:fixed; inset:0; z-index:2147483647; display:flex; align-items:center; justify-content:center; padding:24px; background:rgba(0,0,0,.6); }
        #fp-dialog .fpd-box { width:min(440px,100%); padding:28px; border-radius:28px; background:#262b35; color:#fff; text-align:center; box-shadow:0 20px 60px rgba(0,0,0,.5); }
        #fp-dialog p { margin:0 0 24px; font-size:21px; line-height:1.4; color:#fff; }
        #fp-dialog .fpd-row { display:flex; gap:12px; }
        #fp-dialog button { flex:1; min-height:56px; border:0; border-radius:18px; background:#3a4356; color:#fff; font-size:17px; font-weight:600; cursor:pointer; }
        #fp-dialog button.fpd-ok { background:#c5362e; }
        #fp-shelf .fps-wrap { max-width:1280px; margin:0 auto; padding:88px 24px 64px; }
        #fp-shelf .fps-head { display:flex; flex-wrap:wrap; gap:16px; align-items:center; justify-content:space-between; margin-bottom:28px; }
        #fp-shelf h2 { margin:0; font-size:30px; font-weight:700; color:#fff; }
        #fp-shelf .fps-count { font-size:14px; color:#9aa3b2; }
        #fp-shelf .fps-search { height:48px; width:min(320px,100%); border-radius:24px; border:1px solid #2b3140; background:#181c25; color:#fff; padding:0 20px; font-size:16px; outline:none; }
        #fp-shelf .fps-search:focus { border-color:#7aa2ff; }
        #fp-shelf .fps-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(170px,1fr)); gap:24px; }
        #fp-shelf .fps-card { position:relative; min-width:0; }
        #fp-shelf .fps-cover { display:flex; flex-direction:column; gap:10px; align-items:center; justify-content:center; width:100%; aspect-ratio:3/4; padding:0; overflow:hidden; border:1px solid #2b3140; border-radius:18px; background:#181c25; color:#7aa2ff; font-size:16px; font-weight:600; cursor:pointer; box-shadow:0 8px 24px rgba(0,0,0,.35); transition:transform .15s,border-color .15s; }
        #fp-shelf .fps-cover:hover, #fp-shelf .fps-cover:active { transform:translateY(-4px); border-color:#7aa2ff; }
        #fp-shelf .fps-cover img { width:100%; height:100%; object-fit:cover; object-position:top; }
        #fp-shelf .fps-add { border:2px dashed #3a4356; background:transparent; box-shadow:none; }
        #fp-shelf .fps-name { margin-top:10px; font-size:15px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        #fp-shelf .fps-sub { font-size:13px; color:#9aa3b2; }
        #fp-shelf .fps-del { position:absolute; top:8px; right:8px; width:40px; height:40px; border:0; border-radius:50%; background:rgba(15,18,24,.82); color:#fff; font-size:16px; cursor:pointer; }
        #fp-pdf-overlay { position:fixed; inset:0; z-index:2147483646; display:flex; flex-direction:column; background:#1a1d24; color:#e8eaf0; touch-action:none; overscroll-behavior:none; }
        #fp-pdf-overlay * { touch-action:none; }
        #fp-pdf-overlay .fpv-bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:8px; padding:8px; }
        #fp-pdf-overlay .fpv-top { padding:8px 84px; }
        #fp-pdf-overlay .fpv-full { position:absolute; top:12px; right:12px; display:flex; align-items:center; justify-content:center; width:64px; height:64px; border:0; border-radius:18px; background:#262b35; color:#e8eaf0; cursor:pointer; }
        #fp-pdf-overlay .fpv-spot { position:absolute; top:12px; left:12px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; min-width:64px; height:64px; padding:0 8px; border:0; border-radius:18px; background:#262b35; color:#e8eaf0; font-size:12px; font-weight:600; cursor:pointer; }
        #fp-pdf-overlay .fpv-spot.on { background:#7aa2ff; color:#0b1020; }
        #fp-pdf-overlay [data-el="stage-wrap"] { position:relative; flex:1; display:flex; min-height:0; overflow:hidden; }
        #fp-spot-layer { position:absolute; inset:0; z-index:5; overflow:hidden; display:none; }
        #fp-spot-rect { position:absolute; border:2px dashed #7aa2ff; background:rgba(122,162,255,0.14); border-radius:6px; pointer-events:none; }
        #fp-spot-frame { position:absolute; z-index:1; box-shadow:0 0 0 100vmax #ffffff; border:2px solid #1a56db; border-radius:6px; pointer-events:none; }
        #fp-spot-close { position:absolute; width:36px; height:36px; border-radius:50%; border:2px solid #ffffff; background:#1f1f1f; color:#ffffff; font-size:18px; font-weight:700; line-height:1; display:flex; align-items:center; justify-content:center; cursor:pointer; pointer-events:auto; box-shadow:0 3px 10px rgba(0,0,0,0.35); }
        #fp-spot-hint { position:absolute; top:14px; left:50%; transform:translateX(-50%); background:#1f1f1f; color:#ffffff; font-size:13px; font-weight:600; padding:8px 16px; border-radius:9999px; pointer-events:none; white-space:nowrap; box-shadow:0 4px 12px rgba(0,0,0,0.3); }
        #fp-spot-ink { position:absolute; inset:0; z-index:2; width:100%; height:100%; touch-action:none; }
        #fp-pdf-overlay .fpv-group { display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:4px; padding:5px; border-radius:20px; background:#262b35; }
        #fp-pdf-overlay .fpv-group button:not([data-color]) { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; min-width:62px; height:64px; padding:0 8px; border:0; border-radius:15px; background:transparent; color:#e8eaf0; font-size:12px; font-weight:600; cursor:pointer; }
        #fp-pdf-overlay .fpv-group button.on { background:#7aa2ff; color:#0b1020; }
        #fp-pdf-overlay [data-color] { width:36px; height:36px; margin:4px; border:2px solid #fff; border-radius:50%; cursor:pointer; }
        #fp-pdf-overlay [data-color].on { box-shadow:0 0 0 3px #7aa2ff; }
        #fp-pdf-overlay [data-el="page"] { width:60px; height:40px; border:1px solid #3a4356; border-radius:12px; background:#1a1d24; color:#fff; text-align:center; font-size:16px; }
        #fp-pdf-overlay [data-el="cover"] { position:absolute; left:0; right:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; background:#1a1d24; }
    `;
    let pdfCssAdded = false;
    function addPdfCss() {
        if (!pdfCssAdded) GM_addStyle(PDF_CSS);
        pdfCssAdded = true;
    }

    // Tarayıcının küçük uyarısı yerine büyük, anlaşılır pencere
    function fpDialog(message, okText, cancelText) {
        addPdfCss();
        return new Promise(done => {
            const back = document.createElement('div');
            back.id = 'fp-dialog';
            back.setAttribute('data-fp-ui', '1');
            const box = document.createElement('div');
            box.className = 'fpd-box';
            box.setAttribute('role', 'alertdialog');
            const text = document.createElement('p');
            text.textContent = message;
            const row = document.createElement('div');
            row.className = 'fpd-row';
            const button = (label, value, cls) => {
                const el = document.createElement('button');
                el.type = 'button';
                el.textContent = label;
                el.className = cls;
                el.onclick = () => {
                    back.remove();
                    done(value);
                };
                row.appendChild(el);
            };
            if (cancelText) button(cancelText, false, '');
            button(okText, true, 'fpd-ok');
            box.append(text, row);
            back.appendChild(box);
            document.body.appendChild(back);
        });
    }

    function goFullscreen() {
        if (document.fullscreenElement) return;
        const request = document.documentElement.requestFullscreen();
        if (request) request.catch(() => {});
    }

    function autoFullscreen() {
        if (getSettings().pdfAutoFullscreen) goFullscreen();
    }

    function toggleFullscreen() {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else goFullscreen();
    }

    const FULL_ICON = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';

    async function showShelf() {
        addPdfCss();
        document.title = 'PDF Rafı';
        let shelf = document.getElementById('fp-shelf');
        if (!shelf) {
            shelf = document.createElement('div');
            shelf.id = 'fp-shelf';
            shelf.setAttribute('data-fp-ui', '1');
            shelf.addEventListener('contextmenu', e => e.preventDefault());
            document.body.appendChild(shelf);
        }
        let books = [];
        try {
            books = await idb('books', 'readonly', s => s.getAll());
        } catch (err) { /* depolama kapalı */ }
        const links = GM_getValue('fp_pdf_links', []);
        const saved = new Map(GM_getValue('fp_pdf_pages', []));

        shelf.textContent = '';
        const el = (tag, cls, text) => {
            const node = document.createElement(tag);
            if (cls) node.className = cls;
            if (text) node.textContent = text;
            return node;
        };
        const wrap = el('div', 'fps-wrap');
        const head = el('div', 'fps-head');
        const titles = el('div');
        titles.append(el('h2', '', 'PDF Rafı'), el('div', 'fps-count', (books.length + links.length) + ' belge'));
        const search = el('input', 'fps-search');
        search.type = 'search';
        search.placeholder = 'Rafta ara…';
        const full = el('button', 'fps-full');
        full.type = 'button';
        full.title = 'Tam Ekran';
        full.setAttribute('aria-label', 'Tam Ekran');
        full.innerHTML = FULL_ICON;
        full.onclick = toggleFullscreen;
        const actions = el('div', 'fps-actions');
        actions.append(search);
        head.append(titles, actions);
        const grid = el('div', 'fps-grid');
        wrap.append(head, grid);
        shelf.append(wrap, full);
        search.oninput = () => {
            const term = search.value.toLocaleLowerCase('tr');
            grid.querySelectorAll('[data-name]').forEach(c => {
                c.style.display = c.dataset.name.includes(term) ? '' : 'none';
            });
        };

        function card(name, sub, thumb, open, remove) {
            const item = el('div', 'fps-card');
            const cover = el('button', 'fps-cover');
            cover.type = 'button';
            if (thumb) {
                const img = el('img');
                img.src = thumb;
                img.alt = name;
                cover.appendChild(img);
            } else if (remove) {
                cover.textContent = 'PDF';
            } else {
                cover.classList.add('fps-add');
                cover.append(el('span', '', '＋'), el('span', '', 'PDF Ekle'));
            }
            cover.onclick = open;
            item.appendChild(cover);
            if (remove) {
                item.dataset.name = name.toLocaleLowerCase('tr');
                item.append(el('div', 'fps-name', name), el('div', 'fps-sub', sub));
                const x = el('button', 'fps-del', '✕');
                x.type = 'button';
                x.setAttribute('aria-label', 'Raftan kaldır');
                x.onclick = async () => {
                    if (!await fpDialog(name + ' raftan kaldırılsın mı?', 'Kaldır', 'Vazgeç')) return;
                    await remove();
                    showShelf();
                };
                item.appendChild(x);
            }
            grid.appendChild(item);
        }

        card('PDF Ekle', 'Bilgisayardan seç', null, pickPdfFile);
        books.sort((a, b) => b.used - a.used).forEach(book => {
            card(book.name, 'Sayfa ' + (saved.get(book.id) || 1), book.thumb, () => openBook(book), async () => {
                await idb('books', 'readwrite', s => s.delete(book.id));
                await idb('pages', 'readwrite', s => s.delete(IDBKeyRange.bound([book.id, 0], [book.id, 100000])));
            });
        });
        links.forEach(link => {
            const key = pdfKey(link.url.split('#')[0]);
            card(link.name, 'Bağlantı · Sayfa ' + (saved.get(key) || 1), null, () => openTouchPdfViewer(link.url), () => {
                GM_setValue('fp_pdf_links', GM_getValue('fp_pdf_links', []).filter(x => x.url !== link.url));
            });
        });
    }

    function pickPdfFile() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/pdf,.pdf';
        input.onchange = async function () {
            const file = input.files[0];
            if (!file) return;
            const source = 'file:' + file.name + ':' + file.size;
            const book = { id: pdfKey(source), source: source, name: file.name.replace(/\.pdf$/i, ''), file: file, used: Date.now() };
            try {
                await idb('books', 'readwrite', s => s.put(book));
                if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
                showShelf();
            } catch (err) {
                await fpDialog('PDF rafa kaydedilemedi (depolama dolu olabilir). Yine de açılacak.', 'Tamam');
            }
            openBook(book);
        };
        input.click();
    }

    // Kalınan sayfa: dosya adı/adresi açık yazılmaz, kısa bir özet (hash) saklanır
    function pdfKey(id) {
        let h = 5381;
        for (let i = 0; i < id.length; i++) h = ((h * 33) ^ id.charCodeAt(i)) >>> 0;
        return 'p' + h.toString(36);
    }

    function savePdfPage(key, page) {
        const list = GM_getValue('fp_pdf_pages', []).filter(x => x[0] !== key);
        list.unshift([key, page]);
        GM_setValue('fp_pdf_pages', list.slice(0, 50));
    }

    function loadPdfJs(callback) {
        const get = () => window.pdfjsLib || (typeof unsafeWindow !== 'undefined' ? unsafeWindow.pdfjsLib : null);
        if (get()) {
            callback(get());
            return;
        }
        const base = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
        const script = document.createElement('script');
        script.src = base + 'pdf.min.js';
        script.integrity = 'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e';
        script.crossOrigin = 'anonymous';
        script.onload = function () {
            const lib = get();
            if (lib) lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js';
            callback(lib);
        };
        script.onerror = () => callback(null);
        document.head.appendChild(script);
    }

    // Akıllı şekil: serbest çizimi çizgi, elips, dikdörtgen veya üçgene çevirir
    function recognizeShape(pts) {
        const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
        let len = 0;
        for (let i = 1; i < pts.length; i++) len += dist(pts[i - 1], pts[i]);
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
        const diag = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
        if (pts.length < 3 || diag < 0.02) return null;

        const first = pts[0], last = pts[pts.length - 1];
        if (dist(first, last) / len > 0.93) {
            const end = last.slice();
            const deg = Math.abs(Math.atan2(end[1] - first[1], end[0] - first[0]) * 180 / Math.PI);
            if (deg < 5 || deg > 175) end[1] = first[1];
            else if (Math.abs(deg - 90) < 5) end[0] = first[0];
            return [first, end];
        }
        if (dist(first, last) > diag * 0.3) return null;

        // Dış bükey zarf
        const sorted = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
        const half = list => {
            const h = [];
            list.forEach(p => {
                while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop();
                h.push(p);
            });
            h.pop();
            return h;
        };
        const hull = half(sorted).concat(half(sorted.slice().reverse()));
        if (hull.length < 3) return null;
        const area = Math.abs(hull.reduce((s, p, i) => {
            const n = hull[(i + 1) % hull.length];
            return s + p[0] * n[1] - n[0] * p[1];
        }, 0)) / 2;

        // Zarf içindeki en büyük üçgen
        const step = Math.max(1, hull.length / 40);
        const few = [];
        for (let i = 0; i < hull.length; i += step) few.push(hull[Math.floor(i)]);
        let tri = null, triArea = 0;
        for (let i = 0; i < few.length; i++) {
            for (let j = i + 1; j < few.length; j++) {
                for (let k = j + 1; k < few.length; k++) {
                    const a = Math.abs(cross(few[i], few[j], few[k])) / 2;
                    if (a > triArea) {
                        triArea = a;
                        tri = [few[i], few[j], few[k]];
                    }
                }
            }
        }

        // En küçük alanlı çevreleyen dikdörtgen
        let box = null;
        hull.forEach((p, i) => {
            const n = hull[(i + 1) % hull.length];
            const ang = Math.atan2(n[1] - p[1], n[0] - p[0]);
            const c = Math.cos(ang), s = Math.sin(ang);
            const u = hull.map(q => q[0] * c + q[1] * s), v = hull.map(q => q[1] * c - q[0] * s);
            const b = { ang: ang, u0: Math.min(...u), u1: Math.max(...u), v0: Math.min(...v), v1: Math.max(...v) };
            b.area = (b.u1 - b.u0) * (b.v1 - b.v0);
            if (!box || b.area < box.area) box = b;
        });

        // Çizim noktalarının şekle ortalama uzaklığı
        const error = shape => pts.reduce((sum, p) => sum + Math.min(...shape.slice(1).map((b, i) => {
            const a = shape[i], dx = b[0] - a[0], dy = b[1] - a[1];
            const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
            return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
        })), 0) / pts.length / diag;

        // Eksene yakınsa düzelt
        const quarter = Math.round(box.ang / (Math.PI / 2)) * (Math.PI / 2);
        const snap = Math.abs(box.ang - quarter) < 0.14;
        const at = (u, v, ang) => [u * Math.cos(ang) - v * Math.sin(ang), u * Math.sin(ang) + v * Math.cos(ang)];
        const cu = (box.u0 + box.u1) / 2, cv = (box.v0 + box.v1) / 2;
        const center = at(cu, cv, box.ang);
        const angle = snap ? quarter : box.ang;
        const ru = (box.u1 - box.u0) / 2, rv = (box.v1 - box.v0) / 2;
        const place = (u, v) => {
            const o = at(u, v, angle);
            return [center[0] + o[0], center[1] + o[1]];
        };

        let shape;
        if (triArea / area > 0.8) {
            shape = tri.concat([tri[0]]);
        } else if (area / box.area > 0.855) {
            shape = [place(-ru, -rv), place(ru, -rv), place(ru, rv), place(-ru, rv), place(-ru, -rv)];
        } else {
            const round = Math.max(ru, rv) / Math.min(ru, rv) < 1.18;
            const a = round ? (ru + rv) / 2 : ru, b = round ? a : rv;
            shape = [];
            for (let i = 0; i <= 72; i++) {
                const t = i / 72 * Math.PI * 2;
                shape.push(place(a * Math.cos(t), b * Math.sin(t)));
            }
        }
        return error(shape) < 0.06 ? shape : null;
    }

    // source: bağlantı adresi (metin) veya { data, id } (bilgisayardan seçilen dosya)
    function openTouchPdfViewer(source) {
        const url = typeof source === 'string' ? source : null;
        const key = pdfKey(url ? url.split('#')[0] : source.id);

        const old = document.getElementById('fp-pdf-overlay');
        if (old) old.fpClose(true);

        const overlay = document.createElement('div');
        overlay.id = 'fp-pdf-overlay';
        overlay.setAttribute('data-fp-ui', '1');
        addPdfCss();

        const ICONS = {
            close: '<path d="M6 6l12 12M18 6L6 18"/>',
            open: '<path d="M4 4v16M9 4v16M14 5l5 15M3 21h18"/>',
            prev: '<path d="M15 5l-7 7 7 7"/>',
            next: '<path d="M9 5l7 7-7 7"/>',
            out: '<path d="M5 12h14"/>',
            in: '<path d="M5 12h14M12 5v14"/>',
            fit: '<path d="M3 5v14M21 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3"/>',
            pan: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
            pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
            mark: '<path d="M9 14l-3 3v3h4l3-3M8 13l8-9 5 5-9 8zM15 21h6"/>',
            erase: '<path d="M8 20l-5-5L14 4l7 7-9 9zM8 10l7 7M12 20h9"/>',
            smart: '<circle cx="7" cy="7" r="4"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M17 3l4 8h-8zM3 14h7v7H3z"/>',
            undo: '<path d="M9 5L4 10l5 5M4 10h10a6 6 0 010 12h-3"/>',
            clear: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
            spot: '<rect x="3" y="3" width="18" height="18" rx="3" stroke-dasharray="4 2"/><rect x="7" y="7" width="10" height="10" rx="1.5"/>'
        };
        const b = (attr, text) => {
            const name = (attr.match(/data-(?:act|tool)="(\w+)"/) || [])[1];
            const icon = ICONS[name]
                ? `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`
                : '';
            return `<button type="button" ${attr}>${icon}${text ? `<span>${text}</span>` : ''}</button>`;
        };
        const group = html => `<div class="fpv-group">${html}</div>`;

        overlay.innerHTML = `
            <button type="button" class="fpv-spot" data-act="spot" title="Ekranın bir bölümünü vurgula" aria-label="Vurgula"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS.spot}</svg><span>Vurgula</span></button>
            <button type="button" class="fpv-full" data-act="full" title="Tam Ekran" aria-label="Tam Ekran">${FULL_ICON}</button>
            <div class="fpv-bar fpv-top">
                ${group(b('data-act="close"', 'Kapat') + b('data-act="open"', 'Raf'))}
                ${group(b('data-act="prev"', 'Önceki') + '<input data-el="page" type="number" min="1" value="1"><span data-el="total">/ …</span>' + b('data-act="next"', 'Sonraki'))}
                ${group(b('data-act="out"', 'Küçült') + '<span data-el="zoom" style="min-width:52px;text-align:center;"></span>' + b('data-act="in"', 'Büyüt') + b('data-act="fit"', 'Sığdır'))}
            </div>
            <div data-el="stage-wrap">
                <div data-el="stage" style="flex:1;overflow:auto;touch-action:none;user-select:none;">
                    <div data-el="pages" style="display:flex;flex-direction:column;align-items:center;gap:16px;padding:16px;width:max-content;min-width:100%;box-sizing:border-box;"></div>
                </div>
                <div id="fp-spot-layer"></div>
            </div>
            <div class="fpv-bar">
                ${group(b('data-tool="pan"', 'Gezin') + b('data-tool="pen"', 'Kalem') + b('data-tool="mark"', 'Fosforlu') + b('data-tool="erase"', 'Silgi') + b('data-act="smart"', 'Akıllı Şekil'))}
                ${group(['#1f1f1f', '#d32f2f', '#1a56db', '#188038', '#ffd600'].map(c => `<button type="button" data-color="${c}" aria-label="Renk" style="background:${c}"></button>`).join(''))}
                ${group(b('data-size="2"', 'İnce') + b('data-size="4"', 'Orta') + b('data-size="8"', 'Kalın'))}
                ${group(b('data-act="undo"', 'Geri Al') + b('data-act="clear"', 'Temizle'))}
            </div>
        `;
        document.body.appendChild(overlay);

        // Dosya seçiminden sonra tarayıcı izin vermezse ilk dokunuşta tam ekrana geçilir
        autoFullscreen();
        overlay.addEventListener('pointerup', e => {
            if (!e.target.closest('[data-act="close"],[data-act="open"],[data-act="full"]')) autoFullscreen();
        }, { once: true });

        const q = sel => overlay.querySelector(sel);
        const stage = q('[data-el="stage"]');
        const wrap = q('[data-el="pages"]');
        const pageInput = q('[data-el="page"]');
        const spotLayer = q('#fp-spot-layer');
        const spotBtn = q('[data-act="spot"]');

        let doc = null, scale = 1.2, current = 1, closed = false;
        let tool = 'pan', color = '#d32f2f', size = 4, smart = false;
        let spotMode = 'off'; // 'off' | 'select' | 'active'
        let spotCanvas = null, spotStrokes = [], spotStroke = null;
        const KEEP_BEFORE = 6, KEEP_AFTER = 8; // Ekrana yakın toplam ~15 sayfa
        const pages = [];       // { box, img, ink, pdf, num, w, h, strokes, url, near, loading, failed }
        let busy = false, renderTimer = null;
        const history = [];     // geri alma işlemleri
        const pointers = new Map();
        let stroke = null, pinch = null, observer = null, saveTimer = null;

        const wasFullscreen = !!document.fullscreenElement;
        overlay.addEventListener('contextmenu', e => e.preventDefault());
        overlay.addEventListener('touchstart', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
        overlay.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
        overlay.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
        overlay.addEventListener('gesturechange', e => e.preventDefault(), { passive: false });

        function shutdown(force) {
            closed = true;
            if (doc) {
                savePdfPage(key, current);
                doc.destroy();
            }
            clearTimeout(saveTimer);
            clearTimeout(renderTimer);
            pages.forEach(pg => pg.url && URL.revokeObjectURL(pg.url));
            if (observer) observer.disconnect();
            overlay.remove();
            const onShelf = document.getElementById('fp-shelf');
            if (!force && onShelf) showShelf();
            else if (!force && !wasFullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => {});
        }

        // force: sormadan kapat
        overlay.fpClose = async function (force) {
            if (!force && history.length && !await fpDialog('Çizimleriniz silinecek. Kapatılsın mı?', 'Sil ve Kapat', 'Vazgeç')) return false;
            if (!closed) shutdown(force);
            return true;
        };

        function fail(msg) {
            if (closed) return;
            if (url) {
                overlay.fpClose(true);
                window.open(url, '_blank');
            } else {
                wrap.textContent = msg;
            }
        }

        function paintButtons() {
            overlay.querySelectorAll('[data-tool],[data-size],[data-color],[data-act="smart"]').forEach(el => {
                const d = el.dataset;
                el.classList.toggle('on', d.tool === tool || Number(d.size) === size || d.color === color || (d.act === 'smart' && smart));
            });
            if (spotCanvas && spotMode === 'active') {
                spotCanvas.style.pointerEvents = (tool === 'pan') ? 'none' : 'auto';
            }
        }

        // Çizim noktaları sayfa genişliğine oranlı tutulur; yakınlaştırınca kaymaz
        function drawStroke(ctx, s, w) {
            ctx.save();
            ctx.globalAlpha = s.mark ? 0.35 : 1;
            ctx.strokeStyle = s.color;
            ctx.lineWidth = s.width * w;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            s.points.forEach((p, i) => i ? ctx.lineTo(p[0] * w, p[1] * w) : ctx.moveTo(p[0] * w, p[1] * w));
            const last = s.points[s.points.length - 1];
            ctx.lineTo(last[0] * w + 0.01, last[1] * w);
            ctx.stroke();
            ctx.restore();
        }

        // Çizim katmanı yalnızca çizim olan ve ekrana yakın sayfalarda bellek tutar
        function redraw(pg) {
            const ink = pg.ink;
            if (!pg.near || !pg.strokes.length) {
                ink.width = ink.height = 0;
                return;
            }
            const w = pg.box.clientWidth, h = pg.box.clientHeight;
            const r = Math.min(window.devicePixelRatio || 1, 2, 2000 / Math.max(w, h));
            const cw = Math.floor(w * r), ch = Math.floor(h * r);
            if (ink.width !== cw || ink.height !== ch) {
                ink.width = cw;
                ink.height = ch;
            }
            const ctx = ink.getContext('2d');
            ctx.clearRect(0, 0, cw, ch);
            pg.strokes.forEach(s => drawStroke(ctx, s, cw));
        }

        async function saveThumb(bookId, canvas) {
            const small = document.createElement('canvas');
            small.width = 200;
            small.height = Math.round(200 * canvas.height / canvas.width);
            small.getContext('2d').drawImage(canvas, 0, 0, small.width, small.height);
            const book = await idb('books', 'readonly', st => st.get(bookId)).catch(() => null);
            if (!book) return;
            book.thumb = small.toDataURL('image/jpeg', 0.7);
            await idb('books', 'readwrite', st => st.put(book)).catch(() => {});
        }

        function windowRange() {
            if (!pages.length) return [0, -1];
            const total = KEEP_BEFORE + KEEP_AFTER + 1;
            const start = Math.max(0, Math.min(pages.length - total, current - 1 - KEEP_BEFORE));
            const end = Math.min(pages.length - 1, start + total - 1);
            return [start, end];
        }

        function inWindow(idx) {
            const [start, end] = windowRange();
            return idx >= start && idx <= end;
        }

        function releasePage(pg) {
            pg.near = false;
            pg.img.removeAttribute('src');
            redraw(pg);
            if (pg.url) {
                URL.revokeObjectURL(pg.url);
                pg.url = null;
            }
            if (pg.pdf) {
                pg.pdf.cleanup();
                pg.pdf = null;
            }
        }

        function pruneWindow() {
            const [start, end] = windowRange();
            pages.forEach((pg, i) => {
                if ((i < start || i > end) && !pg.near && (pg.url || pg.pdf)) {
                    releasePage(pg);
                }
            });
        }

        // Düzleştirme: sayfa yalnızca ekrana yakın ~15 sayfalık pencerede resme çevrilir
        async function flatten(pg) {
            if (pg.loading || pg.url || closed) return;
            pg.loading = true;
            try {
                const idx = pages.indexOf(pg);
                const id = source.book ? [source.book, idx] : null;
                let blob = id ? await idb('pages', 'readonly', st => st.get(id)).catch(() => null) : null;
                if (!blob) {
                    if (!pg.pdf) pg.pdf = await doc.getPage(pg.num);
                    const base = pg.pdf.getViewport({ scale: 1 });
                    if (Math.abs(base.width - pg.w) > 1 || Math.abs(base.height - pg.h) > 1) {
                        pg.w = base.width;
                        pg.h = base.height;
                        pg.box.style.width = Math.floor(pg.w * scale) + 'px';
                        pg.box.style.height = Math.floor(pg.h * scale) + 'px';
                    }
                    const viewport = pg.pdf.getViewport({ scale: 1100 / Math.max(base.width, base.height) });
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.floor(viewport.width);
                    canvas.height = Math.floor(viewport.height);
                    await pg.pdf.render({ canvasContext: canvas.getContext('2d'), viewport: viewport }).promise;
                    blob = await new Promise(done => canvas.toBlob(done, 'image/jpeg', 0.7));
                    if (id && blob) {
                        await idb('pages', 'readwrite', st => st.put(blob, id)).catch(() => {});
                        if (id[1] === 0) await saveThumb(source.book, canvas);
                    }
                    canvas.width = canvas.height = 0;
                    pg.pdf.cleanup();
                    pg.pdf = null;
                }
                if (closed || !blob) return;
                if (!pg.near && !inWindow(idx)) return;
                pg.url = URL.createObjectURL(blob);
                if (pg.near) pg.img.src = pg.url;
            } finally {
                pg.loading = false;
            }
        }

        // Aynı anda tek sayfa: önce ekrandaki, sonra ~15 sayfalık pencere içindekiler
        function schedule(delay) {
            clearTimeout(renderTimer);
            renderTimer = setTimeout(async function () {
                if (closed || busy) return;
                if (pointers.size) return schedule(200);
                pruneWindow();
                const [start, end] = windowRange();
                const candidates = [];
                if (pages[current - 1]) candidates.push(pages[current - 1]);
                pages.forEach(p => { if (p.near) candidates.push(p); });
                for (let d = 1; d <= Math.max(KEEP_BEFORE, KEEP_AFTER) + 2; d++) {
                    if (current - 1 + d <= end) candidates.push(pages[current - 1 + d]);
                    if (current - 1 - d >= start) candidates.push(pages[current - 1 - d]);
                }
                const next = candidates.find(p => p && !p.url && !p.failed && !p.loading);
                if (!next) return;
                busy = true;
                try {
                    await flatten(next);
                } catch (err) {
                    next.failed = true;
                }
                busy = false;
                if (!closed) schedule(20);
            }, delay);
        }

        function showPage(pg) {
            pg.near = true;
            if (pg.url) pg.img.src = pg.url;
            redraw(pg);
        }

        function hidePage(pg, idx) {
            pg.near = false;
            pg.img.removeAttribute('src');
            redraw(pg);
            if (!inWindow(idx)) releasePage(pg);
        }

        function layout() {
            if (observer) observer.disconnect();
            pages.forEach(pg => {
                pg.box.style.width = Math.floor(pg.w * scale) + 'px';
                pg.box.style.height = Math.floor(pg.h * scale) + 'px';
            });
            observer = new IntersectionObserver(entries => {
                entries.forEach(en => {
                    const idx = Number(en.target.dataset.index);
                    const pg = pages[idx];
                    if (en.isIntersecting) showPage(pg);
                    else hidePage(pg, idx);
                });
                schedule(60);
            }, { root: stage, rootMargin: '600px 0px' });
            pages.forEach(pg => observer.observe(pg.box));
            q('[data-el="zoom"]').textContent = '%' + Math.round(scale * 100);
        }

        function goTo(num) {
            if (!pages.length) return;
            current = Math.min(pages.length, Math.max(1, Math.round(num) || 1));
            pageInput.value = current;
            stage.scrollTop += pages[current - 1].box.getBoundingClientRect().top - stage.getBoundingClientRect().top - 8;
            savePdfPage(key, current);
            pruneWindow();
            schedule(0);
        }

        // (x, y): yakınlaştırma sırasında sabit kalacak ekran noktası
        function zoomTo(next, x, y) {
            if (!pages.length) return;
            next = Math.min(4, Math.max(0.4, next));
            const r = stage.getBoundingClientRect();
            if (x === undefined) {
                x = r.left + r.width / 2;
                y = r.top + r.height / 2;
            }
            let pg = pages[0];
            pages.forEach(p => {
                if (p.box.getBoundingClientRect().top <= y) pg = p;
            });
            const before = pg.box.getBoundingClientRect();
            const fx = (x - before.left) / before.width;
            const fy = (y - before.top) / before.height;
            scale = next;
            layout();
            const after = pg.box.getBoundingClientRect();
            stage.scrollLeft += after.left + fx * after.width - x;
            stage.scrollTop += after.top + fy * after.height - y;
        }

        function fit() {
            if (!pages.length) return;
            scale = Math.min(4, Math.max(0.4, (stage.clientWidth - 32) / pages[current - 1].w));
            layout();
            goTo(current);
        }

        stage.addEventListener('scroll', function () {
            if (!pages.length) return;
            const mid = stage.getBoundingClientRect().top + stage.clientHeight / 3;
            let n = 1;
            pages.forEach((pg, i) => {
                if (pg.box.getBoundingClientRect().top <= mid) n = i + 1;
            });
            current = n;
            if (document.activeElement !== pageInput) pageInput.value = n;
            clearTimeout(saveTimer);
            saveTimer = setTimeout(() => savePdfPage(key, current), 500);
            pruneWindow();
            if (!busy) schedule(120);
        });

        function point(pg, e) {
            const r = pg.box.getBoundingClientRect();
            return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width];
        }

        function eraseAt(pg, e) {
            const p = point(pg, e);
            const radius = 16 / pg.box.clientWidth;
            for (let i = pg.strokes.length - 1; i >= 0; i--) {
                const s = pg.strokes[i];
                const hit = s.points.some((a, j) => {
                    const c = s.points[j + 1] || a;
                    const dx = c[0] - a[0], dy = c[1] - a[1];
                    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
                    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy) <= radius + s.width / 2;
                });
                if (hit) {
                    pg.strokes.splice(i, 1);
                    history.push({ pg: pg, removed: [s], index: i });
                    redraw(pg);
                }
            }
        }

        function pinchState() {
            const [a, b2] = [...pointers.values()];
            return { d: Math.hypot(a.x - b2.x, a.y - b2.y) || 1, x: (a.x + b2.x) / 2, y: (a.y + b2.y) / 2 };
        }

        stage.addEventListener('pointerdown', function (e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const onPage = e.target.closest('[data-index]');
            // Fare ile kaydırma çubuğuna basıldıysa karışma; dokunmatikte kenar boşlukları da yakala
            if (e.pointerType === 'mouse' && !onPage && e.target === stage) return;
            try { stage.setPointerCapture(e.pointerId); } catch (err) { /* yoksay */ }
            pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

            if (pointers.size === 2) {
                // İkinci parmak geldi: yarım kalan çizgiyi iptal et, yakınlaştırmaya geç
                if (stroke) {
                    stroke.pg.strokes.pop();
                    redraw(stroke.pg);
                    stroke = null;
                }
                const s = pinchState();
                const r = wrap.getBoundingClientRect();
                wrap.style.transformOrigin = (s.x - r.left) + 'px ' + (s.y - r.top) + 'px';
                pinch = { start: s, now: s };
                return;
            }
            if (pointers.size > 2 || !onPage) return;

            const pg = pages[Number(onPage.dataset.index)];
            if (tool === 'erase') {
                stroke = { pg: pg, id: e.pointerId, erase: true };
                eraseAt(pg, e);
            } else if (tool !== 'pan') {
                const mark = tool === 'mark';
                const s = {
                    color: color,
                    mark: mark,
                    width: (mark ? size * 4 : size) / pg.box.clientWidth,
                    points: [point(pg, e)]
                };
                pg.strokes.push(s);
                stroke = { pg: pg, id: e.pointerId, s: s };
                redraw(pg);
            }
        });

        stage.addEventListener('pointermove', function (e) {
            const prev = pointers.get(e.pointerId);
            if (!prev) return;
            pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

            if (pinch) {
                if (pointers.size < 2) return;
                pinch.now = pinchState();
                const s = pinch.start;
                wrap.style.transform = `translate(${pinch.now.x - s.x}px, ${pinch.now.y - s.y}px) scale(${pinch.now.d / s.d})`;
            } else if (stroke && stroke.id === e.pointerId) {
                if (stroke.erase) {
                    eraseAt(stroke.pg, e);
                } else {
                    stroke.s.points.push(point(stroke.pg, e));
                    redraw(stroke.pg);
                }
            } else if (tool === 'pan') {
                stage.scrollLeft -= e.clientX - prev.x;
                stage.scrollTop -= e.clientY - prev.y;
            }
        });

        function endPointer(e) {
            if (!pointers.delete(e.pointerId)) return;
            if (stroke && stroke.id === e.pointerId) {
                if (!stroke.erase) {
                    const shape = smart && e.type === 'pointerup' && recognizeShape(stroke.s.points);
                    if (shape) {
                        stroke.s.points = shape;
                        redraw(stroke.pg);
                    }
                    history.push({ pg: stroke.pg, added: stroke.s });
                }
                stroke = null;
            }
            if (pinch && pointers.size < 2) {
                const { start, now } = pinch;
                pinch = null;
                wrap.style.transform = '';
                stage.scrollLeft -= now.x - start.x;
                stage.scrollTop -= now.y - start.y;
                zoomTo(scale * now.d / start.d, now.x, now.y);
                pointers.clear();
            }
        }
        stage.addEventListener('pointerup', endPointer);
        stage.addEventListener('pointercancel', endPointer);

        overlay.addEventListener('click', function (e) {
            const el = e.target.closest('button');
            if (!el) return;
            const d = el.dataset;
            if (spotMode === 'select' && d.act !== 'spot') {
                clearSpot();
            }
            if (d.tool) tool = d.tool;
            if (d.color) {
                color = d.color;
                if (tool !== 'mark') tool = 'pen';
            }
            if (d.size) size = Number(d.size);
            if (d.act === 'smart') {
                smart = !smart;
                if (smart && tool !== 'mark') tool = 'pen';
            }
            paintButtons();

            if (d.act === 'spot') {
                if (spotMode === 'off') startSpotSelect();
                else clearSpot();
            }
            if (d.act === 'full') toggleFullscreen();
            if (d.act === 'close') overlay.fpClose();
            if (d.act === 'open') overlay.fpClose().then(ok => ok && openShelf());
            if (d.act === 'prev') goTo(current - 1);
            if (d.act === 'next') goTo(current + 1);
            if (d.act === 'in') zoomTo(scale + 0.25);
            if (d.act === 'out') zoomTo(scale - 0.25);
            if (d.act === 'fit') fit();
            if (d.act === 'undo' && history.length) {
                const op = history.pop();
                if (op.spot) {
                    if (op.added) {
                        const idx = spotStrokes.indexOf(op.added);
                        if (idx >= 0) spotStrokes.splice(idx, 1);
                    } else {
                        spotStrokes.splice(op.index, 0, ...op.removed);
                    }
                    redrawSpot();
                } else {
                    if (op.added) op.pg.strokes.splice(op.pg.strokes.indexOf(op.added), 1);
                    else op.pg.strokes.splice(op.index, 0, ...op.removed);
                    redraw(op.pg);
                }
            }
            if (d.act === 'clear') {
                if (spotMode === 'active' && spotStrokes.length) {
                    history.push({ spot: true, removed: spotStrokes.splice(0), index: 0 });
                    redrawSpot();
                } else if (pages.length) {
                    const pg = pages[current - 1];
                    if (pg.strokes.length) {
                        history.push({ pg: pg, removed: pg.strokes.splice(0), index: 0 });
                        redraw(pg);
                    }
                }
            }
        });

        pageInput.addEventListener('change', () => goTo(Number(pageInput.value)));
        paintButtons();
        wrap.textContent = 'PDF yükleniyor...';

        function redrawSpot() {
            if (!spotCanvas) return;
            const w = spotLayer.clientWidth, h = spotLayer.clientHeight;
            if (!w || !h) return;
            const r = Math.min(window.devicePixelRatio || 1, 2);
            const cw = Math.floor(w * r), ch = Math.floor(h * r);
            if (spotCanvas.width !== cw || spotCanvas.height !== ch) {
                spotCanvas.width = cw;
                spotCanvas.height = ch;
            }
            const ctx = spotCanvas.getContext('2d');
            ctx.clearRect(0, 0, cw, ch);
            spotStrokes.forEach(s => drawStroke(ctx, s, cw));
        }

        function clearSpot() {
            spotMode = 'off';
            spotCanvas = null;
            spotStrokes = [];
            spotStroke = null;
            spotLayer.style.display = 'none';
            spotLayer.style.pointerEvents = 'none';
            spotLayer.style.background = 'transparent';
            spotLayer.textContent = '';
            spotBtn.classList.remove('on');
        }

        function preventTouchScroll(e) {
            if (spotMode === 'select') e.preventDefault();
        }
        spotLayer.addEventListener('touchstart', preventTouchScroll, { passive: false });
        spotLayer.addEventListener('touchmove', preventTouchScroll, { passive: false });

        function startSpotSelect() {
            spotMode = 'select';
            spotBtn.classList.add('on');
            spotLayer.textContent = '';
            spotLayer.style.display = 'block';
            spotLayer.style.pointerEvents = 'auto';
            spotLayer.style.touchAction = 'none';
            spotLayer.style.cursor = 'crosshair';
            spotLayer.style.background = 'rgba(15, 23, 42, 0.18)';

            const hint = document.createElement('div');
            hint.id = 'fp-spot-hint';
            hint.textContent = 'Vurgulanacak alanı seçin (iptal için dokunun)';
            const rectEl = document.createElement('div');
            rectEl.id = 'fp-spot-rect';
            rectEl.style.display = 'none';
            spotLayer.append(hint, rectEl);

            let dragId = null, sx = 0, sy = 0, cx = 0, cy = 0;

            function boxCoords(e) {
                const r = spotLayer.getBoundingClientRect();
                return [
                    Math.max(0, Math.min(r.width, e.clientX - r.left)),
                    Math.max(0, Math.min(r.height, e.clientY - r.top))
                ];
            }

            function drawRect() {
                const x = Math.min(sx, cx), y = Math.min(sy, cy);
                const w = Math.abs(cx - sx), h = Math.abs(cy - sy);
                rectEl.style.left = x + 'px';
                rectEl.style.top = y + 'px';
                rectEl.style.width = w + 'px';
                rectEl.style.height = h + 'px';
                return { x, y, w, h };
            }

            spotLayer.onpointerdown = function (e) {
                if (spotMode !== 'select' || dragId !== null) return;
                e.preventDefault();
                e.stopPropagation();
                dragId = e.pointerId;
                try { spotLayer.setPointerCapture(dragId); } catch (err) {}
                [sx, sy] = boxCoords(e);
                cx = sx;
                cy = sy;
                rectEl.style.display = 'block';
                drawRect();
            };

            spotLayer.onpointermove = function (e) {
                if (spotMode !== 'select' || e.pointerId !== dragId) return;
                e.preventDefault();
                e.stopPropagation();
                [cx, cy] = boxCoords(e);
                drawRect();
            };

            function finishSelect(e) {
                if (spotMode !== 'select' || e.pointerId !== dragId) return;
                e.preventDefault();
                e.stopPropagation();
                dragId = null;
                [cx, cy] = boxCoords(e);
                const box = drawRect();
                if (box.w < 24 || box.h < 24) {
                    clearSpot();
                    return;
                }
                activateSpot(box);
            }
            spotLayer.onpointerup = finishSelect;
            spotLayer.onpointercancel = finishSelect;
        }

        function activateSpot(box) {
            spotMode = 'active';
            spotStrokes = [];
            spotStroke = null;
            spotLayer.onpointerdown = spotLayer.onpointermove = spotLayer.onpointerup = spotLayer.onpointercancel = null;
            spotLayer.textContent = '';
            spotLayer.style.display = 'block';
            spotLayer.style.pointerEvents = 'none';
            spotLayer.style.cursor = '';
            spotLayer.style.background = 'transparent';

            const frame = document.createElement('div');
            frame.id = 'fp-spot-frame';
            frame.style.left = box.x + 'px';
            frame.style.top = box.y + 'px';
            frame.style.width = box.w + 'px';
            frame.style.height = box.h + 'px';

            const ink = document.createElement('canvas');
            ink.id = 'fp-spot-ink';
            spotCanvas = ink;

            function spotPoint(e) {
                const r = spotLayer.getBoundingClientRect();
                return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width];
            }

            function eraseSpotAt(e) {
                const p = spotPoint(e);
                const radius = 16 / (spotLayer.clientWidth || 1);
                for (let i = spotStrokes.length - 1; i >= 0; i--) {
                    const s = spotStrokes[i];
                    const hit = s.points.some((a, j) => {
                        const c = s.points[j + 1] || a;
                        const dx = c[0] - a[0], dy = c[1] - a[1];
                        const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
                        return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy) <= radius + s.width / 2;
                    });
                    if (hit) {
                        spotStrokes.splice(i, 1);
                        history.push({ spot: true, removed: [s], index: i });
                        redrawSpot();
                    }
                }
            }

            ink.addEventListener('pointerdown', function (e) {
                if (spotMode !== 'active' || tool === 'pan') return;
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                e.preventDefault();
                e.stopPropagation();
                try { ink.setPointerCapture(e.pointerId); } catch (err) {}
                if (tool === 'erase') {
                    spotStroke = { id: e.pointerId, erase: true };
                    eraseSpotAt(e);
                } else {
                    const mark = tool === 'mark';
                    const s = {
                        color: color,
                        mark: mark,
                        width: (mark ? size * 4 : size) / (spotLayer.clientWidth || 1),
                        points: [spotPoint(e)]
                    };
                    spotStrokes.push(s);
                    spotStroke = { id: e.pointerId, s: s };
                    redrawSpot();
                }
            });

            ink.addEventListener('pointermove', function (e) {
                if (!spotStroke || spotStroke.id !== e.pointerId) return;
                e.preventDefault();
                e.stopPropagation();
                if (spotStroke.erase) {
                    eraseSpotAt(e);
                } else {
                    spotStroke.s.points.push(spotPoint(e));
                    redrawSpot();
                }
            });

            function endSpotStroke(e) {
                if (!spotStroke || spotStroke.id !== e.pointerId) return;
                if (!spotStroke.erase) {
                    const shape = smart && e.type === 'pointerup' && recognizeShape(spotStroke.s.points);
                    if (shape) {
                        spotStroke.s.points = shape;
                        redrawSpot();
                    }
                    history.push({ spot: true, added: spotStroke.s });
                }
                spotStroke = null;
            }
            ink.addEventListener('pointerup', endSpotStroke);
            ink.addEventListener('pointercancel', endSpotStroke);

            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.id = 'fp-spot-close';
            closeBtn.title = 'Vurguyu Kaldır';
            closeBtn.setAttribute('aria-label', 'Vurguyu Kaldır');
            closeBtn.textContent = '✕';

            const lr = spotLayer.getBoundingClientRect();
            const nearTop = box.y < 22;
            const nearRight = (box.x + box.w + 20) > lr.width;
            closeBtn.style.zIndex = '3';
            closeBtn.style.top = (nearTop ? box.y + 6 : box.y - 18) + 'px';
            closeBtn.style.left = (nearRight ? box.x + box.w - 42 : box.x + box.w - 18) + 'px';
            closeBtn.onclick = e => {
                e.stopPropagation();
                clearSpot();
            };

            spotLayer.append(frame, ink, closeBtn);
            // Vurgu seçilince doğrudan kalemle yazmaya geç (ekran kaymasını önler)
            tool = 'pen';
            paintButtons();
        }

        function load(pdfjsLib, data) {
            // isEvalSupported: false -> pdf.js 3.x güvenlik açığına (CVE-2024-4367) karşı
            pdfjsLib.getDocument({ data: data, isEvalSupported: false }).promise.then(async function (loaded) {
                if (closed) return loaded.destroy();
                doc = loaded;
                const firstPdf = await doc.getPage(1);
                if (closed) return;
                const firstVp = firstPdf.getViewport({ scale: 1 });
                const defW = firstVp.width, defH = firstVp.height;
                const list = [];
                for (let n = 1; n <= doc.numPages; n++) {
                    const box = document.createElement('div');
                    box.dataset.index = n - 1;
                    box.style.cssText = 'position:relative;flex:none;background:#fff;box-shadow:0 4px 16px rgba(0,0,0,0.12);';
                    const img = document.createElement('img');
                    img.alt = '';
                    img.draggable = false;
                    const ink = document.createElement('canvas');
                    img.style.cssText = ink.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;';
                    ink.width = ink.height = 0;
                    box.append(img, ink);
                    list.push({ box: box, img: img, ink: ink, pdf: n === 1 ? firstPdf : null, num: n, w: defW, h: defH, strokes: [], url: null, near: false, loading: false, failed: false });
                }
                pages.push(...list);
                wrap.textContent = '';
                pages.forEach(pg => wrap.appendChild(pg.box));
                q('[data-el="total"]').textContent = '/ ' + pages.length;
                const saved = GM_getValue('fp_pdf_pages', []).find(x => x[0] === key);
                layout();
                goTo(saved ? saved[1] : 1);
                if (url) {
                    const links = GM_getValue('fp_pdf_links', []).filter(x => x.url !== url);
                    let name = url.split(/[?#]/)[0].split('/').pop();
                    try { name = decodeURIComponent(name); } catch (err) { /* yoksay */ }
                    links.unshift({ url: url, name: name });
                    GM_setValue('fp_pdf_links', links.slice(0, 20));
                }
            }).catch(() => fail('PDF açılamadı. Dosya bozuk veya parolalı olabilir.'));
        }

        loadPdfJs(function (pdfjsLib) {
            if (closed) return;
            if (!pdfjsLib) return fail('PDF bileşeni yüklenemedi. Bu site engelliyor olabilir, başka bir sekmede deneyin.');
            if (!url) return load(pdfjsLib, source.data);
            GM_xmlhttpRequest({
                method: 'GET',
                url: url,
                responseType: 'arraybuffer',
                onload: res => (res.status >= 200 && res.status < 400 && res.response)
                    ? load(pdfjsLib, res.response)
                    : fail(),
                onerror: () => fail()
            });
        });
    }
})();