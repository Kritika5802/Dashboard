
(function(){
  const $$ = s => document.querySelector(s);
  const $$$ = s => Array.from(document.querySelectorAll(s));

  // Summary
  $$('#summaryBox').value = window.__DATA__.summary;

  // KPIs
  const k = window.__DATA__.kpis;
  $$('#kpiTotalDeals').textContent = String(k.totalDeals);
  $$('#kpiHot').textContent = String(k.hot);
  $$('#kpiDropped').textContent = String(k.dropped);
  $$('#kpiDemos').textContent = String(k.demos);
  $$('#kpiDeliverables').textContent = String(k.deliverables);

  // Deliverables
  const ul = $$('#deliverablesList'); ul.innerHTML='';
  window.__DATA__.deliverables.forEach(txt=>{ const li=document.createElement('li'); li.textContent=txt; ul.appendChild(li); });

  // Canvas helpers
  function donut(canvas, values, labels, colors){
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w/2, cy = h/2;
    const r = Math.min(w,h)/2 - 10, rIn = r*0.58;
    ctx.clearRect(0,0,w,h);
    let total = values.reduce((s,v)=>s+v,0);
    let start = -Math.PI/2;
    for(let i=0;i<values.length;i++){
      const ang = total? (values[i]/total)*Math.PI*2 : 0;
      const end = start + ang;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,start,end); ctx.closePath();
      ctx.fillStyle = colors[i % colors.length]; ctx.fill();
      start = end;
    }
    // cutout
    ctx.globalCompositeOperation='destination-out'; ctx.beginPath(); ctx.arc(cx,cy,rIn,0,Math.PI*2); ctx.fill(); ctx.globalCompositeOperation='source-over';
      }

  // Draw donuts (no center totals)
  donut($$('#dealsDonut'), window.__DATA__.dealsByStage.values, window.__DATA__.dealsByStage.labels, ['#6a5acd','#a3bffa','#eae7ff','#9aa6ff','#c3d2ff']);
  donut($$('#sectorDonut'), window.__DATA__.sectorMix.values, window.__DATA__.sectorMix.labels, ['#6a5acd','#a3bffa','#eae7ff','#9aa6ff','#c3d2ff']);

  // Meetings average
  $$('#meetingsAvg').textContent = String(window.__DATA__.meetingsAvg);

  // AI tabs
  const pills = $$$('.ai-tabs .pill');
  const panels = {
    overview: document.getElementById('ai-overview'),
    utilization: document.getElementById('ai-utilization'),
    purpose: document.getElementById('ai-purpose'),
    impact: document.getElementById('ai-impact'),
    visuals: document.getElementById('ai-visuals')
  };
  pills.forEach(p=>{
    p.addEventListener('click', ()=>{
      pills.forEach(x=>x.classList.remove('active'));
      p.classList.add('active');
      Object.values(panels).forEach(el=>el.classList.add('hidden'));
      const k = p.getAttribute('data-aitab');
      panels[k]?.classList.remove('hidden');
    });
  });
})();
