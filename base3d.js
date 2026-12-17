import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const shot=document.querySelector('#zakladna .screens');
if(shot){
const ds=[...document.querySelectorAll('#decks details')];
const DECKS=[ // [deck key, x, z, accordion index, label]
 ['hq',0,14.5,0,'Reaktor'],['pad',0,27,0,'Hangár'],['armory',-16.5,-8,1,'Zbrojnice'],['uplink',0,-18,1,'Můstek'],
 ['med',-16.5,6.5,2,'Ošetřovna'],['barracks',16.5,6.5,2,'Ubikace'],['depot',16.5,-8,3,'Nákladový prostor']];
const PARTS=[...(/nowar/.test(location.search)?[]:['warship']),'hull','floor','walk','holo','canopy_ribs','globe',...DECKS.map(d=>d[0])];
const box=document.createElement('div');box.className='base3d';box.innerHTML='<div class="b3-load">Načítám 3D model lodi…</div><button class="b3-touch" type="button">Prozkoumat ve 3D</button><button class="b3-out" type="button">Celá loď</button><div class="b3-hint">Táhni: otáčení · kolečko: přiblížení · klikni na palubu</div>';
const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();start()}},{rootMargin:'300px'});io.observe(shot);
function start(){
 let ok=true;try{const c=document.createElement('canvas');ok=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){ok=false}
 if(!ok)return;
 shot.prepend(box);shot.classList.add('has3d');
 const R=new THREE.WebGLRenderer({antialias:true,alpha:true,logarithmicDepthBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.SRGBColorSpace;box.prepend(R.domElement);
 const S=new THREE.Scene();S.add(new THREE.AmbientLight(0xffffff,1.6));const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(20,40,10);S.add(sun);
 const C=new THREE.PerspectiveCamera(38,1,1,2000);C.position.set(330,300,230);
 const O=new OrbitControls(C,R.domElement);O.target.set(0,0,-90);O.enableDamping=true;O.minDistance=22;O.maxDistance=650;O.maxPolarAngle=1.25;O.autoRotate=true;O.autoRotateSpeed=.6;O.enablePan=false;
 const coarse=matchMedia('(pointer:coarse)').matches;if(coarse){O.enabled=false;box.classList.add('locked');box.querySelector('.b3-touch').onclick=()=>{O.enabled=true;box.classList.remove('locked')}}
 ['pointerdown','wheel'].forEach(ev=>R.domElement.addEventListener(ev,()=>{O.autoRotate=false},{passive:true}));
 const draco=new DRACOLoader();draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');
 const L=new GLTFLoader();L.setDRACOLoader(draco);
 let left=PARTS.length+2,globe=null;
 let fails=0;
 const done=e=>{if(e&&e.type==='error'||e instanceof Error)fails++;if(--left===0){if(fails>3){shot.classList.remove('has3d');box.remove();return}box.classList.add('ready');if(!/nofly/.test(location.search))fly={t0:performance.now()+900,dur:3200,a:O.target.clone(),b:new THREE.Vector3(0,0,4),pa:C.position.clone(),pb:new THREE.Vector3(34,58,66)}}};
 const fix=m=>m.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(mt=>{mt.side=THREE.FrontSide})});
 PARTS.forEach(p=>L.load('media/base3d/base_'+p+'.glb',g=>{const m=g.scene;if(p==='globe'){m.position.set(0,5,-3.5);m.scale.setScalar(3.28);globe=m}if(p==='holo'){m.position.set(0,5,-3.5);m.rotation.set(8*Math.PI/180,0,-18*Math.PI/180);m.scale.setScalar(2.62)}if(p==='walk'){m.position.set(0,.08,4);m.traverse(o=>{if(o.isMesh){o.renderOrder=1;[].concat(o.material).forEach(mt=>{mt.transparent=true;mt.alphaTest=.03;mt.depthWrite=false;mt.needsUpdate=true})}})}if(p==='floor'){m.position.y=.04;m.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(mt=>{mt.vertexColors=false;mt.color&&mt.color.setScalar(.82);mt.needsUpdate=true})})}const dk=DECKS.find(d=>d[0]===p);if(dk)m.position.set(dk[1],0,dk[2]);if(p!=='floor')fix(m);S.add(m);done()},undefined,done));
 [[-15.5,26.5,0],[15.5,26.5,Math.PI]].forEach(([x,z,r])=>L.load('media/base3d/dropship.glb',g=>{const m=g.scene;m.position.set(x,.2,z);m.rotation.y=Math.PI+r;m.scale.setScalar(.85);fix(m);S.add(m);done()},undefined,done));
 const pins=DECKS.map(([k,x,z,i,lab])=>{const b=document.createElement('button');b.type='button';b.className='b3-pin';b.innerHTML='<i></i><span>'+lab+'</span>';b.onclick=()=>pick(i,[x,z]);box.append(b);return {b,v:new THREE.Vector3(x,4,z),i}});
 let fly=null;
 box.querySelector('.b3-out').onclick=()=>{O.autoRotate=true;fly={t0:performance.now(),dur:1800,a:O.target.clone(),b:new THREE.Vector3(0,0,-90),pa:C.position.clone(),pb:new THREE.Vector3(330,300,230)}};
 function pick(i,xz){ds.forEach((e,j)=>e.open=j===i);O.autoRotate=false;
  const pts=DECKS.filter(d=>d[3]===i);const cx=xz?xz[0]:pts.reduce((a,d)=>a+d[1],0)/pts.length,cz=xz?xz[1]:pts.reduce((a,d)=>a+d[2],0)/pts.length;
  const to=new THREE.Vector3(cx,0,cz),dir=C.position.clone().sub(O.target).normalize();fly={t0:performance.now(),a:O.target.clone(),b:to,pa:C.position.clone(),pb:to.clone().add(dir.multiplyScalar(42))}}
 ds.forEach((e,j)=>e.addEventListener('toggle',()=>{if(e.open&&!(fly&&performance.now()-fly.t0<50))pick(j)}));
 function size(){const w=box.clientWidth,h=box.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
 new ResizeObserver(size).observe(box);size();
 let vis=true;new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(box);
 const v=new THREE.Vector3();
 R.setAnimationLoop(t=>{if(!vis)return;
  if(fly){const k=Math.max(0,Math.min(1,(performance.now()-fly.t0)/(fly.dur||900))),e=k*k*(3-2*k);O.target.lerpVectors(fly.a,fly.b,e);C.position.lerpVectors(fly.pa,fly.pb,e);if(k>=1)fly=null}
  if(globe)globe.rotation.y=t*.0004;
  O.update();R.render(S,C);
  const open=ds.findIndex(e=>e.open),w=box.clientWidth,h=box.clientHeight;
  pins.forEach(p=>{v.copy(p.v).project(C);const behind=v.z>1;p.b.style.transform=`translate(${(v.x*.5+.5)*w}px,${(-v.y*.5+.5)*h}px)`;p.b.style.opacity=behind||C.position.distanceTo(O.target)>140?0:1;p.b.style.pointerEvents=C.position.distanceTo(O.target)>140?'none':'';p.b.classList.toggle('on',p.i===open)})});
}}
