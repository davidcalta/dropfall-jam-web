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
 [['Letecká podpora','Označ místo pro bombu, nálet, napalm nebo orbitální úder.'],['Obrana pozice','Přivolej automatickou věž nebo palebnou podporu ze vzduchu.'],['Zásobování','Vyžádej si zásoby před dalším střetem. Každá schopnost má vlastní dobu obnovy.'],['Titan Drop','Na Kerberu si můžeš do výsadku vzít možnost přivolat vlastního Titana.']]
]
const kitTab=tabs('#tabs',['Pilot','Titan','Podpora'],showKit)
function showKit(i){
 kitTab(i)
 $('#kit').innerHTML=kit[i].map(([n,t,img],j)=>'<article>'+(img?'<img src="media/gun_'+img+'.webp" alt="">':'<strong>0'+(j+1)+'</strong>')+'<div><h3>'+n+'</h3><p>'+t+'</p></div></article>').join('')
 $('#screen').src='media/'+['Kerberos','Abyss','Boreas'][i]+'.png'
 $('#screen').alt=['Výběr pilotovy výzbroje','Titan pro ponor na Pelagu','Výsadek s parťákem na Boreas'][i]
}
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
