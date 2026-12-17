const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const worlds=[
 ['Kerberos IV','Red Dust','mission','kerberos','Probij se kaňonem, polož bombu u hnízda a doběhni k evakuační lodi.','Na začátku jsi pěšák. Titana můžeš povolat z oběžné dráhy. Rozmysli si, jestli ho potřebuješ u hnízda, nebo až při obraně přistávací zóny.'],
 ['Boreas','Titan Blitz','blitz','boreas','Přežij sněhovou bouři, proraz ledovou stěnu a vyčisti podzemní úl.','Prvních 90 sekund drž pozici na povrchu. Po průlomu do jeskyně se už čas neodpočítává. Sleduj pulzy v ledu, které tě dovedou k hnízdu.'],
 ['Pelagos','Abyss Blitz','abyss','pelagos','Sestup v Titanovi na dno oceánu. Aktivuj oba sonary a zastav Krakena.','Na dně uhýbej z vyznačených pásů dřív, než dopadne úder. Znič všech šest chapadel. Pak se můžeš pustit do oslabeného těla Krakena.']
]
$('#worlds').innerHTML=worlds.map(([name,op,img,,desc],i)=>'<button class="world" data-film="'+i+'" style="background-image:url(media/orbit_'+img+'.webp)"><small>0'+(i+1)+' &nbsp; / &nbsp; '+op+'</small><h3>'+name+'</h3><p>'+desc+'</p><span><svg><use href="#play"/></svg> Přehrát záběr</span></button>').join('')
function tabs(sel,labels,choose){
 $(sel).innerHTML=labels.map(l=>'<button>'+l+'</button>').join('')
 const group=all(sel+' button')
 group.forEach((b,i)=>b.onclick=()=>choose(i))
 return i=>group.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
const video=$('#player video'),dialog=$('#player'),music=$('#music')
const chapter=tabs('#chapters',worlds.map(x=>x[0]),play)
function play(i){
 const [name,op,,file,,desc]=worlds[i]
 chapter(i);$('#filmTitle').textContent=name+' / '+op;$('#brief').textContent=desc
 if(!dialog.open)dialog.showModal()
 music.pause();video.src='media/'+file+'.mp4';video.play().catch(()=>{})
}
all('[data-film]').forEach(b=>b.onclick=()=>play(+b.dataset.film))
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().top>e.clientY)dialog.close()}
dialog.onclose=()=>{if(dialog.open)return;video.pause();video.removeAttribute('src');video.load();if(soundOn)startMusic()}
let soundOn=false
music.volume=.23
function soundState(on){soundOn=on;$('#sound').setAttribute('aria-pressed',on);$('#sound em').textContent=on?'ON':'OFF'}
function startMusic(){music.play().then(()=>soundState(true)).catch(()=>soundState(false))}
$('#sound').onclick=()=>{if(soundOn){music.pause();soundState(false)}else startMusic()}
const kit=[
 [['Puška AR-23','Přesnější dávky, když se na chvíli zastavíš.','ar'],['Brokovnice SG-8','Sedm projektilů v každém výstřelu proti roji zblízka.','sg'],['Odstřelovačka BR-50','Pomalá, ale prorazí pancíř i řadu nepřátel.','dm'],['Dvojice pistolí DP-17','Každá ruka sleduje jiný cíl a má vlastních 14 nábojů.','dual']],
 [['Minigun','Na Pelagu začínáš s minigunem. Další systémy instaluješ během ponoru.'],['Plamenomet','Uvolní cestu, když se roj dostane až k trupu. Hlídej zásobu paliva.'],['Raketové moduly','Salva zasáhne skupinu nepřátel. Mezi salvami potřebuje čas na přebití.'],['Pancéřování','Vylepšení trupu ti pomůže přežít zásah, kterému už nestihneš uhnout.']],
]
const unitButtons=all('.units button')
function renderKit(i){
 const icons=[[],['sh_mg.webp','sh_fl.webp','sh_rk.webp','ti_plate.png']]
 return kit[i].map(([name,text,img],j)=>{
  const file=img?'gun_'+img+'.webp':icons[i][j]
  return `<article><img loading="lazy" src="media/${file}" alt=""><div><h3>${name}</h3><p>${text}</p></div></article>`
 }).join('')
}
function showKit(i){
 unitButtons.forEach((button,j)=>button.setAttribute('aria-pressed',j===i))
 $('#kit').innerHTML=renderKit(i)
}
unitButtons.forEach((button,i)=>button.onclick=()=>showKit(i))
showKit(0)

