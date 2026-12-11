export default [
    {
        files: ["fatih-patch.user.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",
            globals: {
                window: "readonly",
                document: "readonly",
                location: "readonly",
                navigator: "readonly",
                console: "readonly",
                setTimeout: "readonly",
                clearTimeout: "readonly",
                setInterval: "readonly",
                clearInterval: "readonly",
                requestAnimationFrame: "readonly",
                MutationObserver: "readonly",
                AudioContext: "readonly",
                webkitAudioContext: "readonly",
                URL: "readonly",
                Blob: "readonly",
                FileReader: "readonly",
                fetch: "readonly",
                Event: "readonly",
                CustomEvent: "readonly",
                HTMLElement: "readonly",
                Node: "readonly",
                localStorage: "readonly",
                sessionStorage: "readonly",
                GM_getValue: "readonly",
                GM_setValue: "readonly",
                GM_registerMenuCommand: "readonly",
                GM_xmlhttpRequest: "readonly",
                GM_addStyle: "readonly",
                qrcode: "readonly"
            }
        },
        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-empty": "warn",
            "eqeqeq": ["warn", "smart"]
        }
    }
];
