(function(){
const R=window.WS_REPOS,$=(s,e)=>(e||document).querySelector(s),$$=(s,e)=>[...(e||document).querySelectorAll(s)];
const list=$('#xl'),det=$('#xd'),live={},LC={Python:'#5b7aa6'};
let cur=0,tab=0;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const idx=id=>R.findIndex(r=>r.id===id);
const ago=iso=>{const d=Math.floor((Date.now()-Date.parse(iso))/864e5);return d<1?'today':d===1?'yesterday':d<14?d+' days ago':d<60?Math.round(d/7)+' weeks ago':d<700?Math.round(d/30)+' months ago':Math.round(d/365)+' years ago'};
const ql=l=>{const e=esc(l);return l[0]==='#'?'<span class="c">'+e+'</span>':l.slice(0,2)==='$ '?'<span class="p">$</span> '+e.slice(2):e};
const copyText=ls=>ls.filter(l=>l[0]!=='#').map(l=>l.replace(/^\$ /,'')).join('\n');
const flash=(b,t)=>{const o=b.textContent;b.textContent=t||'Copied';setTimeout(()=>{b.textContent=o},1400)};
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}flash(b)};
const qsHTML=r=>{const q=r.qs[tab];return '<div class="qs"><div class="qh"><div class="qt" role="tablist">'+r.qs.map((x,i)=>'<button role="tab" aria-selected="'+(i===tab)+'" data-tab="'+i+'">'+x.t+'</button>').join('')+'</div><button class="cp" data-cp>Copy</button></div><pre class="qc">'+q.l.map(ql).join('\n')+'</pre>'+(q.n?'<p class="qn">'+esc(q.n)+'</p>':'')+'</div>'};
const detailHTML=r=>{const L=live[r.id]||{},lang=(LC[r.lang]?'<i class="ld" style="background:'+LC[r.lang]+'"></i>':'')+r.lang,f=[['Language',lang],['License',r.lic],['Install',r.dist]];
if(L.pushed)f.push(['Updated',ago(L.pushed)]);if(L.stars!=null)f.push(['Stars','★ '+L.stars]);
return '<div class="crumb">wiresage / '+r.id+'</div><h3>'+r.id+'</h3><div class="chips"><span>'+r.cat+'</span></div><p class="dd">'+r.desc+'</p><dl class="facts">'+f.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl><ul class="feats">'+r.feats.map(x=>'<li><span>'+x+'</span></li>').join('')+'</ul><div class="qw"><h4>Quick start</h4>'+qsHTML(r)+'</div><div class="acts"><a class="btn p" href="https://github.com/wiresage/'+r.id+'" target="_blank" rel="noopener">Open repository ↗</a>'+r.links.map(l=>'<a class="btn" href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+'</a>').join('')+'</div>'};
const toExp=()=>{const y=$('#projects').getBoundingClientRect().top+window.scrollY-84;window.scrollTo({top:y,behavior:'smooth'})};
function select(i,o){o=o||{};cur=i;tab=0;$$('.row',list).forEach((b,j)=>b.setAttribute('aria-current',j===i));det.innerHTML=detailHTML(R[i]);if(!o.quiet){try{history.replaceState(null,'','#p/'+R[i].id)}catch(e){}}if(o.scroll)toExp()}
list.innerHTML=R.map((r,i)=>'<li><button class="row" data-i="'+i+'" aria-current="false"><span class="nm">'+r.id+'</span><span class="ct">'+r.cat+'</span><span class="tg">'+r.tag+'</span></button></li>').join('');
$('#xc').textContent=R.length+' projects';$$('[data-count]').forEach(e=>{e.textContent=R.length+' projects'});
list.addEventListener('click',e=>{const b=e.target.closest('.row');if(b)select(+b.dataset.i)});
list.addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;e.preventDefault();const n=Math.max(0,Math.min(R.length-1,cur+(e.key==='ArrowDown'?1:-1)));select(n);$$('.row',list)[n].focus()});
det.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){tab=+t.dataset.tab;$('.qw',det).innerHTML='<h4>Quick start</h4>'+qsHTML(R[cur]);return}
const c=e.target.closest('[data-cp]');if(c){copy(copyText(R[cur].qs[tab].l),c);return}
const g=e.target.closest('[data-go]');if(g){select(idx(g.dataset.go),{scroll:true})}});
$$('a[href^="#p/"]').forEach(a=>a.addEventListener('click',e=>{const i=idx(a.getAttribute('href').slice(3));if(i<0)return;e.preventDefault();select(i,{scroll:true})}));
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>copy(b.dataset.copy,b)));
const hv=()=>{const m=location.hash.match(/^#p\/([\w.-]+)/);return m?idx(m[1]):-1};
const h0=hv();select(h0>=0?h0:0,{quiet:h0<0});if(h0>=0)setTimeout(toExp,80);
window.addEventListener('hashchange',()=>{const h=hv();if(h>=0&&h!==cur){select(h,{quiet:true});toExp()}});
if(window.fetch)fetch('https://api.github.com/orgs/wiresage/repos?per_page=100',{headers:{Accept:'application/vnd.github+json'}}).then(r=>r.ok?r.json():Promise.reject()).then(a=>{a.forEach(x=>{live[x.name]={stars:x.stargazers_count,pushed:x.pushed_at}});det.innerHTML=detailHTML(R[cur])}).catch(()=>{});
})();
