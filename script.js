(function(){ const a=[{name:'Hamburg',pop:'1.85M',area:'755 km²',gdp:'€110B',sport:'Football'},{name:'Bayern',pop:'13.0M',area:'70,550 km²',gdp:'€380B',sport:'Football'}];
  const randomize=document.getElementById('randomize');
  const set = (idx)=>{ const d=a[idx%2]; document.getElementById('pop').textContent=d.pop; document.getElementById('area').textContent=d.area; document.getElementById('gdp').textContent=d.gdp; document.getElementById('sport').textContent=d.sport; };
  randomize.addEventListener('click', ()=> set(Math.floor(Math.random()*2))); set(0);
})();