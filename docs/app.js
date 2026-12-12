const $ = s=>document.querySelector(s);
const q=$('#q'), cuisine=$('#cuisine'), time=$('#time'), veg=$('#veg'), dialog=$('dialog');
let favourites=new Set(), savedOnly=false, vegetarian=false;
try { favourites=new Set(JSON.parse(localStorage.getItem('grimoire-v1')||'[]').filter(id=>recipes[id])); } catch {}
for(const c of [...new Set(recipes.map(r=>r.cuisine))].sort()) cuisine.add(new Option(c,c));
function matches(){
 const terms=q.value.toLowerCase().split(/[ ,]+/);
 return recipes.filter(r=>(!savedOnly||favourites.has(r.id))&&(!vegetarian||r.veg)&&
 (!cuisine.value||r.cuisine===cuisine.value)&&(!time.value||r.time<=Number(time.value))&&
 terms.every(t=>[r.name,r.cuisine,...r.ingredients].join(' ').toLowerCase().includes(t)));
}
function photo(id){
 return 'style="--x:'+ [1,50,99][id%3]+'%;--y:'+ [1,50,99][Math.floor(id/3)]+'%"';
}
function render(){
 const list=matches();
 $('#saved b').textContent=favourites.size;
 $('#saved').setAttribute('aria-pressed',savedOnly);
 $('#all').setAttribute('aria-pressed',!savedOnly);
 veg.setAttribute('aria-pressed',vegetarian);
 $('#title').textContent=savedOnly?'Saved recipes':'Explore recipes';
 $('#count').textContent=list.length+' recipe'+(list.length===1?'':'s')+(savedOnly?' · Saved on this browser':'');
 $('#grid').innerHTML=list.map(r=>`<article>
 <button class="card" data-id="${r.id}"><span class="photo" ${photo(r.id)}></span>
 <small>${r.cuisine.toUpperCase()} &nbsp; · &nbsp; ${r.time} MIN</small><span class="name">${r.name}</span></button>
 <button class="heart" aria-label="Save ${r.name}" data-save="${r.id}" aria-pressed="${favourites.has(r.id)}">${favourites.has(r.id)?'♥':'♡'}</button></article>`).join('')||
 '<div class="empty"><p>'+(savedOnly&&!favourites.size?'Tap the heart on a recipe to save it here.':'No matches. Try another ingredient or clear your filters.')+'</p><button id="reset">Show all recipes</button></div>';
}
function reset(saved){
 savedOnly=saved; vegetarian=false; q.value=cuisine.value=time.value=''; render();
}
function show(id){
 const r=recipes[id];
 let servings=2;
 $('#detail').innerHTML=`<div class="photo" ${photo(id)}></div><div class="copy">
 <small>${r.cuisine} · ${r.time} min ${r.veg?' · Vegetarian':''}</small>
 <h2>${r.name}</h2><div class="row"><button class="action" data-save="${id}">${favourites.has(id)?'♥ Saved':'♡ Save'}</button>
 <div class="row"><button id="less" aria-label="Fewer servings">−</button><span aria-live="polite" id="amount"></span><button id="more" aria-label="More servings">+</button></div></div>
 <h3>Ingredients</h3><div id="items">${r.ingredients.map(()=>'<label><input type="checkbox"><span></span></label>').join('')}</div>
 <h3>Method</h3><ol>${r.steps.map(s=>'<li>'+s+'</li>').join('')}</ol></div>`;
 function scale(){
  $('#amount').textContent=servings+(servings===1?' serving':' servings');
  $('#less').disabled=servings===1; $('#more').disabled=servings===12;
  document.querySelectorAll('#items span').forEach((s,i)=>s.textContent=r.ingredients[i].replace(/^[\d.]+/,n=>Number(n)*servings/2));
 }
 $('#less').onclick=()=>{servings--;scale()};
 $('#more').onclick=()=>{servings++;scale()};
 scale();dialog.showModal();dialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.id!==undefined)show(+b.dataset.id);
 if(b.dataset.save!==undefined){
  const id=+b.dataset.save;
  if(favourites.has(id))favourites.delete(id);else favourites.add(id);
  render();
  try{localStorage.setItem('grimoire-v1',JSON.stringify([...favourites]))}catch{$('#count').textContent='Storage unavailable. Changes last until reload.'}
  if(dialog.open)b.textContent=favourites.has(id)?'♥ Saved':'♡ Save';
  else document.querySelector('[data-save="'+id+'"]')?.focus({preventScroll:true});
 }
 if(b.id==='all'||b.id==='reset'||b.id==='saved')reset(b.id==='saved');
 if(b.id==='veg'){vegetarian=!vegetarian;render()}
 if(b.id==='close')dialog.close();
 if(b.id==='random'){const list=matches();if(list.length)show(list[Math.floor(Math.random()*list.length)].id);else $('#reset').focus()}
});
q.oninput=cuisine.onchange=time.onchange=render;
render();