const mates=[
 ['dps','BOB-7','DAMAGE','Útočník','#ff5c3b',[5,2,2],['Střílí po tvém boku a drží krok s rojem.','Sám přivolává orbitální údery na shluky brouků.','Z parťáků udělá nejvíc poškození.']],
 ['tank','Julian Reyes','TANK','Obrana','#ffb63b',[3,5,2],['Těžký pancíř a brokovnice zblízka.','Každých 15 s vystřelí světlici a 5 nejbližších brouků jde po něm.','Roj se dělí mezi tebe a jeho.']],
 ['medic','Marcus Kade','MEDIC','Léčení','#7dff6a',[2,3,5],['Léčí tě, když jsi do 10 metrů od něj.','Pod 45 % zdraví ti pošle rychlou dávku.','Nejlepší volba na těžkou obtížnost.']],
 ['support','Aiden Marsh','SUPPORT','Podpora','#4fc3ff',[2,3,5],['Doplňuje munici do ramenní zbraně.','Zkracuje čekání na stratagemy.','Značí nejtužší brouky a pod 35 % zdraví tě kryje štítem.']]
]
$('#crew').innerHTML='<div class="mate-stage"><div class="mate-glow"></div><img class="mate-pic" alt=""><div class="mate-tag"></div></div><div class="mate-info"><div class="mate-tabs" role="tablist">'+mates.map(([id,,role],i)=>'<button role="tab" data-i="'+i+'"><img src="media/mate_'+id+'.webp" alt=""><span><img class="ri" src="media/role_'+id+'.png" alt="">'+role+'</span><u></u></button>').join('')+'</div><div class="mate-body" aria-live="polite"></div></div>'
function pickMate(i){const [id,name,role,cz,col,st,ab]=mates[i],c=$('#crew');c.style.setProperty('--mc',col)
 all('.mate-tabs button').forEach((b,j)=>b.setAttribute('aria-selected',j===i))
 const pic=c.querySelector('.mate-pic');pic.classList.remove('swap');void pic.offsetWidth;pic.src='media/mate_'+id+'.webp';pic.alt=name;pic.classList.add('swap')
 c.querySelector('.mate-tag').textContent=role
 c.querySelector('.mate-body').innerHTML='<small><img class="ri" src="media/role_'+id+'.png" alt="">'+role+' · '+cz+'</small><h3>'+name+'</h3><ul>'+ab.map(a=>'<li>'+a+'</li>').join('')+'</ul><div class="mate-stats">'+['Útok','Obrana','Podpora'].map((n,k)=>'<div><span>'+n+'</span><b style="--v:'+st[k]+'"></b></div>').join('')+'</div>'}
