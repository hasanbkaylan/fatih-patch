// ==UserScript==
// @name         Fatih Patch - Akıllı Tahta Tarayıcı Paketi
// @namespace    https://github.com/hasanbkaylan/fatih-patch
// @version      1.6.7
// @description  Akıllı tahtalar için Material Design 3 arayüzlü kalıcı % zoom engeli, YouTube Ders Modu + Shorts Oto-Kaydırıcı + Ek Açıklama/Sinematik Kapatıcı, %500 Ses Artırıcı, Google Görseller Tam Ekran Önizleyici, animasyon kapatıcı, çerez susturucu, dokunmatik PDF açıcı, sadeleştirilmiş QR kodlu dosya paylaşımı ve sola/ortaya/sağa kaydırılabilir kontrol çubuğu.
// @icon         data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="230" fill="%231F2A37"/><g transform="translate(-25 25)"><g transform="translate(580 285) rotate(-5)"><rect x="-260" y="-77" width="540" height="190" rx="95" fill="%23000" opacity=".22"/><rect x="-270" y="-95" width="540" height="190" rx="95" fill="%23EDB183"/><circle cx="-220" cy="-30" r="9" fill="%23C98455"/><circle cx="-176" cy="-30" r="9" fill="%23C98455"/><circle cx="-198" cy="0" r="9" fill="%23C98455"/><circle cx="-220" cy="30" r="9" fill="%23C98455"/><circle cx="-176" cy="30" r="9" fill="%23C98455"/><circle cx="176" cy="-30" r="9" fill="%23C98455"/><circle cx="220" cy="-30" r="9" fill="%23C98455"/><circle cx="198" cy="0" r="9" fill="%23C98455"/><circle cx="176" cy="30" r="9" fill="%23C98455"/><circle cx="220" cy="30" r="9" fill="%23C98455"/><rect x="-27" y="-72" width="144" height="144" rx="26" fill="%23FBE3CB"/></g><g transform="translate(535 520) rotate(4)"><rect x="-215" y="-77" width="450" height="190" rx="95" fill="%23000" opacity=".22"/><rect x="-225" y="-95" width="450" height="190" rx="95" fill="%23EDB183"/><circle cx="-175" cy="-30" r="9" fill="%23C98455"/><circle cx="-131" cy="-30" r="9" fill="%23C98455"/><circle cx="-153" cy="0" r="9" fill="%23C98455"/><circle cx="-175" cy="30" r="9" fill="%23C98455"/><circle cx="-131" cy="30" r="9" fill="%23C98455"/><circle cx="131" cy="-30" r="9" fill="%23C98455"/><circle cx="175" cy="-30" r="9" fill="%23C98455"/><circle cx="153" cy="0" r="9" fill="%23C98455"/><circle cx="131" cy="30" r="9" fill="%23C98455"/><circle cx="175" cy="30" r="9" fill="%23C98455"/><rect x="-32" y="-72" width="144" height="144" rx="26" fill="%23FBE3CB"/></g><g transform="translate(370 500) rotate(-87)"><rect x="-340" y="-77" width="700" height="190" rx="95" fill="%23000" opacity=".22"/><rect x="-350" y="-95" width="700" height="190" rx="95" fill="%23EDB183"/><circle cx="-300" cy="-30" r="9" fill="%23C98455"/><circle cx="-256" cy="-30" r="9" fill="%23C98455"/><circle cx="-278" cy="0" r="9" fill="%23C98455"/><circle cx="-300" cy="30" r="9" fill="%23C98455"/><circle cx="-256" cy="30" r="9" fill="%23C98455"/><circle cx="256" cy="-30" r="9" fill="%23C98455"/><circle cx="300" cy="-30" r="9" fill="%23C98455"/><circle cx="278" cy="0" r="9" fill="%23C98455"/><circle cx="256" cy="30" r="9" fill="%23C98455"/><circle cx="300" cy="30" r="9" fill="%23C98455"/><rect x="-172" y="-72" width="144" height="144" rx="26" fill="%23FBE3CB"/></g></g></svg>
// @match        *://*/*
// @updateURL    https://raw.githubusercontent.com/hasanbkaylan/fatih-patch/main/fatih-patch.user.js
// @downloadURL  https://raw.githubusercontent.com/hasanbkaylan/fatih-patch/main/fatih-patch.user.js
// @require      https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js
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
        exitGuard: true,
        pdfViewer: true,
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
    if (settings.exitGuard && !host.includes('speedyshare.app')) {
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

    if (settings.waHelper && host.includes('speedyshare.app')) {
        earlyCss += `
            footer, nav, header {
                display: none !important;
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

        if (settings.waHelper && host.includes('speedyshare.app')) {
            initSpeedyShareCleaner();
        }

        if (settings.pdfViewer) {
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
                if (!gainNode && percent > 100) {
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
            { key: 'waHelper', title: 'QR Kodlu Dosya Paylaşımı (SpeedyShare)', desc: 'WhatsApp Web yerine sadeleştirilmiş dosya alma ekranı sunar' },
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
    // WHATSAPP WEB -> MATERIAL DESIGN 3 DOSYA PAYLAŞIM KARTI
    // -------------------------------------------------------------------------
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

        const qrSvg = createQrSvg('https://speedyshare.app', 5);

        card.innerHTML = `
            <div style="background:#fefbff;color:#1f1f1f;max-width:660px;width:100%;border-radius:28px;padding:32px;box-shadow:0 24px 48px rgba(0,0,0,0.28);text-align:center;">
                <div style="display:inline-block;background:#d3e3fd;color:#041e49;font-size:12px;font-weight:600;padding:6px 14px;border-radius:9999px;margin-bottom:12px;">
                    HIZLI TAHTA AKTARIMI
                </div>
                <h2 style="margin:0 0 8px;font-size:26px;font-weight:500;color:#1f1f1f;">WhatsApp Açmadan Dosya Gönderin</h2>
                <p style="margin:0 0 24px;font-size:16px;color:#444746;">
                    PDF veya başka dosyanızı bu QR kod ile tahtaya gönderebilirsiniz.
                </p>

                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px;background:#f3f6fc;border-radius:20px;padding:24px;margin-bottom:24px;">
                    <div style="background:#ffffff;padding:12px;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
                        ${qrSvg}
                    </div>
                    <div style="flex:1;min-width:220px;text-align:left;font-size:15px;color:#1f1f1f;line-height:1.65;">
                        <div style="margin-bottom:10px;"><strong>1.</strong> Telefon kamerasıyla QR kodu okutun ve dosyanızı seçin.</div>
                        <div><strong>2.</strong> Telefonda çıkan <strong>6 haneli kodu</strong> aşağıdaki ekrana girin.</div>
                    </div>
                </div>

                <div style="display:flex;flex-wrap:wrap;gap:12px;">
                    <a href="https://speedyshare.app/join" class="fp-m3-btn-filled" style="flex:2;min-width:240px;padding:16px 24px;font-size:16px;">
                        6 Haneli Kodu Gir ve Dosyayı Al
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

    // -------------------------------------------------------------------------
    // SPEEDYSHARE SADELEŞTİRME: KOD GİRİLİNCE SADECE GELEN DOSYALAR GÖRÜNÜR
    // -------------------------------------------------------------------------
    function initSpeedyShareCleaner() {
        const headerCard = document.createElement('div');
        headerCard.id = 'fp-ss-bar';
        headerCard.setAttribute('data-fp-ui', '1');
        headerCard.style.cssText = `
            width: 100%; background: #f3f6fc; border-bottom: 1px solid #d3e3fd;
            padding: 16px 24px; display: flex; flex-wrap: wrap;
            align-items: center; justify-content: center; gap: 20px;
        `;

        const qrSvg = createQrSvg('https://speedyshare.app', 3);

        headerCard.innerHTML = `
            <div style="background:#ffffff;padding:8px;border-radius:14px;box-shadow:0 2px 8px rgba(0,0,0,0.08);flex-shrink:0;">
                ${qrSvg}
            </div>
            <div style="max-width:560px;">
                <div style="font-size:18px;font-weight:600;color:#1e40af;margin-bottom:4px;">
                    PDF veya başka dosyanızı bu QR kod ile tahtaya gönderebilirsiniz
                </div>
                <div style="font-size:14px;color:#334155;line-height:1.5;">
                    1. Telefon kamerasıyla QR kodu okutup dosyayı seçin. 2. Telefonda çıkan 6 haneli kodu girin; gelen dosyalar hemen aşağıda listelenecektir.
                </div>
            </div>
        `;

        document.body.insertBefore(headerCard, document.body.firstChild);

        function cleanSpeedyShareDom() {
            const allBlocks = document.querySelectorAll('section, article, div, button, a');
            let isReceivingSession = false;

            allBlocks.forEach(el => {
                if (el.closest('[data-fp-ui]')) return;
                const txt = (el.textContent || '').trim();

                if (/^Got your files\?/i.test(txt) && txt.length < 180) {
                    isReceivingSession = true;
                    el.classList.add('fp-ss-hidden');
                }
                if (/^Step 2:\s*Share Your QR Code/i.test(txt) && txt.length < 400) {
                    isReceivingSession = true;
                    el.classList.add('fp-ss-hidden');
                }
                if (/^(About Speedy Share|Popular ways to use SpeedyShare|FAQs|Fast, simple, and private)/i.test(txt) && el.tagName !== 'BODY' && el.tagName !== 'MAIN') {
                    el.classList.add('fp-ss-hidden');
                }
                if (/^Help us/i.test(txt) && txt.length < 40) {
                    el.classList.add('fp-ss-hidden');
                }
            });

            if (isReceivingSession) {
                document.querySelectorAll('h1, h2, h3, p, div').forEach(el => {
                    if (el.closest('[data-fp-ui]')) return;
                    const txt = (el.textContent || '').trim();
                    if (/^(Step 1:\s*Upload Your Files|Select the files you want to share|Up to 2GB per file\.|Drag & drop to Upload here)/i.test(txt) && txt.length < 160) {
                        el.classList.add('fp-ss-hidden');
                    }
                });
            }
        }

        cleanSpeedyShareDom();
        const ssObserver = new MutationObserver(cleanSpeedyShareDom);
        ssObserver.observe(document.body, { childList: true, subtree: true });
        setInterval(cleanSpeedyShareDom, 1000);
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

    function loadPdfJs(callback) {
        if (window.pdfjsLib) {
            callback(window.pdfjsLib);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
        script.onload = function () {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc =
                'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
            callback(window.pdfjsLib);
        };
        script.onerror = () => callback(null);
        document.head.appendChild(script);
    }

    function openTouchPdfViewer(pdfUrl) {
        const existing = document.getElementById('fp-pdf-overlay');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'fp-pdf-overlay';
        overlay.setAttribute('data-fp-ui', '1');
        overlay.style.cssText = `
            position: fixed; inset: 0; z-index: 2147483646;
            background: #e9eef6; color: #1f1f1f;
            display: flex; flex-direction: column;
        `;

        overlay.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;background:#fefbff;border-bottom:1px solid #cbd5e1;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:12px;">
                    <button id="fp-pdf-close" class="fp-m3-btn-filled" style="background:#b3261e;padding:10px 18px;">Kapat</button>
                    <span id="fp-pdf-status" style="font-size:14px;font-weight:500;color:#444746;">PDF yükleniyor...</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                    <button id="fp-pdf-out" class="fp-m3-btn-tonal" style="padding:10px 16px;font-size:18px;">−</button>
                    <span id="fp-pdf-zoom-lbl" style="font-size:15px;font-weight:600;min-width:54px;text-align:center;">%120</span>
                    <button id="fp-pdf-in" class="fp-m3-btn-tonal" style="padding:10px 16px;font-size:18px;">+</button>
                    <button id="fp-pdf-fit" class="fp-m3-btn-filled" style="padding:10px 18px;">Sığdır</button>
                    <a href="${pdfUrl}" download class="fp-m3-btn-outlined" style="padding:10px 18px;">İndir</a>
                </div>
            </div>
            <div id="fp-pdf-pages" style="flex:1;overflow-y:auto;padding:24px;display:flex;flex-direction:column;align-items:center;gap:18px;-webkit-overflow-scrolling:touch;"></div>
        `;

        document.body.appendChild(overlay);
        document.getElementById('fp-pdf-close').onclick = () => overlay.remove();

        const statusEl = document.getElementById('fp-pdf-status');
        const pagesEl = document.getElementById('fp-pdf-pages');
        const zoomLbl = document.getElementById('fp-pdf-zoom-lbl');
        let currentScale = 1.2;
        let pdfDoc = null;

        function renderAllPages() {
            if (!pdfDoc) return;
            pagesEl.innerHTML = '';
            zoomLbl.textContent = '%' + Math.round(currentScale * 100);
            const dpr = window.devicePixelRatio || 1;

            for (let num = 1; num <= pdfDoc.numPages; num++) {
                const canvas = document.createElement('canvas');
                canvas.style.cssText = 'background:#fff;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,0.12);max-width:none;';
                pagesEl.appendChild(canvas);

                pdfDoc.getPage(num).then(function (page) {
                    const viewport = page.getViewport({ scale: currentScale });
                    canvas.width = Math.floor(viewport.width * dpr);
                    canvas.height = Math.floor(viewport.height * dpr);
                    canvas.style.width = Math.floor(viewport.width) + 'px';
                    canvas.style.height = Math.floor(viewport.height) + 'px';
                    const ctx = canvas.getContext('2d');
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    page.render({ canvasContext: ctx, viewport: viewport });
                });
            }
        }

        document.getElementById('fp-pdf-in').onclick = function () {
            if (currentScale < 3.0) {
                currentScale += 0.25;
                renderAllPages();
            }
        };

        document.getElementById('fp-pdf-out').onclick = function () {
            if (currentScale > 0.5) {
                currentScale -= 0.25;
                renderAllPages();
            }
        };

        document.getElementById('fp-pdf-fit').onclick = function () {
            if (!pdfDoc) return;
            pdfDoc.getPage(1).then(function (page) {
                const base = page.getViewport({ scale: 1 });
                currentScale = Math.max(0.5, (pagesEl.clientWidth - 48) / base.width);
                renderAllPages();
            });
        };

        loadPdfJs(function (pdfjsLib) {
            if (!pdfjsLib) {
                window.open(pdfUrl, '_blank');
                overlay.remove();
                return;
            }

            GM_xmlhttpRequest({
                method: 'GET',
                url: pdfUrl,
                responseType: 'arraybuffer',
                onload: function (res) {
                    if (res.status >= 200 && res.status < 400 && res.response) {
                        pdfjsLib.getDocument({ data: res.response }).promise.then(function (doc) {
                            pdfDoc = doc;
                            statusEl.textContent = doc.numPages + ' sayfa';
                            renderAllPages();
                        }).catch(function () {
                            window.open(pdfUrl, '_blank');
                            overlay.remove();
                        });
                    } else {
                        window.open(pdfUrl, '_blank');
                        overlay.remove();
                    }
                },
                onerror: function () {
                    window.open(pdfUrl, '_blank');
                    overlay.remove();
                }
            });
        });
    }
})();
