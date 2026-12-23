/* Cursor, virutas y pulsaciones corporativas de MAD Center.
   Adaptación autónoma: las texturas se sirven desde assets/ del micrositio. */
(function(){
 'use strict';
 if(window.__madDudaFxInstalled || !document.body || !window.PointerEvent || !window.matchMedia) return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(any-pointer: fine)');
 const textures=['assets/chips/chip-1.webp','assets/chips/chip-2.webp','assets/chips/chip-3.webp','assets/chips/chip-4.webp','assets/chips/chip-5.webp'];
 const edges=['#a97d59','#686259','#b9a184','#a5744e','#94754b'];
 const symbol='<svg viewBox="0 0 1157 914" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linejoin="round" stroke-linecap="round" focusable="false"><path d="M29 33 L24 43 L22 55 L23 896 L135 896 L136 147 L143 148 L424 247 L428 250 L285 300 L272 311 L266 322 L264 329 L264 690 L269 705 L278 716 L288 722 L560 818 L581 823 L590 822 L863 726 L881 718 L892 706 L897 693 L897 562 L786 562 L784 630 L774 647 L759 657 L588 716 L571 715 L400 655 L385 642 L380 633 L378 626 L378 394 L383 381 L397 367 L411 361 L1016 148 L1023 147 L1024 896 L1136 896 L1136 52 L1131 39 L1119 26 L1108 20 L1099 18 L1088 18 L1073 22 L580 196 L71 17 L58 16 L44 20 Z"/><path d="M618 320 L621 323 L742 365 L754 373 L763 384 L766 392 L768 414 L768 459 L879 459 L880 331 L874 314 L860 301 L773 269 L763 268 Z"/></svg>';
 const layer=document.createElement('div'); layer.id='mad-duda-fx-layer'; layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<canvas id="mad-duda-fx-canvas"></canvas><span id="mad-duda-fx-ring"></span><span id="mad-duda-fx-dot"></span>';
 document.body.appendChild(layer);
 const canvas=layer.querySelector('canvas'), ctx=canvas.getContext('2d'), ring=layer.querySelector('#mad-duda-fx-ring'), dot=layer.querySelector('#mad-duda-fx-dot');
 window.__madDudaFxInstalled=true;
 const images=[];
 function loadTextures(){if(images.length)return; textures.forEach(src=>{const im=new Image();im.src=src;images.push(im);});}
 let x=0,y=0,rx=0,ry=0,active=false,raf=0,last=0,carry=0,particles=[],w=0,h=0,touch=null;
 const blockedSelector='#madi-duda-widget, input, textarea, select, iframe, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [data-mad-fx-off]';
 function blocked(el){return !!(el && el.closest && el.closest(blockedSelector));}
 function available(){return !!ctx&&fine.matches&&!reduced.matches;}
 function resize(){w=innerWidth;h=innerHeight; const dpr=Math.min(devicePixelRatio||1,1.5); canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);if(ctx)ctx.setTransform(dpr,0,0,dpr,0,0);}
 function place(el,a,b){el.style.transform='translate3d('+a+'px,'+b+'px,0) translate(-50%,-50%)';}
 function hide(){active=false;layer.classList.remove('mad-fx-active','mad-fx-pressed');document.documentElement.classList.remove('mad-duda-fx-cursor');particles=[];carry=0;last=0;if(raf)cancelAnimationFrame(raf);raf=0;if(ctx)ctx.clearRect(0,0,w,h);}
 function schedule(){if(!raf)raf=requestAnimationFrame(draw);}
 function chip(a,b,t){const n=Math.floor(Math.random()*textures.length);particles.push({x:a,y:b,t,n,size:7+Math.random()*6,angle:Math.random()*Math.PI,spin:(Math.random()-.5)*2.1,vx:(Math.random()-.5)*12,vy:5+Math.random()*13,life:580});if(particles.length>65)particles.splice(0,particles.length-65);}
 function draw(t){raf=0;if(!active)return;const dt=Math.min(40,last?t-last:16);last=t;const k=1-Math.exp(-dt/48);rx+=(x-rx)*k;ry+=(y-ry)*k;place(ring,rx,ry);ctx.clearRect(0,0,w,h);particles=particles.filter(p=>t-p.t<p.life);
  for(const p of particles){const f=Math.max(0,(t-p.t)/p.life),age=(t-p.t)/1000,z=p.size*(1-f*.32),im=images[p.n];ctx.save();ctx.globalAlpha=Math.pow(1-f,.85)*.86;ctx.translate(p.x+p.vx*age,p.y+p.vy*age);ctx.rotate(p.angle+p.spin*age);ctx.fillStyle='#69503b';ctx.fillRect(-z/2+1,-z/2+2,z,z);if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,-z/2,-z/2,z,z);else{ctx.fillStyle=edges[p.n];ctx.fillRect(-z/2,-z/2,z,z);}ctx.strokeStyle='#ead9bf80';ctx.lineWidth=.65;ctx.strokeRect(-z/2,-z/2,z,z);ctx.restore();}
  if(Math.abs(rx-x)+Math.abs(ry-y)>.2||particles.length)schedule();
 }
 function move(e){if(touch&&touch.id===e.pointerId&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>12)touch=null;if(e.pointerType!=='mouse'||!available()||blocked(e.target)){if(active)hide();return;}const ox=x,oy=y;x=e.clientX;y=e.clientY;const now=performance.now();if(!active){loadTextures();active=true;rx=x;ry=y;last=0;place(ring,x,y);layer.classList.add('mad-fx-active');document.documentElement.classList.add('mad-duda-fx-cursor');}else{const dist=Math.hypot(x-ox,y-oy);if(dist>0){const step=19;let at=step-carry,count=0;while(at<=dist&&count<12){const f=at/dist;chip(ox+(x-ox)*f,oy+(y-oy)*f,now);at+=step;count++;}carry=(carry+dist)%step;}}place(dot,x,y);schedule();}
 function wave(a,b){if(reduced.matches)return;const old=layer.querySelectorAll('.mad-duda-fx-wave');if(old.length>=12)old[0].remove();const el=document.createElement('span');el.className='mad-duda-fx-wave';el.innerHTML=symbol+symbol;el.style.left=a+'px';el.style.top=b+'px';layer.appendChild(el);setTimeout(()=>el.remove(),900);}
 function down(e){if(e.pointerType!=='mouse'&&active)hide();if(reduced.matches||!e.isPrimary||e.button!==0||blocked(e.target))return;if(e.pointerType==='mouse'){if(active)layer.classList.add('mad-fx-pressed');wave(e.clientX,e.clientY);}else{touch={id:e.pointerId,x:e.clientX,y:e.clientY};}}
 function up(e){layer.classList.remove('mad-fx-pressed');if(touch&&touch.id===e.pointerId){if(!blocked(e.target)&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<=12)wave(e.clientX,e.clientY);touch=null;}}
 function reset(){touch=null;hide();}
 resize();window.addEventListener('resize',resize,{passive:true});
 document.addEventListener('pointermove',move,{passive:true,capture:true});document.addEventListener('pointerdown',down,{passive:true,capture:true});document.addEventListener('pointerup',up,{passive:true,capture:true});
 document.addEventListener('pointerover',e=>{if(blocked(e.target)&&active)hide();},{passive:true,capture:true});
 document.addEventListener('pointercancel',reset,{passive:true,capture:true});document.documentElement.addEventListener('pointerleave',reset);window.addEventListener('blur',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
 [fine,reduced].forEach(m=>{const change=()=>{reset();if(reduced.matches)layer.querySelectorAll('.mad-duda-fx-wave').forEach(el=>el.remove());};if(m.addEventListener)m.addEventListener('change',change);else if(m.addListener)m.addListener(change);});
})();