let mateCur=0,mateHold=false,mateUser=0
const mateNext=()=>{if(mateHold||Date.now()<mateUser||document.hidden)return;mateCur=(mateCur+1)%mates.length;pickMate(mateCur)}
all('.mate-tabs button').forEach(b=>b.onclick=()=>{mateCur=+b.dataset.i;mateUser=Date.now()+15000;pickMate(mateCur)})
$('#crew').onpointerenter=()=>{mateHold=true;$('#crew').classList.add('hold')};$('#crew').onpointerleave=()=>{mateHold=false;$('#crew').classList.remove('hold')}
pickMate(0)
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(mateNext,5000)
{const st=$('#crew .mate-stage');if(matchMedia('(hover:hover) and (pointer:fine)').matches){st.onpointermove=e=>{const r=st.getBoundingClientRect();st.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-10+'deg');st.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg')};st.onpointerleave=()=>{st.style.removeProperty('--rx');st.style.removeProperty('--ry')}}}
$('#decks').innerHTML=[
 ['Reaktor a hangár','Reaktor určuje, kam až vylepšíš ostatní paluby.'],
 ['Zbrojnice a můstek','Nové zbraně, vyšší poškození a lepší podpora z orbity.'],
 ['Ošetřovna a ubikace','Víc zdraví a posily pro případ nouze.'],
 ['Nákladový prostor','Drony sbírají kredity, i když nehraješ.']
].map(([a,b],i)=>'<details '+(!i?'open':'')+'><summary>'+a+'</summary><p>'+b+'</p></details>').join('')
{const shot=$('#zakladna .screens'),img=shot&&shot.querySelector('img');if(img){
 const pins=[[[49,40],[50,84]],[[55,27],[80,40]],[[20,40],[20,55]],[[78,62]]]
 const map=document.createElement('div');map.className='map3d';img.replaceWith(map);map.append(img)
 const ds=all('#decks details')
 pins.forEach((ps,d)=>ps.forEach(([x,y])=>{const b=document.createElement('button');b.className='pin';b.dataset.d=d;b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',ds[d].querySelector('summary').textContent);b.onclick=()=>{ds.forEach((e,j)=>e.open=j===d)};map.append(b)}))
 const sync=()=>{const d=ds.findIndex(e=>e.open);all('.map3d .pin').forEach(b=>b.classList.toggle('on',+b.dataset.d===d))}
 ds.forEach(e=>e.addEventListener('toggle',()=>{if(e.open)ds.forEach(o=>{if(o!==e)o.open=false});sync()}));sync()
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){shot.onpointermove=e=>{const r=shot.getBoundingClientRect();map.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');map.style.setProperty('--rx',(34-((e.clientY-r.top)/r.height-.5)*12)+'deg')};shot.onpointerleave=()=>{map.style.removeProperty('--rx');map.style.removeProperty('--ry')}}
}}
const MODE_ICONS={"Boss Hunt": "<circle cx=\"24\" cy=\"24\" r=\"14\"/><path d=\"M24 4v10M24 34v10M4 24h10M34 24h10\"/><circle cx=\"24\" cy=\"24\" r=\"3\" fill=\"currentColor\"/>", "Outrun the Fire": "<path d=\"M24 44c-8 0-13-5-13-12 0-8 7-11 8-19 5 3 7 8 6 12 2-1 4-4 4-7 5 4 8 9 8 14 0 7-5 12-13 12z\"/><path d=\"M24 44c-3 0-5-2-5-5 0-4 4-5 5-9 3 3 5 5 5 9 0 3-2 5-5 5z\" fill=\"currentColor\"/>", "Titan Horde": "<path d=\"M24 5l16 6v11c0 11-7 18-16 21C15 40 8 33 8 22V11z\"/><path d=\"M15 21h18M15 28h18\" opacity=\".55\"/>", "Titan Siege": "<path d=\"M12 44V18l-4-4V6h6v4h4V6h4v4h4V6h4v4h4V6h6v8l-4 4v26z\"/><path d=\"M20 44v-9a4 4 0 0 1 8 0v9\"/>", "Titan Duel": "<path d=\"M8 8l22 22M8 8h7M8 8v7M40 8L18 30M40 8h-7M40 8v7\"/><path d=\"M26 34l8 8M14 42l8-8M30 30l4 4M18 30l-4 4\"/>", "2v2 Arena": "<circle cx=\"11\" cy=\"14\" r=\"4\"/><circle cx=\"20\" cy=\"18\" r=\"4\"/><circle cx=\"37\" cy=\"14\" r=\"4\"/><circle cx=\"28\" cy=\"18\" r=\"4\"/><path d=\"M5 34c0-6 3-9 6-9M14 38c0-6 3-9 6-9s6 3 6 9M43 34c0-6-3-9-6-9M34 38c0-6-3-9-6-9\"/><path d=\"M24 4v6\" opacity=\".55\"/>"}
$('#modes').innerHTML=[
 ['Boss Hunt','Poraz tři bossy v kaldeře. Hledej zeleně označená slabá místa.'],
 ['Outrun the Fire','Oheň se blíží. Utíkej na sever a zkus překonat svůj rekord v metrech.'],
 ['Titan Horde','Vydrž pět vln. Mezi útoky opravuj a vylepšuj Titana.'],
 ['Titan Siege','Veď vlastní roj jednou ze dvou tras, prolom obranu věží a znič nepřátelské jádro.'],
 ['Titan Duel','Vyhraj dvě kola v souboji Titanů. Ke konci kola se bezpečná oblast zmenšuje.'],
 ['2v2 Arena','Bojuj ve dvojici proti druhému týmu. Zápas získá první tým se třemi vítěznými koly.']
].map(([n,d],i)=>'<article><span class="mode-ico"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+MODE_ICONS[n]+'</svg><strong>0'+(i+1)+'</strong></span><div><h3>'+n+'</h3><p>'+d+'</p></div></article>').join('')
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
$('#links').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const links=all('#links a')
function sync(){let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.35).pop()
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=links.at(-1)
 links.forEach(a=>a.classList.toggle('active',a===current))}
addEventListener('scroll',sync,{passive:true});sync()

// The particles live behind the copy. Pause the entire scene outside the viewport.
function heroMotion(){
 const hero=$('.hero'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const layer=document.createElement('div')
 layer.className='embers'
 layer.setAttribute('aria-hidden','true')
 hero.prepend(layer)
 let visible=false
 function update(){
  const moving=visible && !document.hidden && !reduced.matches
  hero.classList.toggle('moving',moving)
  if(!moving || layer.childElementCount) return
  const rand=(a,b)=>a+Math.random()*(b-a)
  for(let i=0;i<76;i++){
   const p=document.createElement('i'), ash=i%4===0, near=i%7===0
   const x=rand(0,100), duration=ash?rand(6,11):rand(2.4,6.8)
   p.className=ash?'ash':'spark'
   p.style.cssText=`left:${x}%;--rise:${rand(35,108)}%;--wind:${rand(-30,132)}px;--curl:${rand(-36,36)}px;--light:${(x < 46 ? .48 : 1)*rand(.55,1)};--size:${near?rand(2.6,4):rand(1,2.3)}px;animation-duration:${duration}s;animation-delay:${-duration*Math.random()}s`
   layer.append(p)
  }
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(hero)
 document.addEventListener('visibilitychange',update)
 reduced.addEventListener('change',update)
}
heroMotion()

const calls=[
 ['Titan Drop','titan.png','titan_drop','Přivolej Titana a po dopadu převezmi řízení.'],
 ['Orbitální úder','st_orb.webp','orbital','Označ shluk nepřátel a uteč z červeného kruhu.'],
 ['Strafing Run','jet.webp','strafing','Stíhačky prorazí cestu podél celé řady nepřátel.'],
 ['Napalm','st_nap.webp','napalm','Oheň zasáhne i brouky za první řadou.'],
 ['500kg bomba','bomb.webp','bomb500','Hoď maják do hejna a uhni z dosahu.'],
 ['Gunship','st_gunship.png','gunship','Gunship krouží nad bojištěm a kropí roj z palubních děl.']
]
const feed=$('#call-video'),still=matchMedia('(prefers-reduced-motion: reduce)')
let visibleFeed=false, manualPause=false, chosen=-1
function playFeed(){
 if(visibleFeed && !document.hidden && !still.matches && !manualPause){
  feed.play().catch(()=>{})
 }else if(!visibleFeed || document.hidden || still.matches) feed.pause()
}
function chooseCall(i){
 const [title,,file,text]=calls[i]
 if(chosen===i){feed.currentTime=0;feed.play().catch(()=>{});return}
 chosen=i
 all('#calls button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 $('#call-title').textContent=title
 $('#call-text').textContent=text
 feed.setAttribute('aria-label','Ukázka ze hry – '+title)
 feed.poster='media/call_'+file+'.webp'
 feed.src='media/call_'+file+'.mp4?v=game1'
 feed.onerror=()=>{feed.removeAttribute('src');feed.poster='media/call_'+file+'.webp'}
 manualPause=false
 playFeed()
}
calls.forEach(([title,icon],i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-controls','call-video')
 b.innerHTML=`<img src="media/${icon}" alt="" loading="lazy"><span>${title}</span>`
 b.onclick=()=>chooseCall(i)
 $('#calls').append(b)
})
chooseCall(0)
feed.onpause=()=>{if(visibleFeed && !document.hidden && !feed.seeking && feed.currentTime>0)manualPause=true}
feed.onplay=()=>{manualPause=false}
new IntersectionObserver(([entry])=>{
 visibleFeed=entry.isIntersecting
 $('#orbita').classList.toggle('on-air',visibleFeed)
 playFeed()
},{threshold:.1}).observe(feed)
document.addEventListener('visibilitychange',playFeed)
still.addEventListener('change',playFeed)

$('#moremodes').onclick=e=>{$('#modes').classList.add('all');e.currentTarget.remove()}
