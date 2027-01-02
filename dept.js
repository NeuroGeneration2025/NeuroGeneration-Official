
const LOGO_DARK='2.webp';

const LOGO_LIGHT='3.webp';

const preference=(key,value)=>{try{if(value===undefined)return localStorage.getItem(key);localStorage.setItem(key,value)}catch{}};
let lang=preference('ngLang')||'zh',theme=preference('ngTheme')||'auto',filter='ongoing',dept=0,postCategory='all';
const $=s=>document.querySelector(s),t=(zh,en)=>lang==='zh'?zh:en,esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function applyTheme(){const light=theme==='light'||theme==='auto'&&new Date().getHours()>=7&&new Date().getHours()<19;document.body.classList.toggle('light',light);$('#logo').src=light?LOGO_LIGHT:LOGO_DARK;$('#theme').textContent=theme==='auto'?'◐':light?'☀':'☾';$('#theme').title=t('主题：','Theme: ')+theme}$('#lang').onclick=()=>{lang=lang==='zh'?'en':'zh';preference('ngLang',lang);render()};$('#theme').onclick=()=>{theme=['auto','light','dark'][(['auto','light','dark'].indexOf(theme)+1)%3];preference('ngTheme',theme);applyTheme()};function render(){document.documentElement.lang=lang;applyTheme();$('#lang').textContent=t('EN','中文');$('#theme').setAttribute('aria-label',t('切换主题','Switch theme'))}render();document.querySelector('#copy').onclick=async function(){try{await navigator.clipboard.writeText('26248815599');this.textContent=t('已复制','Copied')}catch{prompt(t('复制小红书号','Copy account ID'),'26248815599')}};