// Load only with explicit consent, on canonical URLs with no query or fragment.
// No enhanced measurement, ad storage, identifiers from forms, or custom events.
export {};
const key = 'vh.analytics.v1';
const id = 'G-M42KDDKFPY';
const canonical = document.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href;
const el = (s:string) => document.getElementById('vh-'+s)!;
if (canonical && location.origin === 'https://sarperstudios.com' &&
    location.origin + location.pathname === canonical &&
    document.querySelector('meta[name=robots]')?.getAttribute('content') === 'index,follow') {
  const panel=el('consent');
  const choice=el('choice');
  let frame:HTMLIFrameElement | undefined;
  function apply(allow:boolean) {
    el('status').textContent=allow?'Analitik açık':'Analitik kapalı';
    choice.textContent='Analitik tercihi · '+(allow?'açık':'kapalı');
    if(!allow){
      if(frame?.contentWindow) Reflect.set(frame.contentWindow,'ga-disable-'+id,true);
      frame?.remove();
      frame=undefined;
      return;
    }
    if(frame || !canonical || location.href!==canonical) return;
    // A separate document keeps the tag away from form and history events.
    const child=document.createElement('iframe');
    frame=child;
    child.hidden=true;
    child.title='İsteğe bağlı sayfa ölçümü';
    child.referrerPolicy='no-referrer';
    child.onload=()=>{
      if(frame!==child || location.href!==canonical) return;
      const doc=child.contentDocument;
      const win=child.contentWindow as (Window & {dataLayer?:unknown[]})|null;
      if(!win || !doc || win.dataLayer) return;
      win.history.replaceState(null,'',canonical);
      doc.title=document.title;
      win.dataLayer=[];
      function gtag(..._args:unknown[]){ win!.dataLayer!.push(arguments); }
      gtag('consent','default',{ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied',analytics_storage:'denied'});
      gtag('js',new Date());
      gtag('config',id,{page_location:canonical,page_title:doc.title,page_referrer:'',
        send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,ignore_referrer:true});
      gtag('event','page_view',{send_to:id,page_location:canonical,page_referrer:''});
      const tag=doc.createElement('script');
      tag.referrerPolicy='no-referrer';
      tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
      tag.async=true;
      doc.head.append(tag);
    };
    child.src='/vergi-hesabim/assets/measurement.html';
    document.body.append(child);
  }
  function restore(){
    try {apply(sessionStorage.getItem(key)==='yes')} catch {apply(false)}
  }
  el('preference').hidden=false;
  choice.onclick=()=>{panel.hidden=!panel.hidden};
  for(const mode of ['allow','deny']){
    el(mode).onclick=()=>{
      const allow=mode==='allow';
      try {sessionStorage.setItem(key,allow?'yes':'no')} catch { /* page only */ }
      apply(allow);
      panel.hidden=true;
      choice.focus();
    };
  }
  restore();
  addEventListener('pageshow',event=>{if(event.persisted)restore()});
}
export {};
