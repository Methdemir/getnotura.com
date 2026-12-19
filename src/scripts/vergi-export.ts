export function prepareExport(){
  for(const bar of document.querySelectorAll<HTMLElement>("[data-receipt]")){
    const root = document.getElementById(bar.dataset.receipt!)!;
    const status = bar.querySelector("p[role]")!;
    const title = document.querySelector("h1")!.textContent!.trim();
    const summary = () => {
      const total = root.querySelector<HTMLElement>(".vx-result-total")!;
      return [title,root.querySelector<HTMLElement>("[data-period]")?.innerText ?? "",
        total.firstChild!.textContent!.trim(),total.querySelector("strong")!.innerText,
        total.querySelector<HTMLElement>(".vx-refund")?.innerText ?? "",
        root.querySelector<HTMLElement>(".vx-comparison .vx-note")?.innerText ?? "",
        "Bilgilendirme amaçlıdır. Resmî belge değildir."].filter(Boolean);
    };
    let collapsed:HTMLDetailsElement[]=[];
    window.addEventListener("beforeprint",()=>{
      collapsed=[...root.querySelectorAll<HTMLDetailsElement>("details:not([open])")];
      for(const section of collapsed) section.open=true;
    });
    window.addEventListener("afterprint",()=>{for(const section of collapsed) section.open=false;});
    const share = bar.querySelector<HTMLButtonElement>("[data-share-summary]")!;
    if(!navigator.share) share.textContent="Özeti kopyala";
    share.onclick = async () => {
      const text = summary().join("\n");
      try {
        if(navigator.share) await navigator.share({title,text});
        else { await navigator.clipboard.writeText(text); status.textContent="Özet panoya kopyalandı."; }
      } catch(error) {
        if((error as Error).name!=="AbortError") status.textContent="Paylaşım izni alınamadı. Görsel olarak indirebilirsiniz.";
      }
    };
    bar.querySelector<HTMLButtonElement>("[data-print]")!.onclick = () => window.print();
    bar.querySelector<HTMLButtonElement>("[data-png]")!.onclick = async () => {
      const lines=summary();
      await document.fonts.ready;
      const canvas=document.createElement("canvas");
      canvas.width=1080; canvas.height=lines.length>6?1440:1160;
      const ctx=canvas.getContext("2d");
      if(!ctx){status.textContent="Tarayıcı görsel oluşturamıyor.";return;}
      ctx.fillStyle="#08283d";ctx.fillRect(0,0,1080,canvas.height);
      ctx.fillStyle="#48dfae";ctx.fillRect(72,80,68,10);
      ctx.font="700 42px Inter";ctx.fillText("Vergi Hesabım",72,160);
      let y=260;
      for(const [index,line] of lines.entries()){
        const amount = line===lines[3];
        ctx.fillStyle=amount?"#67eec5":index===lines.length-1?"#bed4df":"#fff";
        ctx.font=amount?"800 78px Inter":index===0?"700 46px Inter":"500 34px Inter";
        let buffer="";
        for(const word of line.split(" ")){
          if(!amount && buffer && ctx.measureText(buffer+" "+word).width>930){
            ctx.fillText(buffer,72,y,930);y+=60;buffer="";
          }
          buffer+=(buffer?" ":"")+word;
        }
        ctx.fillText(buffer,72,y,930);y+=100;
      }
      ctx.font="500 30px Inter";ctx.fillText("sarperstudios.com/vergi-hesabim/",72,canvas.height-80);
      canvas.toBlob(blob=>{
        if(!blob){status.textContent="Görsel üretilemedi.";return;}
        const link=document.createElement("a");
        link.href=URL.createObjectURL(blob);link.download="vergi-hesabim.png";link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      });
    };
    new MutationObserver(()=>status.textContent="").observe(root,{childList:true});
  }
}
