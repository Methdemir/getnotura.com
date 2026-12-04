
(function(){
  var root=document.documentElement; root.classList.add('js');
  var D=60, HOLD=30, SPEED=5, MOMENT=36, PB=12;
  var FR=[0,27,32,35,40,49];
  var $=function(id){return document.getElementById(id)};
  var scene=$('scene'), imgs=scene.querySelectorAll('img'), thumbs=$('strip').querySelectorAll('img');
  var win=$('win'),recw=$('recw'),head=$('head'),hud=$('hud'),hudt=$('hudt'),status=$('status'),msave=$('msave'),mstop=$('mstop');
  var bsave=$('bsave'),bstop=$('bstop'),again=$('again'),restart=$('restart'),ruler=$('ruler');
  for(var r=0;r<30;r++)ruler.appendChild(document.createElement('i'));
  var ticks=ruler.children, visible=false, paused=false;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small=matchMedia('(max-width:760px)').matches;
  var IDLE='The last 30 seconds are held on the phone and replaced all the time. Nothing is saved until you press SAVE; after SAVE, recording continues until STOP.';
  var t=0,last=null,saveAt=null,stopAt=null,mode='hold',raf=0,from=0,end=0,pt=0;
  function loadFrames(){imgs.forEach(function(im){var b=im.getAttribute('data-src');if(b){im.src=b+(small?'-800.webp':'-1536.webp');im.removeAttribute('data-src')}})}
  if(document.readyState==='complete')setTimeout(loadFrames,150);else addEventListener('load',function(){setTimeout(loadFrames,150)});
  function frame(x){var f=1;for(var i=0;i<FR.length;i++)if(x>=FR[i])f=i+1;return f}
  function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  function pc(s){return Math.max(0,Math.min(D,s))/D*100}
  function show(x){var f=frame(x);imgs.forEach(function(im){im.classList.toggle('on',+im.dataset.f===f)})}
  function draw(){
    var x=mode==='play'?pt:t; show(x); head.style.left=pc(x)+'%';
    var hs=saveAt===null?t-HOLD:saveAt-HOLD, he=saveAt===null?t:saveAt;
    win.style.left=pc(hs)+'%'; win.style.width=(pc(he)-pc(hs))+'%';
    if(saveAt!==null){var re=stopAt===null?t:stopAt; recw.style.left=pc(saveAt)+'%'; recw.style.width=(pc(re)-pc(saveAt))+'%'; msave.hidden=false; msave.style.left=pc(saveAt)+'%'}
    if(stopAt!==null){mstop.hidden=false; mstop.style.left=pc(stopAt)+'%'}
    var heldNow=saveAt===null?Math.min(HOLD,t):Math.min(HOLD,saveAt); for(var q=0;q<30;q++)ticks[q].classList.toggle('on',q<Math.round(heldNow));
    ruler.classList.toggle('rec',mode==='rec');
    hud.classList.toggle('rec',mode==='rec'); hud.classList.toggle('play',mode==='play');
    if(mode==='hold')hudt.textContent=t<HOLD?'HOLDING '+fmt(t)+' / 0:30':'READY · 30s';
    else if(mode==='rec')hudt.textContent='CLIP '+fmt(t-Math.max(0,saveAt-HOLD));
    else if(mode==='play')hudt.textContent='PLAYBACK '+fmt(pt-from)+' / '+fmt(end-from);
  }
  function reset(){saveAt=null;stopAt=null;t=0;mode='hold';recw.style.width='0';msave.hidden=true;mstop.hidden=true;bsave.hidden=false;bstop.hidden=true;again.hidden=true;thumbs.forEach(function(x){x.classList.add('in')})}
  function tick(now){
    if(last===null)last=now; var dt=Math.min(.1,(now-last)/1000); last=now;
    if(!visible||document.hidden){raf=requestAnimationFrame(tick);return}
    if(mode==='hold'||mode==='rec')t=Math.min(D,t+dt*SPEED);
    if(mode==='play'){pt=Math.min(end,pt+dt*PB); if(pt>=end){finish();return}}
    if(mode==='done')return;
    draw();
    if(t>=D&&mode==='rec'){stop()}
    else if(t>=D&&mode==='hold'){status.textContent='The kingfisher came and went, and nothing was saved: the held seconds were simply replaced. Watch again and press SAVE after it dives.';reset()}
    raf=requestAnimationFrame(tick);
  }
  function startLoop(){cancelAnimationFrame(raf);last=null;raf=requestAnimationFrame(tick)}
  function save(){if(mode!=='hold')return; saveAt=t; mode='rec'; bsave.hidden=true; bstop.hidden=false; bstop.focus();
    var kept=Math.round(Math.min(HOLD,saveAt));
    status.textContent=(saveAt<MOMENT-4?'Saved before the dive. Only what is held can be kept: the last '+kept+' seconds. Recording continues. ':'Saved after the moment. The last '+kept+' seconds are kept and recording continues. ')+'Press STOP when you have enough.';
    if(reduce)t=Math.min(D,saveAt+10); draw()}
  function stop(){if(mode!=='rec')return; stopAt=t; from=Math.round(Math.max(0,saveAt-HOLD)); end=Math.round(stopAt); bstop.hidden=true;
    thumbs.forEach(function(x,i){var a=FR[i],b=i+1<FR.length?FR[i+1]:D;x.classList.toggle('in',b>from&&a<end)});
    status.textContent='Stopped. Playing back your clip from the start.';
    draw(); if(reduce){finish();return} mode='play'; pt=from; draw()}
  function finish(){mode='done'; var has=from<=MOMENT&&end>=MOMENT-2; show(has?4:frame(end)); hud.classList.remove('rec','play'); hudt.textContent='SAVED · '+fmt(end-from); again.hidden=false;
    status.textContent='Saved: one '+fmt(end-from)+' video, from '+fmt(from)+' to '+fmt(end)+'. It begins '+Math.round(saveAt-from)+' seconds before you pressed SAVE'+(has?', so the dive you reacted to is in it.':'. This time the dive is not in it.')}
  bsave.addEventListener('click',save); bstop.addEventListener('click',stop);
  again.addEventListener('click',function(){reset();status.textContent=IDLE;draw();if(!reduce)startLoop();bsave.focus()});
  function startOver(){reset();status.textContent=IDLE;draw();if(reduce){t=MOMENT+3;draw();status.textContent='The kingfisher has just caught a fish, and the 30 seconds before it are held. Press SAVE.'}else startLoop()}
  restart.addEventListener('click',function(){startOver();bsave.focus()});
  if(reduce){SPEED=0;t=MOMENT+3;draw();status.textContent='The kingfisher has just caught a fish, and the 30 seconds before it are held. Press SAVE.'}
  else{draw();startLoop()}
  var sceneOk=false, ctrlOk=false;
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){sceneOk=es[0].intersectionRatio>=.55;visible=sceneOk&&ctrlOk},{threshold:[0,.55,1]}).observe(scene);
    new IntersectionObserver(function(es){ctrlOk=es[0].intersectionRatio>=.99;visible=sceneOk&&ctrlOk},{threshold:[0,.99,1]}).observe(document.querySelector('.ctrls'));
  }else visible=true;
  var rec=$('recvid'),pr=$('playrec');
  if(rec&&pr){pr.addEventListener('click',function(){if(rec.paused){rec.play();pr.textContent='Pause the recording'}else{rec.pause();pr.textContent='Play the recording'}});
    if(!reduce&&'IntersectionObserver' in window){new IntersectionObserver(function(es){var e=es[0];if(e.isIntersecting&&e.intersectionRatio>.6&&rec.paused&&!rec.dataset.user){rec.play().then(function(){pr.textContent='Pause the recording'}).catch(function(){})}else if(!e.isIntersecting&&!rec.paused){rec.pause();pr.textContent='Play the recording'}},{threshold:[0,.6]}).observe(rec)}
    pr.addEventListener('click',function(){rec.dataset.user='1'})}
  var rv=document.querySelectorAll('.rv');
  if(!reduce&&'IntersectionObserver' in window){var o2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o2.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){o2.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
  var top=document.querySelector('.top');addEventListener('scroll',function(){top.classList.toggle('scrolled',scrollY>8)},{passive:true});
})();
