/* =====================================================================
   BOOTSTRAP — memuat isi portofolio dari file JSON (tanpa database).
   - content/portfolio.id.json / portfolio.en.json  → isi halaman
   - karya/template.json                             → modul Template Design
   Bahasa dipilih oleh js/i18n.js (window.FOLIO_LANG).
   ===================================================================== */
import {mountSupport} from './support.js';
window.__folioBoot=true;
const getJSON=async path=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw new Error(path);return r.json();};
(async()=>{
 const lang=window.FOLIO_LANG==='en'?'en':'id';
 let site;
 try { site=await getJSON('content/portfolio.'+lang+'.json'); }
 catch { try { site=await getJSON('content/portfolio.id.json'); } catch { site=null; } }
 if(!site){
  document.body.classList.remove('loading');
  document.getElementById('app').innerHTML='<p style="padding:40px;font-family:sans-serif;max-width:560px">Isi portofolio belum bisa dimuat. Kalau sedang membuka file langsung dari folder, jalankan <b>Buka-Lokal.cmd</b> lalu buka alamat yang muncul.<br><br>Content could not be loaded. If you opened the file directly, run <b>Buka-Lokal.cmd</b> instead.</p>';
  return;
 }
 window.SITE=site;
 try { const t=await getJSON('karya/template.json'); window.TEMPLATES=Array.isArray(t)?t:(t.templates||[]); } catch { window.TEMPLATES=[]; }
 if(site.meta){ document.title=site.meta.title||document.title; const d=document.querySelector('meta[name="description"]'); if(d&&site.meta.description) d.setAttribute('content',site.meta.description); }
 const s=document.createElement('script');s.src='js/main.js?v=v3-1';s.onload=()=>{
  mountSupport(window.SITE.support,document.getElementById('footer'));
 };s.onerror=()=>{document.body.classList.remove('loading');document.getElementById('app').textContent='File tampilan tidak dapat dimuat.';};document.body.append(s);
})();
