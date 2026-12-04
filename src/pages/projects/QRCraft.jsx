/**
 * QRCraft — Self-contained React component
 *
 * INSTALL DEPENDENCY:
 *   npm install qrcode
 *
 * USAGE — full page:
 *   import QRCraft from './QRCraft';
 *   <QRCraft />
 *
 * USAGE — inside a container (component fills 100% of its parent):
 *   <div style={{ width: 800, height: 600 }}>
 *     <QRCraft />
 *   </div>
 *
 * OPTIONAL PROPS:
 *   defaultUrl       string   Pre-filled URL
 *   defaultCaption   string   Pre-filled footer caption
 *   defaultTheme     string   'dark' | 'light' | 'neon' | 'warm' | 'electric'
 *   defaultScale     number   Export px width (300–1200, default 600)
 *   onExport         fn(blob) Called with the PNG Blob after export
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import QRCode from 'qrcode';

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const TECHS = [
  // Frontend
  { id:'react',    name:'React',       cat:'Frontend', color:'#61dafb', svg:'<circle cx="12" cy="12" r="2.05" fill="#61dafb"/><g fill="none" stroke="#61dafb" stroke-width="1.1"><ellipse rx="10" ry="3.8" cx="12" cy="12"/><ellipse rx="10" ry="3.8" cx="12" cy="12" transform="rotate(60 12 12)"/><ellipse rx="10" ry="3.8" cx="12" cy="12" transform="rotate(120 12 12)"/></g>' },
  { id:'vue',      name:'Vue',         cat:'Frontend', color:'#42b883', svg:'<path d="M12 2L2 19h5.5l4.5-8 4.5 8H22z" fill="#42b883"/><path d="M12 2l-4 7h8z" fill="#35495e"/>' },
  { id:'angular',  name:'Angular',     cat:'Frontend', color:'#dd0031', svg:'<path d="M12 2L3 5.5l1.5 11.5L12 21l7.5-4L21 5.5z" fill="#dd0031"/><path d="M12 2v19l7.5-4L21 5.5z" fill="#c3002f"/><path d="M9 14.5l3-7 3 7M10 13h4" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' },
  { id:'svelte',   name:'Svelte',      cat:'Frontend', color:'#ff3e00', svg:'<path d="M18.5 3.5C16 1 12 1.5 9.5 4.5c-1.5 1.8-2 4-1.5 6-1.5.3-2.8 1.1-3.8 2.5-2.5 3-2 7.5 1 9.5 2.5 2.5 6.5 2 9-1 1.5-1.8 2-4 1.5-6 1.5-.3 2.8-1.1 3.8-2.5 2.5-3 2-7.5-1-9.5z" fill="#ff3e00"/><path d="M10.5 17c-1.5 1-3.5.5-4-1-.5-1.5.5-3 2-3.5 1-.3 2-.1 2.8.5l-1.3.8c-.5-.3-1.2-.3-1.6.1-.5.5-.5 1.3 0 1.8 1 .8 2.5.5 3.3-.3l1 1.3c-.6.7-1.4 1.1-2.2 1.3z" fill="#fff"/><path d="M13.5 7c1.5-1 3.5-.5 4 1 .5 1.5-.5 3-2 3.5-1 .3-2 .1-2.8-.5l1.3-.8c.5.3 1.2.3 1.6-.1.5-.5.5-1.3 0-1.8-1-.8-2.5-.5-3.3.3L11.3 7.3c.6-.7 1.4-1.1 2.2-1.3z" fill="#fff"/>' },
  { id:'nextjs',   name:'Next.js',     cat:'Frontend', color:'#fff',    svg:'<circle cx="12" cy="12" r="10" fill="#000" stroke="#333" stroke-width="1"/><path d="M8 16V8l8 9V8" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="12" x2="14" y2="12" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>' },
  { id:'tailwind', name:'Tailwind',    cat:'Frontend', color:'#38bdf8', svg:'<path d="M6 9.6C7 6.4 9 4.8 12 4.8c4.5 0 5.1 3.6 7.5 4.2-1 3.2-3 4.8-6 4.8-4.5 0-5.1-3.6-7.5-4.2zm-6 6c1-3.2 3-4.8 6-4.8 4.5 0 5.1 3.6 7.5 4.2-1 3.2-3 4.8-6 4.8-4.5 0-5.1-3.6-7.5-4.2z" fill="#38bdf8"/>' },
  // Backend
  { id:'nodejs',   name:'Node.js',     cat:'Backend',  color:'#6cc24a', svg:'<path d="M12 2L3 7v10l9 5 9-5V7z" fill="none" stroke="#6cc24a" stroke-width="1.2"/><path d="M12 7v5M12 12l3 2M12 12l-3 2" stroke="#6cc24a" stroke-width="1.5" stroke-linecap="round"/>' },
  { id:'python',   name:'Python',      cat:'Backend',  color:'#3776ab', svg:'<path d="M12 2c-2.8 0-5 1.1-5 2.5v2h5v1H6.5C5.1 7.5 4 9.7 4 12s1.1 4.5 2.5 4.5H8v-2c0-1.4 1.1-2.5 2.5-2.5h3c1.4 0 2.5-1.1 2.5-2.5V4.5C16 3.1 14.8 2 12 2z" fill="#3776ab"/><path d="M12 22c2.8 0 5-1.1 5-2.5v-2h-5v-1h5.5c1.4 0 2.5-2.2 2.5-4.5s-1.1-4.5-2.5-4.5H16v2c0 1.4-1.1 2.5-2.5 2.5h-3C9.1 12 8 13.1 8 14.5v3C8 20.9 9.2 22 12 22z" fill="#ffd43b"/><circle cx="10" cy="4.5" r="1" fill="#fff"/><circle cx="14" cy="19.5" r="1" fill="#fff"/>' },
  { id:'fastapi',  name:'FastAPI',     cat:'Backend',  color:'#009688', svg:'<circle cx="12" cy="12" r="10" fill="#009688"/><path d="M13 5l-5 8h5l-1 6 5-8h-5z" fill="#fff" stroke="#fff" stroke-width="0.3" stroke-linejoin="round"/>' },
  { id:'django',   name:'Django',      cat:'Backend',  color:'#092e20', svg:'<rect width="24" height="24" rx="4" fill="#092e20"/><path d="M7 5h2.5v9c0 2-1 3-3 3.3V15c.9-.2 1.5-.8 1.5-2V5H7zm4 0h2.5v13.5c0 2.5-1.3 3.5-3.5 3.5l-.4-1.8c1 0 1.4-.5 1.4-1.8V5zm4 2.5c1.5 0 3 .4 3 3.5v4c0 3-1.5 3.5-3 3.5-1.5 0-3-.5-3-3.5v-4c0-3 1.5-3.5 3-3.5zm0 1.8c-.8 0-1 .5-1 1.7v4c0 1.2.2 1.7 1 1.7.8 0 1-.5 1-1.7v-4c0-1.2-.2-1.7-1-1.7z" fill="#44b78b"/>' },
  { id:'go',       name:'Go',          cat:'Backend',  color:'#00add8', svg:'<circle cx="7" cy="12" r="2" fill="#00add8"/><circle cx="17" cy="12" r="2" fill="#00add8"/><path d="M9 12h6M5 9c1-3 8-3 9 0" fill="none" stroke="#00add8" stroke-width="1.5" stroke-linecap="round"/><path d="M5 15c0 2 1 3 3 3h8c2 0 3-1 3-3" fill="none" stroke="#00add8" stroke-width="1.5" stroke-linecap="round"/>' },
  { id:'rust',     name:'Rust',        cat:'Backend',  color:'#f74c00', svg:'<circle cx="12" cy="12" r="9" fill="none" stroke="#f74c00" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#f74c00"/><path d="M3 12h3M18 12h3M12 3v3M12 18v3" stroke="#f74c00" stroke-width="1.5" stroke-linecap="round"/>' },
  // Database
  { id:'postgres', name:'Postgres',    cat:'Database', color:'#336791', svg:'<path d="M12 2c-3 0-7 2-7 7v6c0 2 1.5 4 4 5l3 2 3-2c2.5-1 4-3 4-5V9c0-5-4-7-7-7z" fill="none" stroke="#336791" stroke-width="1.5"/><path d="M12 6v12M9 9c1-1 2-1.5 3-1.5s2 .5 3 1.5M9 15h6" stroke="#336791" stroke-width="1.2" stroke-linecap="round"/>' },
  { id:'mongodb',  name:'MongoDB',     cat:'Database', color:'#47a248', svg:'<path d="M12 3c-1 4-4 6-4 10 0 3.3 1.8 5 4 5s4-1.7 4-5c0-4-3-6-4-10z" fill="#47a248"/><path d="M12 18v3" stroke="#f0a500" stroke-width="1.5" stroke-linecap="round"/>' },
  { id:'redis',    name:'Redis',       cat:'Database', color:'#d82c20', svg:'<path d="M3 12l9-4 9 4-9 4z" fill="#d82c20"/><path d="M3 8l9-4 9 4-9 4z" fill="#ff6b6b" opacity="0.8"/><path d="M3 16l9-4 9 4-9 4z" fill="#a01e15" opacity="0.8"/>' },
  { id:'supabase', name:'Supabase',    cat:'Database', color:'#3ecf8e', svg:'<path d="M12 2L4 14h7v8l9-12h-7z" fill="#3ecf8e" stroke="#3ecf8e" stroke-width="0.5" stroke-linejoin="round"/>' },
  // DevOps
  { id:'docker',   name:'Docker',      cat:'DevOps',   color:'#2496ed', svg:'<rect x="2" y="9" width="20" height="7" rx="2" fill="none" stroke="#2496ed" stroke-width="1.2"/><path d="M6 9V7h3v2M10 9V7h3v2M14 9V7h3v2M6 7V5h3v2" stroke="#2496ed" stroke-width="1.2" stroke-linecap="round"/><circle cx="18" cy="10.5" r="1" fill="#2496ed"/>' },
  { id:'k8s',      name:'Kubernetes',  cat:'DevOps',   color:'#326ce5', svg:'<circle cx="12" cy="12" r="9" fill="none" stroke="#326ce5" stroke-width="1.2"/><circle cx="12" cy="12" r="2" fill="#326ce5"/><path d="M12 4v5M12 15v5M4 12h5M15 12h5M6.3 6.3l3.5 3.5M14.2 14.2l3.5 3.5M17.7 6.3l-3.5 3.5M9.8 14.2l-3.5 3.5" stroke="#326ce5" stroke-width="1.2" stroke-linecap="round"/>' },
  { id:'aws',      name:'AWS',         cat:'DevOps',   color:'#ff9900', svg:'<path d="M6 14c-2-1-3-3-2-5 1-1.5 3-2 5-1.5M18 14c2-1 3-3 2-5-1-1.5-3-2-5-1.5M8 13h8" fill="none" stroke="#ff9900" stroke-width="1.4" stroke-linecap="round"/><path d="M7 17l-2 2M17 17l2 2M7 19h10" stroke="#ff9900" stroke-width="1.2" stroke-linecap="round"/>' },
  { id:'vercel',   name:'Vercel',      cat:'DevOps',   color:'#fff',    svg:'<path d="M12 4L4 20h16z" fill="#fff"/>' },
  { id:'github',   name:'GitHub',      cat:'DevOps',   color:'#fff',    svg:'<path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7C6.73 19.91 6.14 18 6.14 18c-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 7.4c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .26.18.57.69.47A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" fill="#fff"/>' },
  // AI/ML
  { id:'pytorch',  name:'PyTorch',     cat:'AI/ML',    color:'#ee4c2c', svg:'<path d="M12 2v4M6 6l2.8 2.8M8.8 12A3.2 3.2 0 0115 15a3.2 3.2 0 01-6.2-3z" fill="none" stroke="#ee4c2c" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="14" r="5" fill="none" stroke="#ee4c2c" stroke-width="1.5"/><circle cx="14.5" cy="8.5" r="1.2" fill="#ee4c2c"/>' },
  { id:'tf',       name:'TensorFlow',  cat:'AI/ML',    color:'#ff6f00', svg:'<path d="M4 6l8-4 8 4v12l-8 4-8-4z" fill="none" stroke="#ff6f00" stroke-width="1.2"/><path d="M12 2v20M4 6l8 4 8-4" stroke="#ff6f00" stroke-width="1.2" stroke-linecap="round"/>' },
  { id:'openai',   name:'OpenAI',      cat:'AI/ML',    color:'#fff',    svg:'<path d="M12 3a5 5 0 00-3.5 8.6A5 5 0 0012 21a5 5 0 003.5-9.4A5 5 0 0012 3z" fill="none" stroke="#fff" stroke-width="1.4"/><circle cx="12" cy="12" r="2.5" fill="#fff"/>' },
  { id:'langchain',name:'LangChain',   cat:'AI/ML',    color:'#1c7c54', svg:'<path d="M5 12h14M12 5l7 7-7 7" fill="none" stroke="#1c7c54" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 8l4 4-4 4" fill="none" stroke="#1c7c54" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' },
  // Mobile
  { id:'flutter',  name:'Flutter',     cat:'Mobile',   color:'#54c5f8', svg:'<path d="M13.5 2L4 11.5l3 3 3-3L19 21h-5l-4.5-4.5 3-3L17 9z" fill="#54c5f8"/><path d="M10 18.5l4.5 4.5H19l-6-6z" fill="#01579b"/>' },
  { id:'rn',       name:'React Native',cat:'Mobile',   color:'#61dafb', svg:'<circle cx="12" cy="12" r="2.2" fill="#61dafb"/><ellipse rx="10" ry="3.8" cx="12" cy="12" fill="none" stroke="#61dafb" stroke-width="1"/><ellipse rx="10" ry="3.8" cx="12" cy="12" transform="rotate(60 12 12)" fill="none" stroke="#61dafb" stroke-width="1"/><ellipse rx="10" ry="3.8" cx="12" cy="12" transform="rotate(120 12 12)" fill="none" stroke="#61dafb" stroke-width="1"/>' },
  // Tools
  { id:'graphql',  name:'GraphQL',     cat:'Tools',    color:'#e535ab', svg:'<circle cx="12" cy="12" r="9" fill="none" stroke="#e535ab" stroke-width="1.2"/><circle cx="12" cy="12" r="2" fill="#e535ab"/>' },
  { id:'ts',       name:'TypeScript',  cat:'Tools',    color:'#3178c6', svg:'<rect width="20" height="20" x="2" y="2" rx="3" fill="#3178c6"/><path d="M6 11h12M13 8v10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' },
  { id:'vite',     name:'Vite',        cat:'Tools',    color:'#646cff', svg:'<path d="M12 3L2 19h20z" fill="#646cff" opacity="0.8"/><path d="M12 3L6 12l3-1 3 8 3-8 3 1z" fill="#ffbd2e" stroke="#ffbd2e" stroke-width="0.4" stroke-linejoin="round"/>' },
  { id:'figma',    name:'Figma',       cat:'Tools',    color:'#f24e1e', svg:'<rect x="7" y="2" width="5" height="5" rx="2.5" fill="#f24e1e"/><rect x="7" y="7" width="5" height="5" rx="2.5" fill="#ff7262"/><rect x="7" y="12" width="5" height="5" rx="2.5" fill="#0acf83"/><circle cx="14.5" cy="9.5" r="2.5" fill="#1abcfe"/><rect x="12" y="2" width="5" height="5" rx="2.5" fill="#a259ff"/>' },
];

const THEMES = [
  { id:'dark',     label:'Dark',     fg:'#c8ff00', bg:'#111111', dot:'#c8ff00', headerBg:'#0d0d0d', borderC:'#2a2a2a', subText:'#666', captionColor:'#555' },
  { id:'light',    label:'Light',    fg:'#000',    bg:'#f8f8f8', dot:'#000000', headerBg:'#ebebeb', borderC:'#dddddd', subText:'#aaa', captionColor:'#777' },
  { id:'neon',     label:'Neon',     fg:'#00ffff', bg:'#050510', dot:'#ff00ff', headerBg:'#080818', borderC:'#1a1a3a', subText:'#444', captionColor:'#556' },
  { id:'warm',     label:'Warm',     fg:'#ff6b35', bg:'#1a1008', dot:'#f7931e', headerBg:'#100a04', borderC:'#2a1a08', subText:'#553', captionColor:'#554' },
  { id:'electric', label:'Electric', fg:'#4776e6', bg:'#08080f', dot:'#8e54e9', headerBg:'#06060c', borderC:'#18183a', subText:'#334', captionColor:'#446' },
];

// ─────────────────────────────────────────────────────────────────────────────
// SCOPED STYLES  (injected once as a <style> tag, prefixed with .qrc__)
// ─────────────────────────────────────────────────────────────────────────────

const STYLE_ID = 'qrcraft-styles';

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@400;500&display=swap');

.qrc__root *,.qrc__root *::before,.qrc__root *::after{box-sizing:border-box;margin:0;padding:0;}
.qrc__root{
  font-family:'Syne',sans-serif;
  width:100%;height:100%;min-height:320px;
  background:#0a0a0a;color:#f0f0f0;
  display:flex;flex-direction:column;
  overflow:hidden;position:relative;
}
.qrc__root ::-webkit-scrollbar{width:4px;}
.qrc__root ::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:4px;}

/* ── LAYOUT ── */
.qrc__inner{flex:1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:24px;padding:24px;align-items:start;overflow-y:auto;}
@media(max-width:860px){.qrc__inner{grid-template-columns:1fr;}.qrc__preview-wrap{order:-1;position:static;}}

