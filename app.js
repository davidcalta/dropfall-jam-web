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

$('#crew').innerHTML=[
 ['dps','BOB-7','Útok','Přidá vlastní palbu i orbitální údery.'],
 ['tank','Julian Reyes','Obrana','Světlicí odláká nejbližší roj na sebe.'],
 ['medic','Marcus Kade','Léčení','Léčí tě v dosahu a při nízkém zdraví přidá rychlou pomoc.'],
 ['support','Aiden Marsh','Podpora','Označuje cíle, doplňuje munici a zkracuje čekání na podporu.']
].map(([id,name,role,copy])=>'<article><img loading="lazy" src="media/mate_'+id+'.webp" alt=""><small>'+role+'</small><h3>'+name+'</h3><p>'+copy+'</p></article>').join('')
$('#decks').innerHTML=[
 ['Reaktor a hangár','Úroveň reaktoru určuje, kam až můžeš vylepšit ostatní paluby. Z hangáru odlétáš na další misi.'],
 ['Zbrojnice a můstek','Zbrojnice odemyká nové zbraně a zvyšuje poškození. Na můstku zlepšuješ podporu z oběžné dráhy.'],
 ['Ošetřovna a ubikace','Zvyš si maximální zdraví a zajisti si další posily pro případ, že výsadek nepůjde podle plánu.'],
 ['Nákladový prostor','Zásobovací drony sbírají kredity, i když nehraješ. Po návratu si je vyzvedni ve skladu.']
].map(([a,b],i)=>'<details '+(!i?'open':'')+'><summary>'+a+'</summary><p>'+b+'</p></details>').join('')
$('#modes').innerHTML=[
 ['Boss Hunt','Poraz tři bossy v kaldeře. Hledej zeleně označená slabá místa.'],
 ['Outrun the Fire','Oheň se blíží. Utíkej na sever a zkus překonat svůj rekord v metrech.'],
 ['Titan Horde','Vydrž pět vln. Mezi útoky opravuj a vylepšuj Titana.'],
 ['Titan Siege','Veď vlastní roj jednou ze dvou tras, prolom obranu věží a znič nepřátelské jádro.'],
 ['Titan Duel','Vyhraj dvě kola v souboji Titanů. Ke konci kola se bezpečná oblast zmenšuje.'],
 ['2v2 Arena','Bojuj ve dvojici proti druhému týmu. Zápas získá první tým se třemi vítěznými koly.']
].map(([n,d],i)=>'<article><strong>0'+(i+1)+'</strong><div><h3>'+n+'</h3><p>'+d+'</p></div></article>').join('')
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
 ['Titan Drop','titan.png','titan_drop','Na Kerberu si přivolej Titana. Po dopadu převezmeš řízení a můžeš se pustit přímo do roje.'],
 ['Orbitální úder','st_orb.webp','orbital','Označ místo, kde se nepřátelé shlukují. Než dopadne první salva, dostaň se z červeného kruhu.'],
 ['Strafing Run','jet.webp','strafing','Zamiř podél řady nepřátel. Stíhačky shodí bomby v rychlém sledu a prorazí ti cestu rojem.'],
 ['Napalm','st_nap.webp','napalm','Nasměruj nálet podél cesty, po které se valí roj. Oheň zasáhne i brouky za první řadou.'],
 ['500kg bomba','bomb.webp','bomb500','Hoď maják doprostřed hejna a uhni z dosahu výbuchu.'],
 ['Zásoby','st_sup.webp','supply','Dochází munice? Přivolej zásobovací modul na místo, kam se dostaneš i uprostřed boje.']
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
{const clip=$('#heroclip');const sync=()=>{if(still.matches||document.hidden)clip.pause();else clip.play().catch(()=>{})};still.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);sync()}
