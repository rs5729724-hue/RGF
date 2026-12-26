/* ===== RGF site config — fill these in ===== */
const CFG={
 WEBHOOK_URL:"https://script.google.com/macros/s/AKfycbx7CycaCCefZT0HMoIJbV1GpJ0ExpHkWC3L-F3JD-tO-HiZxJkg_GDT666NJmS3JMBI/exec",      // Slack/Discord/Make/Zapier/Apps Script endpoint for visitor alerts
 FORM_ENDPOINT:"https://formspree.io/f/myejlpjw",  // e.g. Formspree/Web3Forms URL; until set, forms open a pre-filled email
 FORM_EMAIL:"hr@royalguardforce.com",
 GA4_ID:"G-2HE36RBMSV",
 CLARITY_ID:"zz0pepg055"
};
const ph=v=>!v||/^(YOUR_|G-X)/.test(v);
(function analytics(){
 if(!ph(CFG.GA4_ID)){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+CFG.GA4_ID;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CFG.GA4_ID);}
 if(!ph(CFG.CLARITY_ID)){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",CFG.CLARITY_ID);}
})();
(function visitorAlert(){ // once per browser session; no personal data collected
 try{if(ph(CFG.WEBHOOK_URL)||sessionStorage.getItem('rgf_alerted'))return;sessionStorage.setItem('rgf_alerted','1');}catch(e){return}
 const p={text:"New website visitor",page:location.pathname,referrer:document.referrer||"direct",lang:navigator.language,screen:screen.width+"x"+screen.height,tz:Intl.DateTimeFormat().resolvedOptions().timeZone,time:new Date().toISOString()};
 try{fetch(CFG.WEBHOOK_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(p),keepalive:true})}catch(e){}
})();
document.addEventListener('DOMContentLoaded',()=>{
 // FAQ: one open at a time
 const fd=document.querySelectorAll('.faq details');fd.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)fd.forEach(o=>o!==d&&(o.open=false))}));
 // Jobs filter
 const chips=document.querySelectorAll('.chip'),loc=document.getElementById('locFilter'),jobs=document.querySelectorAll('.job');let cat='all';
 function run(){let n=0;jobs.forEach(j=>{const ok=(cat==='all'||j.dataset.cat===cat)&&(!loc||loc.value==='all'||j.dataset.loc===loc.value);j.hidden=!ok;if(ok)n++});const e=document.getElementById('noJobs');if(e)e.hidden=n>0}
 chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed','false')});c.classList.add('on');c.setAttribute('aria-pressed','true');cat=c.dataset.cat;run()}));
 if(loc)loc.addEventListener('change',run);
 document.querySelectorAll('[data-apply]').forEach(b=>b.addEventListener('click',()=>{const s=document.getElementById('position');if(s)s.value=b.dataset.apply}));
 // Forms
 document.querySelectorAll('form[data-form]').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();const st=f.querySelector('.form-status'),fdta=new FormData(f);fdta.append('form',f.dataset.form);
  const say=(m,c)=>{st.textContent=m;st.className='form-status '+c};
  if(typeof gtag==='function')gtag('event','form_submit',{form:f.dataset.form});
  if(ph(CFG.FORM_ENDPOINT)){const body=[...fdta].filter(([k,v])=>typeof v==='string').map(([k,v])=>k+': '+v).join('\n');
   location.href='mailto:'+CFG.FORM_EMAIL+'?subject='+encodeURIComponent('RGF '+f.dataset.form)+'&body='+encodeURIComponent(body);say('Opening your email app to send this. (CV files must be attached manually.)','ok');return}
  say('Sending…','');try{const r=await fetch(CFG.FORM_ENDPOINT,{method:'POST',body:fdta,headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();say('Thank you — we have received your submission and will respond shortly.','ok')}catch(x){say('Could not send. Please call +91 9818779168 or use WhatsApp.','err')}
 }));
});