/* ── CONTROLS ── */
.qrc__controls{display:flex;flex-direction:column;gap:14px;}
.qrc__card{background:#111;border:1px solid #2a2a2a;border-radius:12px;padding:14px;}
.qrc__label{font-family:'DM Mono',monospace;font-size:10px;color:#555;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px;}
.qrc__input{width:100%;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:8px;padding:10px 13px;
  color:#f0f0f0;font-family:'DM Mono',monospace;font-size:12px;outline:none;transition:border-color .15s;}
.qrc__input:focus{border-color:rgba(59,130,246,.4);}
.qrc__input::placeholder{color:#444;}

/* add-tech btn */
.qrc__add-btn{width:100%;padding:11px 14px;background:transparent;border:1px dashed #2a2a2a;
  border-radius:8px;color:#666;font-family:'Syne',sans-serif;font-weight:700;font-size:12px;
  cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;transition:all .15s;}
.qrc__add-btn:hover{border-color:rgba(59,130,246,.35);color:#3b82f6;background:rgba(59,130,246,.06);}

/* chips */
.qrc__chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px;}
.qrc__chip{display:flex;align-items:center;gap:6px;background:#161616;border:1px solid #2a2a2a;
  border-radius:20px;padding:4px 9px 4px 7px;animation:qrc__pop .18s ease;}
.qrc__chip-icon{width:16px;height:16px;display:flex;align-items:center;}
.qrc__chip-icon svg{width:100%;height:100%;}
.qrc__chip-name{font-size:10px;font-family:'DM Mono',monospace;color:#666;}
.qrc__chip-rm{width:14px;height:14px;border-radius:50%;background:#222;border:none;
  color:#666;cursor:pointer;font-size:9px;display:flex;align-items:center;justify-content:center;
  transition:all .1s;line-height:1;padding:0;}
.qrc__chip-rm:hover{background:#ff4444;color:#fff;}

/* theme row */
.qrc__theme-row{display:flex;gap:7px;flex-wrap:wrap;}
.qrc__theme-btn{padding:6px 12px;border-radius:16px;font-size:11px;font-weight:700;cursor:pointer;
  border:1px solid #2a2a2a;background:#161616;color:#666;font-family:'Syne',sans-serif;
  display:flex;align-items:center;gap:5px;transition:all .15s;}
.qrc__theme-btn:hover{border-color:#444;color:#f0f0f0;}
.qrc__theme-btn.active{border-color:#3b82f6;color:#3b82f6;background:rgba(59,130,246,.08);}
.qrc__swatch{width:9px;height:9px;border-radius:50%;}

/* slider */
.qrc__slider-row{display:flex;align-items:center;gap:10px;}
.qrc__slider{flex:1;-webkit-appearance:none;appearance:none;height:3px;border-radius:2px;outline:none;cursor:pointer;
  background:linear-gradient(to right,#3b82f6 var(--qrc-val,50%),#2a2a2a var(--qrc-val,50%));}
.qrc__slider::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;border-radius:50%;
  background:#3b82f6;border:2px solid #000;cursor:pointer;}
.qrc__slider-val{font-family:'DM Mono',monospace;font-size:10px;color:#3b82f6;min-width:76px;text-align:right;}

/* export button */
.qrc__export-btn{width:100%;margin-top:10px;padding:10px;border-radius:8px;background:#3b82f6;color:#fff;
  font-family:'Syne',sans-serif;font-size:13px;font-weight:800;cursor:pointer;border:none;
  display:flex;align-items:center;justify-content:center;gap:7px;transition:all .15s;}
.qrc__export-btn:hover{background:#60a5fa;transform:translateY(-1px);}
.qrc__export-btn:disabled{opacity:.35;cursor:not-allowed;transform:none;}

/* ── QR PREVIEW ── */
.qrc__preview-wrap{position:sticky;top:0;}
.qrc__ratio-frame{width:100%;padding-bottom:75%;position:relative;}
.qrc__ratio-inner{position:absolute;inset:0;}
.qrc__qr-card{height:100%;display:flex;flex-direction:column;border-radius:12px;overflow:hidden;
  border:1px solid #2a2a2a;box-shadow:0 0 40px rgba(59,130,246,.03),0 16px 40px rgba(0,0,0,.5);}
.qrc__qr-header{padding:12px 14px;border-bottom-width:1px;border-bottom-style:solid;
  display:flex;align-items:center;gap:7px;flex-wrap:wrap;flex-shrink:0;min-height:48px;}
.qrc__qr-header-hint{font-family:'DM Mono',monospace;font-size:10px;color:#333;}
.qrc__logo-badge{display:flex;align-items:center;gap:5px;border-radius:5px;padding:4px 8px;
  border-width:1px;border-style:solid;animation:qrc__pop .18s ease;}
.qrc__logo-badge svg{width:14px;height:14px;}
.qrc__logo-name{font-family:'DM Mono',monospace;font-size:9px;}
.qrc__qr-body{flex:1;display:flex;align-items:center;justify-content:center;padding:20px;}
.qrc__qr-empty{display:flex;align-items:center;justify-content:center;border-radius:6px;border:1px dashed #2a2a2a;}
.qrc__qr-empty span{font-family:'DM Mono',monospace;font-size:10px;color:#444;text-align:center;line-height:1.7;}
.qrc__qr-footer{flex-shrink:0;padding:10px 14px;border-top-width:1px;border-top-style:solid;
  font-family:'DM Mono',monospace;font-size:10px;text-align:center;letter-spacing:.04em;min-height:36px;
  display:flex;align-items:center;justify-content:center;}
.qrc__meta{margin-top:10px;text-align:center;font-family:'DM Mono',monospace;font-size:10px;color:#444;
  display:flex;align-items:center;justify-content:center;gap:7px;}
.qrc__meta-accent{color:#3b82f6;}

/* ── OVERLAY / PICKER ── */
.qrc__overlay{position:absolute;inset:0;background:rgba(0,0,0,.8);backdrop-filter:blur(6px);
  z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;
  animation:qrc__fade .16s ease;}
.qrc__panel{background:#111;border:1px solid #2a2a2a;border-radius:14px;
  width:100%;max-width:600px;max-height:85%;display:flex;flex-direction:column;overflow:hidden;
  animation:qrc__up .2s ease;box-shadow:0 30px 80px rgba(0,0,0,.7);}
.qrc__panel-head{padding:18px 20px 14px;border-bottom:1px solid #222;
  display:flex;align-items:center;justify-content:space-between;gap:10px;flex-shrink:0;}
.qrc__panel-title{font-size:14px;font-weight:700;}
.qrc__panel-sub{font-family:'DM Mono',monospace;font-size:10px;color:#555;margin-top:2px;}
.qrc__panel-close{width:28px;height:28px;border-radius:6px;border:1px solid #2a2a2a;
  background:transparent;color:#666;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;}
.qrc__panel-close:hover{background:#222;color:#f0f0f0;}
.qrc__search{padding:10px 16px;border-bottom:1px solid #222;flex-shrink:0;}
.qrc__search input{width:100%;background:#161616;border:1px solid #2a2a2a;border-radius:7px;
  padding:8px 12px;color:#f0f0f0;font-family:'DM Mono',monospace;font-size:11px;outline:none;}
.qrc__search input:focus{border-color:rgba(59,130,246,.4);}
.qrc__search input::placeholder{color:#444;}
.qrc__panel-body{overflow-y:auto;flex:1;padding:14px 16px;}
.qrc__cat-label{font-family:'DM Mono',monospace;font-size:9px;color:#444;letter-spacing:.15em;
  text-transform:uppercase;margin:14px 0 8px;padding-left:2px;}
.qrc__cat-label:first-child{margin-top:0;}
.qrc__tech-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:7px;}
.qrc__tech-item{background:#161616;border:1px solid #2a2a2a;border-radius:9px;padding:10px 6px;
  cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;
  transition:all .15s;position:relative;user-select:none;}
.qrc__tech-item:hover{border-color:#444;background:#1a1a1a;transform:translateY(-1px);}
.qrc__tech-item.sel{border-color:#3b82f6;background:rgba(59,130,246,.08);}
.qrc__check{position:absolute;top:5px;right:5px;width:14px;height:14px;border-radius:50%;
  background:#3b82f6;display:flex;align-items:center;justify-content:center;
  font-size:8px;color:#fff;font-weight:800;opacity:0;transform:scale(.5);transition:all .15s;}
.qrc__tech-item.sel .qrc__check{opacity:1;transform:scale(1);}
.qrc__tech-icon{width:28px;height:28px;display:flex;align-items:center;justify-content:center;}
.qrc__tech-icon svg{width:100%;height:100%;}
.qrc__tech-name{font-size:9px;color:#555;text-align:center;font-family:'DM Mono',monospace;}
.qrc__tech-item.sel .qrc__tech-name{color:#3b82f6;}
.qrc__panel-foot{border-top:1px solid #222;padding:12px 16px;
  display:flex;align-items:center;justify-content:space-between;flex-shrink:0;gap:10px;}
.qrc__count{font-family:'DM Mono',monospace;font-size:10px;color:#555;}
.qrc__count span{color:#3b82f6;font-weight:700;}
.qrc__btns{display:flex;gap:7px;}
.qrc__btn{padding:8px 16px;border-radius:7px;font-family:'Syne',sans-serif;font-size:12px;
  font-weight:700;cursor:pointer;border:none;transition:all .15s;display:flex;align-items:center;gap:6px;}
.qrc__btn-primary{background:#3b82f6;color:#fff;}
.qrc__btn-primary:hover{background:#60a5fa;}
.qrc__btn-ghost{background:transparent;color:#666;border:1px solid #2a2a2a;}
.qrc__btn-ghost:hover{background:#161616;color:#f0f0f0;}
.qrc__empty-search{text-align:center;padding:36px 0;font-family:'DM Mono',monospace;font-size:11px;color:#444;}

/* ── ANIMATIONS ── */
@keyframes qrc__fade{from{opacity:0}to{opacity:1}}
@keyframes qrc__up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes qrc__pop{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
`;

function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = CSS;
  document.head.appendChild(el);
}

// ─────────────────────────────────────────────────────────────────────────────
// PNG EXPORT  (offscreen canvas, 4:3 ratio)
// ─────────────────────────────────────────────────────────────────────────────

async function exportPNG({ url, theme, techObjs, caption, exportW, onExport }) {
  const exportH = Math.round(exportW * 3 / 4);
  const HEADER_H = techObjs.length > 0 ? 60 : 0;
  const FOOTER_H = 48;
  const PAD = 40;
  const QR_SIZE = Math.min(exportW - PAD * 2, exportH - HEADER_H - FOOTER_H - PAD * 2);

  const qrDataURL = await QRCode.toDataURL(url || 'https://example.com', {
    width: QR_SIZE,
    color: { dark: theme.dot, light: theme.bg },
    errorCorrectionLevel: 'M',
    margin: 1,
  });

  const canvas = document.createElement('canvas');
  canvas.width = exportW;
  canvas.height = exportH;
  const ctx = canvas.getContext('2d');
  const R = 18;

  ctx.fillStyle = theme.bg;
  ctx.beginPath();
  ctx.roundRect(0, 0, exportW, exportH, R);
  ctx.fill();

  ctx.strokeStyle = theme.borderC;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(0.75, 0.75, exportW - 1.5, exportH - 1.5, R);
  ctx.stroke();

  if (techObjs.length > 0) {
    ctx.fillStyle = theme.headerBg;
    ctx.beginPath();
    ctx.roundRect(0, 0, exportW, HEADER_H, [R, R, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = theme.borderC;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, HEADER_H); ctx.lineTo(exportW, HEADER_H); ctx.stroke();

    const chipW = 88, chipH = 30, gap = 10;
    const shown = techObjs.slice(0, Math.floor((exportW - 48) / (chipW + gap)));
    const totalW = shown.length * chipW + (shown.length - 1) * gap;
    let cx = (exportW - totalW) / 2;
    const cy = (HEADER_H - chipH) / 2;
    ctx.font = `500 11px 'DM Mono', monospace`;
    shown.forEach(t => {
      ctx.fillStyle = theme.headerBg === '#0d0d0d' ? '#1a1a1a' : '#fff';
      ctx.strokeStyle = theme.borderC;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(cx, cy, chipW, chipH, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = theme.captionColor;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(t.name, cx + chipW / 2, cy + chipH / 2);
      cx += chipW + gap;
    });
  }

  const qrImg = new Image();
  await new Promise(r => { qrImg.onload = r; qrImg.src = qrDataURL; });
  const qrX = (exportW - QR_SIZE) / 2;
  const qrY = HEADER_H + PAD;
  ctx.drawImage(qrImg, qrX, qrY, QR_SIZE, QR_SIZE);

  ctx.fillStyle = theme.headerBg;
  ctx.beginPath();
  ctx.roundRect(0, exportH - FOOTER_H, exportW, FOOTER_H, [0, 0, R, R]);
  ctx.fill();
  ctx.strokeStyle = theme.borderC;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, exportH - FOOTER_H); ctx.lineTo(exportW, exportH - FOOTER_H); ctx.stroke();
  ctx.fillStyle = theme.captionColor;
  ctx.font = `500 12px 'DM Mono', monospace`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(caption || '', exportW / 2, exportH - FOOTER_H / 2);

  if (onExport) {
    canvas.toBlob(blob => onExport(blob), 'image/png');
  } else {
    const a = document.createElement('a');
    a.download = `qrcraft-${exportW}x${exportH}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function QRPreview({ url, theme, size = 160 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !url) return;
    ref.current.innerHTML = '';
    QRCode.toCanvas(document.createElement('canvas'), url, {
      width: size,
      color: { dark: theme.dot, light: theme.bg },
      errorCorrectionLevel: 'M',
      margin: 1,
    }).then(canvas => {
      if (ref.current) { ref.current.innerHTML = ''; ref.current.appendChild(canvas); }
    }).catch(() => {});
  }, [url, theme, size]);

  if (!url) return (
    <div className="qrc__qr-empty" style={{ width: size, height: size, background: theme.bg }}>
      <span>paste a link<br/>to preview</span>
    </div>
  );
  return <div ref={ref} style={{ borderRadius: 6, overflow: 'hidden', background: theme.bg }} />;
}

function TechPicker({ selected, onClose, onApply }) {
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState(new Set(selected));

  const toggle = id => {
    const n = new Set(draft);
    n.has(id) ? n.delete(id) : n.add(id);
    setDraft(n);
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return TECHS.filter(t => t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q));
  }, [search]);

  const cats = [...new Set(filtered.map(t => t.cat))];

  return (
    <div className="qrc__overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="qrc__panel">
        <div className="qrc__panel-head">
          <div>
            <div className="qrc__panel-title">Add Technologies</div>
            <div className="qrc__panel-sub">Select any logos to show above the QR</div>
          </div>
          <button className="qrc__panel-close" onClick={onClose}>✕</button>
        </div>
        <div className="qrc__search">
          <input placeholder="Search React, Docker, AWS…" value={search}
            onChange={e => setSearch(e.target.value)} autoFocus />
        </div>
        <div className="qrc__panel-body">
          {cats.map(cat => (
            <div key={cat}>
              <div className="qrc__cat-label">{cat}</div>
              <div className="qrc__tech-grid">
                {filtered.filter(t => t.cat === cat).map(tech => (
                  <div key={tech.id} className={`qrc__tech-item${draft.has(tech.id) ? ' sel' : ''}`}
                    onClick={() => toggle(tech.id)}>
                    <div className="qrc__check">✓</div>
                    <div className="qrc__tech-icon">
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                        dangerouslySetInnerHTML={{ __html: tech.svg }} />
                    </div>
                    <div className="qrc__tech-name">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="qrc__empty-search">No results for "{search}"</div>
          )}
        </div>
        <div className="qrc__panel-foot">
          <div className="qrc__count"><span>{draft.size}</span> selected</div>
          <div className="qrc__btns">
            <button className="qrc__btn qrc__btn-ghost" onClick={onClose}>Cancel</button>
            <button className="qrc__btn qrc__btn-primary"
              onClick={() => { onApply([...draft]); onClose(); }}>
              Apply {draft.size > 0 ? `(${draft.size})` : ''}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function QRCraft({
  defaultUrl = '',
  defaultCaption = '',
  defaultTheme = 'dark',
  defaultScale = 600,
  onExport,
}) {
  useEffect(() => { injectStyles(); }, []);

  const [url, setUrl]               = useState(defaultUrl);
  const [caption, setCaption]       = useState(defaultCaption);
  const [selectedTechs, setTechs]   = useState([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [theme, setTheme]           = useState(THEMES.find(t => t.id === defaultTheme) || THEMES[0]);
  const [scale, setScale]           = useState(defaultScale);
  const [exporting, setExporting]   = useState(false);

  const techObjs  = TECHS.filter(t => selectedTechs.includes(t.id));
  const removeTech = id => setTechs(s => s.filter(x => x !== id));
  const exportH   = Math.round(scale * 3 / 4);
  const sliderPct = ((scale - 300) / (1200 - 300) * 100).toFixed(0);

  const handleExport = async () => {
    if (!url) return;
    setExporting(true);
    try { await exportPNG({ url, theme, techObjs, caption, exportW: scale, onExport }); }
    finally { setExporting(false); }
  };

  const isLight = theme.id === 'light';

  return (
    <div className="qrc__root">
      <div className="qrc__inner">

        {/* ── CONTROLS ── */}
        <div className="qrc__controls">

          {/* URL */}
          <div className="qrc__card">
            <div className="qrc__label">Link</div>
            <input className="qrc__input" placeholder="https://github.com/yourhandle"
              value={url} onChange={e => setUrl(e.target.value)} />
          </div>

          {/* TECHNOLOGIES */}
          <div className="qrc__card">
            <div className="qrc__label">Header Technologies</div>
            <button className="qrc__add-btn" onClick={() => setPickerOpen(true)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add Technologies
            </button>
            {techObjs.length > 0 && (
              <div className="qrc__chips">
                {techObjs.map(t => (
                  <div key={t.id} className="qrc__chip">
                    <div className="qrc__chip-icon">
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                        dangerouslySetInnerHTML={{ __html: t.svg }} />
                    </div>
                    <span className="qrc__chip-name">{t.name}</span>
                    <button className="qrc__chip-rm" onClick={() => removeTech(t.id)}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CAPTION */}
          <div className="qrc__card">
            <div className="qrc__label">Footer Caption</div>
            <input className="qrc__input" placeholder="Scan to visit my portfolio"
              value={caption} onChange={e => setCaption(e.target.value)} />
          </div>

          {/* THEME */}
          <div className="qrc__card">
            <div className="qrc__label">Theme</div>
            <div className="qrc__theme-row">
              {THEMES.map(t => (
                <button key={t.id} className={`qrc__theme-btn${theme.id === t.id ? ' active' : ''}`}
                  onClick={() => setTheme(t)}>
                  <span className="qrc__swatch" style={{
                    background: t.bg,
                    border: t.id === 'light' ? '1px solid #888' : `1px solid ${t.fg}55`,
                  }} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* EXPORT */}
          <div className="qrc__card">
            <div className="qrc__label">Export Resolution</div>
            <div className="qrc__slider-row">
              <input type="range" className="qrc__slider" min="300" max="1200" step="50"
                value={scale}
                style={{ '--qrc-val': `${sliderPct}%` }}
                onChange={e => setScale(Number(e.target.value))} />
              <span className="qrc__slider-val">{scale}×{exportH}</span>
            </div>
            <button className="qrc__export-btn" onClick={handleExport} disabled={!url || exporting}>
              {exporting ? (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                  Generating…
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  Export PNG · {scale}×{exportH}
                </>
              )}
            </button>
          </div>
        </div>

        {/* ── QR PREVIEW ── */}
        <div className="qrc__preview-wrap">
          <div className="qrc__ratio-frame">
            <div className="qrc__ratio-inner">
              <div className="qrc__qr-card" style={{ background: theme.bg }}>

                {/* Header */}
                <div className="qrc__qr-header" style={{ background: theme.headerBg, borderBottomColor: theme.borderC }}>
                  {techObjs.length === 0
                    ? <span className="qrc__qr-header-hint">no technologies added</span>
                    : techObjs.map(t => (
                      <div key={t.id} className="qrc__logo-badge"
                        style={{ background: isLight ? '#fff' : '#1a1a1a', borderColor: theme.borderC }}>
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
                          dangerouslySetInnerHTML={{ __html: t.svg }} />
                        <span className="qrc__logo-name" style={{ color: theme.captionColor }}>{t.name}</span>
                      </div>
                    ))
                  }
                </div>

                {/* QR */}
                <div className="qrc__qr-body" style={{ background: theme.bg }}>
                  <QRPreview url={url} theme={theme} size={160} />
                </div>

                {/* Footer */}
                <div className="qrc__qr-footer" style={{ background: theme.headerBg, borderTopColor: theme.borderC, color: theme.captionColor }}>
                  {caption || <span style={{ opacity: 0.3 }}>footer caption appears here</span>}
                </div>
              </div>
            </div>
          </div>
          <div className="qrc__meta">
            <span className="qrc__meta-accent">4:3</span>
            <span>preview · export at {scale}×{exportH}px</span>
          </div>
        </div>
      </div>

      {/* PICKER */}
      {pickerOpen && (
        <TechPicker
          selected={selectedTechs}
          onClose={() => setPickerOpen(false)}
          onApply={setTechs}
        />
      )}
    </div>
  );
}
