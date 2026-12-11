/* Offline, lightweight 2.5D crowd animator. The photorealistic venue plate stays behind this independently animated dancer layer. */
(() => {
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const skinTones=['#f1c6a4','#d69c78','#a86f51','#744b3a','#e4b995','#b77d5f','#8a5b46','#f0d0b3'];
  const outfits=['#b74843','#437d78','#d0a74f','#647da3','#9b678c','#557c4e','#ca754d','#d4d5d8','#334350','#795c45'];
  const hairColors=['#17171c','#33251f','#4a3023','#b28a52','#222b35','#704b37'];

  function makeDancer(i,total){
    const depth=.36+Math.random()*.64;
    return {x:.025+Math.random()*.95,depth,ground:.40+depth*.58,scale:.38+depth*.59,
      phase:Math.random()*Math.PI*2,speed:.65+Math.random()*1.15,
      skin:skinTones[(i*3+Math.floor(Math.random()*skinTones.length))%skinTones.length],
      shirt:outfits[(i*5+Math.floor(Math.random()*outfits.length))%outfits.length],
      pants:outfits[(i*7+Math.floor(Math.random()*outfits.length))%outfits.length],
      hair:hairColors[(i*2+Math.floor(Math.random()*hairColors.length))%hairColors.length],
      hairShape:Math.floor(Math.random()*4),pose:Math.random(),size:.9+Math.random()*.2};
  }

  function init(canvas){
    const ctx=canvas?.getContext?.('2d');
    if(!ctx)return {update(){}};
    const dancers=Array.from({length:26},(_,i)=>makeDancer(i,26)).sort((a,b)=>a.ground-b.ground);
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
    let width=0,height=0,dpr=1,energy=62,restrained=false,venue='club',frame=0,last=0,raf=0;

    function resize(){
      const r=canvas.getBoundingClientRect(); if(!r.width||!r.height)return;
      width=r.width;height=r.height;dpr=Math.min(1.5,window.devicePixelRatio||1);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);paint(performance.now());
    }
    function segment(x1,y1,x2,y2,color,w){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();}
    function ellipse(x,y,rx,ry,color){ctx.beginPath();ctx.ellipse(x,y,Math.max(.2,rx),Math.max(.2,ry),0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
    function drawDancer(p,t){
      const e=restrained?Math.min(energy,58):energy;
      const x=p.x*width, floor=p.ground*height, sc=p.scale*p.size;
      const wave=Math.sin(t*.001*p.speed+p.phase), sway=wave*(.035+e*.00055);
      const jump=!restrained&&e>73?Math.max(0,Math.sin(t*.0023*p.speed+p.phase))*Math.min(7,(e-68)*.24):Math.abs(wave)*.7;
      const rise=e>76?(Math.sin(t*.0015*p.speed+p.phase+p.pose*4)>.02):e>55?(Math.sin(t*.0011*p.speed+p.phase+p.pose*5)>.55):false;
      ctx.save();ctx.translate(x,floor-jump);ctx.rotate(sway);ctx.scale(sc,sc);
      ellipse(0,-1,16,3,'#05060855');
      // Legs and shoes move independently to avoid a row of identical bobbing cut-outs.
      const step=wave*3.2;
      segment(-5,-23,-7+step,-4,p.pants,8);segment(5,-23,7-step,-4,p.pants,8);
      segment(-7+step,-4,-12+step,-2,'#171a20',4);segment(7-step,-4,12-step,-2,'#171a20',4);
      // Shirt/jacket silhouette, gradient shading, and a subtle collar.
      const torso=ctx.createLinearGradient(-14,-64,15,-18);torso.addColorStop(0,p.shirt);torso.addColorStop(.58,p.shirt);torso.addColorStop(1,'#12161c');
      ctx.beginPath();ctx.moveTo(-8,-60);ctx.quadraticCurveTo(-15,-58,-15,-47);ctx.lineTo(-12,-25);ctx.quadraticCurveTo(0,-20,12,-25);ctx.lineTo(15,-47);ctx.quadraticCurveTo(14,-58,7,-60);ctx.lineTo(4,-63);ctx.lineTo(-4,-63);ctx.closePath();ctx.fillStyle=torso;ctx.fill();
      ctx.strokeStyle='#ffffff2b';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8,-57);ctx.lineTo(-4,-42);ctx.lineTo(0,-47);ctx.lineTo(4,-42);ctx.lineTo(8,-57);ctx.stroke();
      // Sleeves, articulated forearms and hands. At peak, dancers take turns throwing hands up.
      const isLeftUp=rise&&(p.pose<.66||e>91),isRightUp=rise&&(p.pose>.28||e>91);
      for(const side of [-1,1]){
        const up=side<0?isLeftUp:isRightUp, shoulderX=side*11, shoulderY=-55;
        const armSwing=wave*5;
        const elbowX=side*(up?19:22)+armSwing*.25;
        const elbowY=up?-72:-38+armSwing;
        const handX=side*(up?22:29)+armSwing;
        const handY=up?-91+Math.sin(t*.003+p.phase)*3:-31+armSwing;
        segment(shoulderX,shoulderY,elbowX,elbowY,p.shirt,7);
        segment(elbowX,elbowY,handX,handY,p.skin,5.3);
        ellipse(handX,handY,3,3.5,p.skin);
        if(up&&e>70){segment(handX,handY-1,handX+side*1,handY-8,p.skin,1.5);segment(handX,handY,handX+side*4,handY-6,p.skin,1.4);}
      }
      // Neck, face, hair and tiny light-catching details add readable human silhouettes at scale.
      ctx.fillStyle=p.skin;ctx.fillRect(-3,-67,6,8);
      ellipse(0,-73,7.2,9,p.skin);
      ctx.fillStyle=p.hair;ctx.beginPath();
      if(p.hairShape===0){ctx.ellipse(0,-78,7.6,5.2,0,Math.PI,Math.PI*2);ctx.lineTo(7,-72);ctx.quadraticCurveTo(3,-75,0,-74);ctx.quadraticCurveTo(-4,-74,-7,-71);}
      else if(p.hairShape===1){ctx.ellipse(0,-77,8.3,7.2,0,Math.PI,Math.PI*2);ctx.lineTo(8,-69);ctx.quadraticCurveTo(4,-67,3,-71);ctx.quadraticCurveTo(-3,-66,-8,-71);}
      else if(p.hairShape===2){ctx.ellipse(0,-78,8,5,0,Math.PI,Math.PI*2);ctx.lineTo(8,-68);ctx.lineTo(5,-65);ctx.lineTo(3,-71);ctx.lineTo(-1,-66);ctx.lineTo(-4,-72);ctx.lineTo(-8,-68);}
      else{ctx.ellipse(0,-79,6.5,4.5,0,Math.PI,Math.PI*2);ctx.lineTo(7,-73);ctx.quadraticCurveTo(8,-65,2,-67);ctx.lineTo(-1,-73);ctx.lineTo(-7,-69);}
      ctx.closePath();ctx.fill();
      // Warm rim light responds to room energy; lower energy remains calm and low-contrast.
      ctx.globalAlpha=.08+e*.0015;ctx.strokeStyle=venue==='memorial'?'#f0d6ad':'#b9fff1';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-14,-48);ctx.lineTo(-11,-26);ctx.stroke();ctx.globalAlpha=1;
      ctx.restore();
    }
    function paint(t){
      if(!width||!height)return;ctx.clearRect(0,0,width,height);
      // Low haze keeps the photo plate and animated foreground visually integrated.
      const glow=ctx.createLinearGradient(0,height*.48,0,height);glow.addColorStop(0,'#75dfdb00');glow.addColorStop(1,restrained?'#d1a97722':'#e28d6330');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
      for(const p of dancers)drawDancer(p,t);
    }
    function tick(t){if(t-last>32){paint(t);last=t;}if(!reduced)raf=requestAnimationFrame(tick);}
    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    observer?.observe(canvas);window.addEventListener('resize',resize,{passive:true});resize();
    if(!reduced)raf=requestAnimationFrame(tick);
    return {update(value,isRestrained,scene){energy=clamp(value,0,100);restrained=!!isRestrained;venue=scene||'club';if(reduced)paint(performance.now());},destroy(){cancelAnimationFrame(raf);observer?.disconnect();window.removeEventListener('resize',resize);}};
  }
  window.MoveMeCrowd={init};
})();
