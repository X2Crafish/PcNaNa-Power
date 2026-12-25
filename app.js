// หน้าเว็บทั้งหมดอยู่ในไฟล์นี้ ข้อมูลชิ้นส่วนอยู่ใน parts.json (รุ่นปัจจุบัน) classic.json (รุ่นเก่า) ราคาอยู่ใน prices.json
{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const n0=x=>Math.round(x).toLocaleString('en-US'),n1=x=>x.toLocaleString('en-US',{maximumFractionDigits:1}),n2=x=>x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
// ชื่อ, วัตต์ตอนเล่นเกม, วัตต์งานหนัก
const CPU={
'AMD Ryzen 9000':[['Ryzen 9 9950X3D',105,200],['Ryzen 9 9950X',115,200],['Ryzen 9 9900X',105,162],['Ryzen 7 9850X3D',104,150],['Ryzen 7 9800X3D',79,140],['Ryzen 7 9700X',70,88],['Ryzen 5 9600X',65,88]],
'AMD Ryzen 7000 / 8000':[['Ryzen 9 7950X',110,230],['Ryzen 9 7900X',100,200],['Ryzen 7 7800X3D',54,80],['Ryzen 7 7700 / 7700X',70,110],['Ryzen 5 7600 / 7600X',62,95],['Ryzen 5 7500F',58,80],['Ryzen 7 8700G',65,87],['Ryzen 5 8600G',60,85]],
'AMD Ryzen 5000 และเก่ากว่า':[['Ryzen 9 5900X / 5950X',95,142],['Ryzen 7 5800X3D',70,110],['Ryzen 7 5700X3D',60,90],['Ryzen 7 5800X',85,135],['Ryzen 7 5700X',60,76],['Ryzen 5 5600 / 5600X',58,76],['Ryzen 5 5600G',50,76],['Ryzen 5 5500',50,72],['Ryzen 5 3600',58,85],['Ryzen 5 2600',60,80]],
'Intel Core Ultra 200S':[['Core Ultra 9 285K',105,250],['Core Ultra 7 270K Plus',110,250],['Core Ultra 7 265K',95,240],['Core Ultra 5 250K Plus',85,159],['Core Ultra 5 245K',75,159],['Core Ultra 5 225 / 225F',55,115]],
'Intel Core รุ่น 12–14':[['Core i9-14900K / 13900K',134,253],['Core i7-14700K',115,253],['Core i7-13700K',105,240],['Core i5-14600K / 13600K',85,181],['Core i5-14400F / 13400F',55,110],['Core i3-14100F / 13100F',42,70],['Core i9-12900K',105,240],['Core i7-12700K / 12700F',80,180],['Core i5-12400F',48,95],['Core i3-12100F',38,60]],
'Intel Core รุ่นเก่ากว่า':[['Core i7-10700 / 11700',75,140],['Core i5-10400F / 11400F',55,100],['Core i7-8700 / 9700',65,110],['Core i5-8400 / 9400F',50,75],['Core i7-7700 / 6700',50,70],['Core i5-4xxx ถึง 7xxx',45,65]]};
const GPU={
'NVIDIA RTX 50':[['RTX 5090',575],['RTX 5080',360],['RTX 5070 Ti',300],['RTX 5070',250],['RTX 5060 Ti',180],['RTX 5060',145],['RTX 5050',130]],
'NVIDIA RTX 40':[['RTX 4090',450],['RTX 4080 / 4080 Super',320],['RTX 4070 Ti / Ti Super',285],['RTX 4070 Super',220],['RTX 4070',200],['RTX 4060 Ti',160],['RTX 4060',115]],
'NVIDIA RTX 30':[['RTX 3090',350],['RTX 3080',320],['RTX 3070 Ti',290],['RTX 3070',220],['RTX 3060 Ti',200],['RTX 3060',170],['RTX 3050 8GB',130]],
'NVIDIA รุ่นเก่ากว่า':[['RTX 2080 Ti',250],['RTX 2070 Super',215],['RTX 2060',160],['GTX 1660 Super',125],['GTX 1660 Ti / 1660',120],['GTX 1650',75],['GTX 1080 Ti',250],['GTX 1070',150],['GTX 1060',120],['GTX 1050 Ti',75]],
'AMD Radeon RX 9000 / 7000':[['RX 9070 XT',304],['RX 9070',220],['RX 9060 XT',160],['RX 7900 XTX',355],['RX 7900 XT',315],['RX 7900 GRE',260],['RX 7800 XT',263],['RX 7700 XT',245],['RX 7600 XT',190],['RX 7600',165]],
'AMD Radeon RX 6000 และเก่ากว่า':[['RX 6900 XT / 6800 XT',300],['RX 6800',250],['RX 6750 XT',250],['RX 6700 XT',230],['RX 6650 XT',180],['RX 6600 XT',160],['RX 6600',132],['RX 6500 XT',107],['RX 580',185],['RX 570',150]],
'Intel Arc':[['Arc B580',190],['Arc B570',150],['Arc A770 / A750',225],['Arc A380',75]]};
const PSU=[['ไม่รู้ / ไม่มี 80 Plus',.78],['80 Plus White',.82],['80 Plus Bronze',.85],['80 Plus Gold',.89],['80 Plus Platinum',.91],['80 Plus Titanium',.93]];
const MON=[['22–24 นิ้ว FHD',20],['24–27 นิ้ว FHD 144Hz+',28],['27 นิ้ว QHD',35],['27 นิ้ว OLED',50],['32 นิ้ว 4K',50],['34 นิ้ว Ultrawide',50],['49 นิ้ว Ultrawide',80]];
// ชื่อ, ทั่วไป, เล่นเกม, งานหนัก (วัตต์ที่ปลั๊ก)
const NB=[['บางเบา ชิปประหยัดไฟ / MacBook Air',10,28,30],['ทำงานทั่วไป Core i5 / Ryzen 5',15,45,50],['MacBook Pro / สายครีเอเตอร์',18,75,90],['เกมมิ่ง RTX 3050–5050',25,140,120],['เกมมิ่ง RTX 4060–5060',30,180,150],['เกมมิ่ง RTX 4080–5090',38,270,220]];
const STEP=[['ram','แรม (แถว)',1,8],['ssd','SSD (ตัว)',0,8],['hdd','ฮาร์ดดิสก์จานหมุน (ลูก)',0,12],['fan','พัดลมเคส (ตัว)',0,12]];
const MODE=[['game','เล่นเกม'],['light','ทั่วไป'],['heavy','งานหนัก'],['rest','พัก']];
const DEF={kind:'pc',cpu:'Ryzen 5 7500F',cpuW:80,gpu:'RTX 4060',gpuW:150,psu:'2',ram:2,ssd:1,hdd:0,fan:3,cool:'0',nb:'3',mon:'1',monN:'1',hg:3,hl:4,hh:0,days:26,rest:'off',tar:'home',base:300,cls:'2',ft:16.23,vat:7,flat:7};
const flat=o=>Object.entries(o).flatMap(([g,a])=>a.map(x=>[...x,g]));
const cpus=flat(CPU),gpus=flat(GPU);
let S={...DEF},saved=[],mode='month',undo=null;

const num=(v,a,b)=>Math.min(b,Math.max(a,parseFloat(v)||0));
function watts(s,m,o={}){ // กำลังไฟที่ปลั๊ก แยกตามชิ้น
  const mon=MON[s.mon][1]*s.monN,sb=.4*s.monN;
  if(m==='rest'){
    if(s.rest==='unplug')return{};
    if(s.rest==='idle'){const w=watts(s,'light',o);w['จอภาพ']=sb;return w}
    return{'ตอนพักเครื่อง':(s.rest==='sleep'?(s.kind==='nb'?1.5:3):(s.kind==='nb'?.5:1))+sb}}
  if(s.kind==='nb'){const b=NB[s.nb];return{'โน้ตบุ๊ก':b[{light:1,game:2,heavy:3}[m]],'จอภาพ':mon}}
  let c=cpus.find(x=>x[0]===s.cpu)||['',num(s.cpuW,1,600)*.7,num(s.cpuW,1,600),'AMD'];
  const cl=Math.min(c[1],c[3].startsWith('Intel')?18:28),g=s.gpu==='none'?0:s.gpu==='custom'?num(s.gpuW,0,1000):(gpus.find(x=>x[0]===s.gpu)||[0,0])[1];
  const gl=g?6+g*.03:0,k=o.gpu||1;
  const cw={light:cl,game:c[1],heavy:c[2]}[m],gw={light:gl,game:Math.max(gl,g*.9*k),heavy:Math.max(gl,g*.6*k)}[m];
  const other=18+s.ram*3+s.ssd*2+s.hdd*6+s.fan*2+(+s.cool?10:0);
  const eff=(o.eff||PSU[s.psu][1])-(m==='light'?.05:0);
  return{'CPU':cw,'การ์ดจอ':gw,'เมนบอร์ด แรม ไดรฟ์ พัดลม':other,'สูญเสียในเพาเวอร์ซัพพลาย':(cw+gw+other)*(1/eff-1),'จอภาพ':mon}}
const tot=o=>Object.values(o).reduce((a,b)=>a+b,0);
function energy(u,cls){const T=cls==='1'?[[15,2.3488],[25,2.9882],[200,3],[400,4.1584],[1/0,4.3583]]:[[200,3],[400,4.1584],[1/0,4.3583]];
  let c=0,p=0;for(const[t,r]of T){c+=Math.max(0,Math.min(u,t)-p)*r;p=t}return c}
function price(s,u){if(s.tar==='flat')return u*num(s.flat,0,50);const b=num(s.base,0,20000);
  return(energy(b+u,s.cls)-energy(b,s.cls)+u*(parseFloat(s.ft)||0)/100)*(1+num(s.vat,0,30)/100)}
function calc(s,o){const h={game:s.hg*s.days,light:s.hl*s.days,heavy:s.hh*s.days};h.rest=Math.max(0,720-h.game-h.light-h.heavy);
  const w={},parts={};let u=0;for(const[m]of MODE){const p=watts(s,m,o);w[m]=tot(p);for(const k in p){const e=p[k]*h[m]/1000;parts[k]=(parts[k]||0)+e;u+=e}}
  const b=price(s,u);return{w,parts,u,b,r:u?b/u:price(s,1)}}
const spec=s=>s.kind==='nb'?'โน้ตบุ๊ก '+NB[s.nb][0]:(s.cpu==='custom'?'CPU '+num(s.cpuW,1,600)+'W':s.cpu)+' + '+(s.gpu==='none'?'ไม่มีการ์ดจอแยก':s.gpu==='custom'?'การ์ดจอ '+num(s.gpuW,0,1000)+'W':s.gpu);


// ---------- หน้าค่าไฟ ----------
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
let tmr=0;
function toast(t,label,fn){const el=$('toast');el.textContent=t;clearTimeout(tmr);
  if(fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>{el.textContent='';fn()});el.append(b)}
  tmr=setTimeout(()=>el.textContent='',fn?8000:2500)}
const PART={'CPU':['CPU','M-9 -9h18v18h-18zM-4 -4h8v8h-8zM-5 -9v-4M0 -9v-4M5 -9v-4M-5 13v-4M0 13v-4M5 13v-4'],'การ์ดจอ':['การ์ดจอ','M-14 -8h28v14h-28zM-10 6v4h12v-4M7 -1m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M-7 -1m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0'],
 'เมนบอร์ด แรม ไดรฟ์ พัดลม':['บอร์ด แรม ไดรฟ์','M-11 -11h22v22h-22zM-7 -7h8v8h-8zM5 -7v13M8 -7v13M-7 6h8'],'สูญเสียในเพาเวอร์ซัพพลาย':['สูญเสียในเพาเวอร์','M-13 -9h26v18h-26zM4 0m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M-9 -4h5M-9 0h5M-9 4h5'],
 'จอภาพ':['จอภาพ','M-13 -10h26v16h-26zM0 6v5M-6 11h12'],'โน้ตบุ๊ก':['โน้ตบุ๊ก','M-10 -9h20v13h-20zM-14 4h28l-2 5h-24z'],'ตอนพักเครื่อง':['ตอนพักเครื่อง','M4 -10a10 10 0 1 0 6 14a8 8 0 0 1 -6 -14z']};
// ลายวงจร: เส้นหนาตามเงิน (หรือวัตต์เมื่อเลือกโหมด) เส้นที่แพงสุดเป็นทองแดงเปิดผิว
let wireArgs=null;
function wire(){
  if(!wireArgs)return;const{rows,unit}=wireArgs,sv=$('wire'),W=Math.round(sv.clientWidth)||340,sum=rows.reduce((a,r)=>a+r[1],0);
  if(!sum){sv.setAttribute('viewBox',`0 0 ${W} 90`);sv.style.height='90px';sv.innerHTML=`<text x="0" y="46">โหมดนี้ไม่ใช้ไฟ หรือยังไม่ได้ใส่ชั่วโมงใช้งาน</text>`;return}
  const n=rows.length,rh=W>460?74:60,room=Math.min(W*.27,130),gap=5,x0=6,top=58,H=top+n*rh+4,scale=(room-gap*(n-1))/sum,w=rows.map(r=>Math.max(2.5,r[1]*scale)),px=Math.max(x0+room+46,W*.42);
  const X=[];let x=x0;for(let i=n-1;i>=0;i--){X[i]=x+w[i]/2;x+=w[i]+gap}
  const out=rows.map((r,i)=>{const y=top+i*rh+rh/2,k=16+w[i]/2,d=`M${X[i].toFixed(1)} 40V${y-k}L${(X[i]+k).toFixed(1)} ${y}H${px}`,[t,g]=PART[r[0]]||[r[0],''];
    return`<g class="${i?'':'hot'}"><path class="t" d="${d}" stroke-width="${w[i].toFixed(1)}"/>${w[i]>5?`<path class="c" d="${d}"/>`:''}<circle class="pad" cx="${px}" cy="${y}" r="9"/><path class="g" transform="translate(${px+34} ${y})" d="${g}"/><text class="v" x="${px+60}" y="${y-1}">${n0(r[1])} ${unit}</text><text x="${px+60}" y="${y+17}">${t}</text></g>`});
  sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.style.height=H+'px';
  const bw=x-gap-x0+12;sv.innerHTML=`<rect x="${x0-6}" y="8" width="${bw}" height="34" rx="3" fill="#fff"/><path d="M${x0-6+bw/2-12} 8V0M${x0-6+bw/2+12} 8V0" stroke="#fff" stroke-width="6"/><text x="${x0+bw+4}" y="31">ปลั๊กไฟ</text>`+out.reverse().join('')}
const wireRO=new ResizeObserver(()=>wire());wireRO.observe($('wire'));

function show(){
  const R=calc(S);
  $('baht').textContent=n0(R.b);$('year').textContent='ปีละ '+n0(R.b*12);
  $('sum').textContent=spec(S)+' ใช้ไฟเดือนละ '+n1(R.u)+' หน่วย เฉลี่ยหน่วยละ '+n2(R.r)+' บาท';
  $('modes').innerHTML=[['month','ทั้งเดือน'],...MODE].map(([k,t])=>`<button type="button" data-m="${k}" aria-pressed="${k===mode}">${t}<b>${k==='month'?n1(R.u):n0(R.w[k])}${k==='month'?'':' W'}</b>${k==='month'?'หน่วย':n2(R.w[k]/1000*R.r)+' บ./ชม.'}</button>`).join('');
  const src=mode==='month'?Object.entries(R.parts).map(([k,e])=>[k,e*R.r]):Object.entries(watts(S,mode));
  wireArgs={rows:src.filter(x=>x[1]>=.5).sort((a,b)=>b[1]-a[1]),unit:mode==='month'?'บาท':'W'};wire();
  const off=24-S.hg-S.hl-S.hh;$('day').innerHTML=[['g',S.hg,'เกม'],['h',S.hh,'งานหนัก'],['l',S.hl,'ทั่วไป'],['r',off,'พัก']].filter(x=>x[1]>0).map(([c,h,t])=>`<i class="${c}" style="width:${h/24*100}%">${h>=3?t+' '+h:''}</i>`).join('');
  const T=[],add=(t,s,o)=>{const v=R.b-calc(s,o).b;if(v>=1)T.push([t,v])};
  if(S.hg>=1)add('เล่นเกมน้อยลงวันละ 1 ชั่วโมง',{...S,hg:S.hg-1});
  if(S.rest==='idle')add('ปิดเครื่องแทนการเปิดทิ้งไว้',{...S,rest:'off'});if(S.rest==='sleep')add('ปิดเครื่องแทน Sleep',{...S,rest:'off'});if(S.rest==='off')add('ปิดสวิตช์ปลั๊กเมื่อไม่ใช้',{...S,rest:'unplug'});
  if(S.kind==='pc'){if(S.gpu!=='none')add('ตั้ง Power limit การ์ดจอที่ 80%',S,{gpu:.8});if(S.psu<3)add('ใช้เพาเวอร์ซัพพลาย 80 Plus Gold',{...S,psu:'3'})}
  if(S.monN>1)add('ใช้จอน้อยลง 1 จอ',{...S,monN:S.monN-1});
  if(S.hl>=1)add('ใช้งานทั่วไปน้อยลงวันละ 1 ชั่วโมง',{...S,hl:S.hl-1});
  $('tips').innerHTML=T.sort((a,b)=>b[1]-a[1]).slice(0,5).map(([t,v])=>`<p><span>${t}</span><b>${n0(v)} บาท <small>ต่อเดือน</small></b></p>`).join('')||'<p>ใช้ไฟน้อยมากแล้ว</p>';
  $('rate').textContent=S.tar==='flat'?'หอหลายแห่งรวมภาษีในราคาต่อหน่วยแล้ว ใส่ราคาตามที่จ่ายจริง':'หน่วยที่คอมใช้คิดเฉลี่ย '+n2(R.r)+' บาท รวม Ft และ VAT แล้ว';
  drawBuild();if(view==='price')drawCat();if(view==='saved')drawSaved();persist()}
function persist(){try{localStorage.setItem('pcwatt.v1',JSON.stringify({S,saved,B:packB(B),prices,used,view}))}catch{}}
function drawSaved(){
  const bd=$('sk-build').checked,L=saved.map(x=>{const b=calc(x.s).b;return{...x,m:b,p:+x.b?.price||0}}),M=Math.max(1,...L.map(x=>x.p+x.m*36)),lo=Math.min(...L.map(x=>x.m));
  $('skh').textContent=bd?(count()?`จัดไว้ ${count()} จาก 8 อย่าง ราคา ${n0(total())} บาท`:'ยังไม่ได้จัดสเปค ไปเลือกชิ้นส่วนที่หน้าจัดสเปคก่อน'):spec(S)+' เดือนละ '+n0(calc(S).b)+' บาท';
  $('copy').hidden=bd;
  $('list').innerHTML=L.length?`<h2 style="margin-top:36px">ที่บันทึกไว้ ${L.length} ชุด</h2><div class="key"><span><i class="w"></i>ราคาเครื่อง</span><span><i class="e"></i>ค่าไฟ 3 ปี</span></div>`+L.map((x,i)=>`<div class="sv"><div><strong>${esc(x.n)}</strong><br><small>${esc(spec(x.s))}</small></div><button class="btn alt sm" data-load="${i}">เปิด</button><button class="btn alt sm" data-del="${i}">ลบ</button><p>ค่าไฟเดือนละ <b>${n0(x.m)} บาท</b>${L.length>1&&x.m===lo?' <span class="tag">ค่าไฟถูกสุด</span>':''}${x.p?`<br>เครื่อง ${n0(x.p)} + ไฟ 3 ปี ${n0(x.m*36)} = <b>${n0(x.p+x.m*36)} บาท</b>`:''}</p><div class="mix"><i style="width:${x.p/M*100}%"></i><u style="width:${x.m*36/M*100}%"></u></div></div>`).join(''):'<p class="hint" style="margin-top:28px">ยังไม่มีสเปคที่บันทึก บันทึกสองชุดขึ้นไปแล้วจะเทียบราคาและค่าไฟกันได้</p>'}
function fill(){ // ใส่ค่าจาก state ลงฟอร์ม
  for(const k of['cpuW','gpuW','psu','cool','nb','mon','monN','hg','hl','hh','days','rest','base','cls','ft','vat','flat'])$(k).value=S[k];
  $('kind-'+S.kind).checked=$('tar-'+S.tar).checked=true;sync()}
function sync(){
  $('pcbox').hidden=S.kind!=='pc';$('nbbox').hidden=S.kind!=='nb';
  $('cpuW').hidden=S.cpu!=='custom';$('gpuW').hidden=S.gpu!=='custom';$('homebox').hidden=S.tar!=='home';$('flatbox').hidden=S.tar!=='flat';
  for(const k of['hg','hl','hh'])$(k+'-o').textContent=S[k]+' ชม.';$('days-o').textContent=S.days+' วัน';
  for(const[k]of STEP)$(k+'-o').textContent=S[k];modelBtns();show()}
function modelBtns(){
  for(const c of['cpu','gpu']){const v=S[c],l=c==='cpu'?cpus:gpus,x=l.find(y=>y[0]===v),m=MODEL[c].find(y=>y.n===v);
    const sub=v==='custom'?'ใส่วัตต์ในช่องด้านล่าง':v==='none'?'ใช้จอในตัว CPU':(c==='cpu'?`เล่นเกมราว ${n0(x[1])} W งานหนัก ${n0(x[2])} W`:`สูงสุด ${n0(x[1])} W`)+(m&&(m.p.n||m.p.u)?', '+(m.p.n?priceTx(m.p.n,m.p.ns)+' บาท':'มือสอง '+priceTx(m.p.u,m.p.us)+' บาท'):'');
    $(c).innerHTML=`<strong>${esc(v==='custom'?'ใส่วัตต์เอง':v==='none'?'ไม่มีการ์ดจอแยก':v)}</strong><small>${sub}</small><u>เปลี่ยน</u>`}}
function clean(o){const s={...DEF};if(o&&typeof o==='object')for(const k in DEF)if(typeof o[k]===typeof DEF[k]||(o[k]!=null&&typeof o[k]!=='object'))s[k]=typeof DEF[k]==='number'?(o[k]===''?'':+o[k]||0):String(o[k]);
  if(!PSU[s.psu])s.psu=DEF.psu;if(!MON[s.mon])s.mon=DEF.mon;if(!NB[s.nb])s.nb=DEF.nb;
  if(s.cpu!=='custom'&&!cpus.some(x=>x[0]===s.cpu))s.cpu=DEF.cpu;if(!['none','custom'].includes(s.gpu)&&!gpus.some(x=>x[0]===s.gpu))s.gpu=DEF.gpu;
  if(!['pc','nb'].includes(s.kind))s.kind='pc';if(!['home','flat'].includes(s.tar))s.tar='home';return s}

// ---------- ข้อมูลร่วมของชิ้นส่วนและราคา ----------
const PL=PartsLib,PR=PriceLib,CAT={cpu:'CPU',mb:'เมนบอร์ด',ram:'แรม',gpu:'การ์ดจอ',st:'ไดรฟ์เก็บข้อมูล',psu:'เพาเวอร์ซัพพลาย',cs:'เคส',cool:'ชุดระบายความร้อน'},CK=Object.keys(CAT);
const EMPTY=()=>({cpu:null,mb:null,ram:null,ramq:1,gpu:null,st:[],psu:null,cs:null,cool:null});
let B=EMPTY(),prices={},used={},view='cost',P=null,D=null; // P.d[หมวด]=แถวข้อมูล D=ตารางราคา prices=ราคาที่ผู้ใช้ใส่เอง used=ชิ้นที่เลือกแบบมือสอง
const rowOk=(c,r)=>Array.isArray(r)&&r.length===PL.F[c].length+3&&r.every(x=>typeof x==='string'||typeof x==='number')&&/^[0-9a-f]{8}$/.test(r[0]);
function cleanB(o){const b=EMPTY();if(!o||typeof o!=='object')return b;
  for(const c of CK)if(c!=='st'&&rowOk(c,o[c]))b[c]=o[c];if(o.gpu==='none')b.gpu='none';if(o.cool==='stock')b.cool='stock';
  if(Array.isArray(o.st))b.st=o.st.filter(r=>rowOk('st',r)).slice(0,8);b.ramq=num(o.ramq,1,4);return b}
const packB=b=>({...b,st:[...b.st]});
const op=(c,r)=>Array.isArray(r)?PL.open(c,r):r;
const opened=b=>({cpu:op('cpu',b.cpu),mb:op('mb',b.mb),ram:op('ram',b.ram),ramq:b.ramq,gpu:op('gpu',b.gpu),st:b.st.map(r=>op('st',r)),psu:op('psu',b.psu),cs:op('cs',b.cs),cool:op('cool',b.cool)});
const count=()=>CK.filter(c=>c==='st'?B.st.length:B[c]).length;
const priceTx=(v,s)=>(s?'':'~')+n0(v);
const srcTx=s=>s&&D?.src[s]?`${D.src[s][0]} (${D.src[s][1]})`:'ประมาณ';
// ราคาที่ใช้จริงของชิ้นหนึ่งในสเปค: ราคาที่ใส่เอง > มือหนึ่ง/มือสองตามที่เลือก
function cost(c,r){const f=PR.ref(D,c,PL.open(c,r)),own=+prices[r[0]]||0,sec=f.u&&(!f.n||used[r[0]])?1:0;return{...f,own,sec,v:own||(sec?f.u:f.n),est:!own&&!(sec?f.us:f.ns)}}
const parts=()=>CK.flatMap(c=>(c==='st'?B.st:[B[c]]).filter(Array.isArray).map(r=>[c,r]));
const total=()=>parts().reduce((a,[c,r])=>a+cost(c,r).v*(c==='ram'?B.ramq:1),0);

// จับคู่ชื่อในฐานข้อมูลกับตารางวัตต์เดิม ถ้าไม่มีให้ประมาณจาก TDP และเพดานไฟ
const cpuTok=s=>{s=s.toLowerCase();const m=s.match(/ultra \d (\d{3}[a-z]*(?: plus)?)/)||s.match(/(\d{4,5}[a-z0-9]*)/);return m?m[1].replace(/kf\b/,'k').replace(/(\d)f\b/,'$1'):''};
const cpuMap={},gpuMap={};
for(const x of cpus)for(const t of x[0].split(' / '))if(cpuTok(t))cpuMap[(/^Ryzen/.test(x[0])?'a':'i')+cpuTok(x[0].startsWith('Core Ultra')&&!/ultra/i.test(t)?'ultra 0 '+t:t)]??=x;
const chipKey=s=>s.toLowerCase().replace(/ lhr$/,'').replace(/ \d+ ?gb$/,'').replace(/\s+/g,' ');
for(const x of gpus)x[0].split(' / ').forEach((t,i)=>{const w=x[0].split(' ');gpuMap[chipKey(i?(/^[A-Z]?\d/.test(t)?w[0]:w[0]+' '+w[1])+' '+t:t)]??=x});
const shortCpu=n=>n.replace(/^(AMD|Intel) /,'').replace(/ \d\.\d+ ?GHz.*$/,'').replace(/ 10th Anniv.*$/,'').replace(/^(Core i\d) /,'$1-').replace(/^A6 A6/,'A6');
const cpuHeavy=o=>o.ppt||Math.round(o.tdp*1.35);
const cpuGame=o=>{const h=cpuHeavy(o);return Math.round(Math.min(h*.7,40+h*.3))};
const cpuW=o=>{const x=/ryzen|core/i.test(o.n)&&!/threadripper/i.test(o.n)?cpuMap[(/ryzen/i.test(o.n)?'a':'i')+cpuTok(o.n)]:null;return x?[x[1],x[2]]:[cpuGame(o),cpuHeavy(o)]};
let MODEL={cpu:[],gpu:[]},CHIP={}; // รุ่นที่ไม่ซ้ำ ใช้ทั้งหน้าค่าไฟและหน้าราคา
const chipW=o=>CHIP[PR.canon(o)]?.w||o.tdp;
const gpuW=o=>{const m=chipW(o);return Math.abs(o.tdp-m)>m*.4?m:o.tdp};
const gpuBrand=c=>/^(RTX|GTX|GT) /.test(c)?'NVIDIA':/^Arc/.test(c)?'Intel Arc':'AMD Radeon';
const yr=o=>o.y||(o.cat==='cpu'&&PL.BORN[o.sock])||0;
const CHIPY=[[/^RTX 50/,2025],[/^RTX 40/,2023],[/^RTX 30/,2021],[/^RTX 20/,2019],[/^GTX 16/,2019],[/^RX 9/,2025],[/^RX 7/,2023],[/^RX 6/,2021],[/^RX 5\d00/,2020],[/^Arc B/,2025],[/^Arc A/,2022]];
function buildModels(){
  const g={};for(const r of P.d.gpu){const o=PL.open('gpu',r);(g[PR.canon(o)]??=[]).push(o)}
  CHIP={};for(const k in g){const a=g[k],t=a.map(o=>o.tdp).sort((x,y)=>x-y)[a.length>>1],x=gpuMap[chipKey(k)],o=a[0];CHIP[k]={n:k,c:'gpu',o,cnt:a.length,w:x&&Math.abs(x[1]-t)<=x[1]*.25?x[1]:t,y:(CHIPY.find(z=>z[0].test(k))||[0,o.y])[1],p:PR.ref(D,'gpu',{...o,n:k})}}
  const c={};for(const r of P.d.cpu){const o=PL.open('cpu',r),k=PR.pk(o.n);if(!c[k])c[k]={n:shortCpu(o.n),c:'cpu',o,r,w:cpuW(o),y:yr(o),p:PR.ref(D,'cpu',o)}}
  MODEL={cpu:Object.values(c),gpu:Object.values(CHIP)}}
function addDyn(kind,row){const l=kind==='c'?cpus:gpus;if(l.some(x=>x[0]===row[0]))return;row.dyn=true;l.push(row);store('pcwatt.dyn',{c:cpus.filter(x=>x.dyn).map(x=>[...x]),g:gpus.filter(x=>x.dyn).map(x=>[...x])})}
function restoreDyn(){const o=store('pcwatt.dyn');const okr=(r,n)=>Array.isArray(r)&&r.length===n&&typeof r[0]==='string'&&r.slice(1,-1).every(x=>typeof x==='number')&&typeof r[n-1]==='string';
  (o?.c||[]).filter(r=>okr(r,4)).forEach(r=>addDyn('c',r));(o?.g||[]).filter(r=>okr(r,3)).forEach(r=>addDyn('g',r))}
const cpuName=o=>{const n=shortCpu(o.n),w=cpuW(o);addDyn('c',[n,w[0],w[1],/^AMD/.test(o.n)?'AMD':'Intel']);return n};
const gpuName=o=>{const n=PR.canon(o);addDyn('g',[n,chipW(o),gpuBrand(n)]);return n};
function peak(b){const {cpu,gpu,ram,st,cool}=b;if(!cpu&&!(gpu&&gpu!=='none'))return 0;
  const h=cpu?cpuW(cpu)[1]:0,hdd=st.filter(x=>x.type==='HDD').length;
  return Math.round(h+(gpu&&gpu!=='none'?gpuW(gpu):0)+18+(ram?ram.sticks*b.ramq*3:0)+(st.length-hdd)*2+hdd*6+S.fan*2+(cool&&cool.wet?10:0))}
function buildState(){const b=opened(B),s={...S,kind:'pc'},e=b.psu?b.psu.eff:null;
  if(b.cpu)s.cpu=cpuName(b.cpu);if(b.gpu)s.gpu=b.gpu==='none'?'none':gpuName(b.gpu);
  if(e!=null)s.psu=/Titanium/.test(e)?'5':/Platinum/.test(e)?'4':/Gold/.test(e)?'3':/Bronze|Silver/.test(e)?'2':/80/.test(e)?'1':'0';
  if(b.ram)s.ram=num(b.ram.sticks*b.ramq,1,8);if(b.st.length){s.hdd=b.st.filter(x=>x.type==='HDD').length;s.ssd=b.st.length-s.hdd}
  if(b.cool)s.cool=b.cool.wet?'1':'0';return s}
// ค่าไฟต่อเดือนของ CPU หรือการ์ดจอตัวเดียว ตามชั่วโมงใช้งานในหน้าค่าไฟ
function partBaht(m,rate){const hr=S.days/1000/PSU[S.psu][1]*rate,i=m.c==='cpu';if(i){const cl=Math.min(m.w[0],/^AMD/.test(m.o.n)?28:18);return(m.w[0]*S.hg+cl*S.hl+m.w[1]*S.hh)*hr}
  const id=6+m.w*.03;return(Math.max(id,m.w*.9)*S.hg+id*S.hl+Math.max(id,m.w*.6)*S.hh)*hr}

const tb=g=>g>=1000?+(g/1000).toFixed(1)+' TB':g+' GB',mm=v=>v?v+' มม.':'ไม่ระบุ';
const LINE={cpu:o=>`${o.cores} คอร์ ${o.thr} เธรด, ${o.sock}, TDP ${o.tdp} W${o.igpu?', มีจอในตัว':', ไม่มีจอในตัว'}`,
 mb:o=>`${o.sock}, ${o.chip}, ${o.ff}, ${o.mem} ${o.slots} ช่อง, M.2 ${o.m2?o.m2+' ช่อง':PL.isOldSock(o.sock)?'ไม่มี':'ไม่ระบุ'}`,
 ram:o=>`${o.mem}-${o.mhz}${o.cl?' CL'+o.cl:''}, ${o.sticks*o.gb} GB (${o.sticks} × ${o.gb} GB)`,
 gpu:o=>`${o.chip.replace(/ \d+ GB$/,'')}, ${o.gb} GB, ${o.tdp} W, ยาว ${mm(o.len)}`,
 st:o=>`${o.type} ${tb(o.gb)}, ${o.ff}, ${o.bus}`,
 psu:o=>`${o.w} W, ${o.eff||'ไม่ระบุ 80 Plus'}, ${o.ff}${o.c12?', มีหัว 12V-2x6':''}`,
 cs:o=>`${o.type}, การ์ดจอยาวได้ ${mm(o.gpu)}, ฮีตซิงก์สูงได้ ${mm(o.cool)}`,
 cool:o=>o.wet?`ชุดน้ำ${o.rad?' '+o.rad+' มม.':''}`:`ฮีตซิงก์ สูง ${mm(o.h)}`};
const SPECIAL={gpu:['none','ไม่ใส่การ์ดจอ ใช้จอในตัว CPU'],cool:['stock','ใช้พัดลมที่แถมกับ CPU']};
// ชุดตัวอย่าง เรียงตาม CPU บอร์ด แรม การ์ดจอ ไดรฟ์ เพาเวอร์ เคส ชุดระบายความร้อน
const PRE=[['เล่นเกม 1080p',['ea28e46f','42cfc9f6','044f0d87','4a180a98','036ace82','2d6332a6','20cf5e59','010abcce']],['เล่นเกม 1440p',['7ab840c3','5e60ab94','0f3fcc36','70da8636','3656fcb5','08e59cd7','4281f6fc','27cc18ba']],
 ['มือสอง งบประหยัด',['ab5183e2','edd9feac','fba09d28','a88f94f8','5f20fef5','333c9ca4','485f1c29','c2a12821'],1],['มือสอง DDR4',['275a1d46','5e4a6378','058ddcee','bbc9015c','036ace82','2d6332a6','20cf5e59','010abcce'],1],
 ['ตัดต่อ เรนเดอร์',['ee2ac384','80d454d2','1279878e','57c2d0d0','18e3b4f5','11449671','3cf043a7','0c87072d']],['ทำงาน ไม่มีการ์ดจอ',['ac833b07','87653f27','044f0d87','none','036ace82','333c9ca4','485f1c29','stock']]];
const find=(c,id)=>P&&P.d[c].find(r=>r[0]===id);
const seek=n=>'https://www.google.com/search?q='+encodeURIComponent('ราคา '+n);

// ---------- หน้าจัดสเปค ----------
function board(b,bads){
  const cls=(c,v)=>`${v?'on':'off'}${bads.has(c)?' bad':''}`,g=(c,v,body,k)=>`<g data-p="${k||c}" class="${cls(c,v)}" role="button" tabindex="0" aria-label="${v?'เปลี่ยน':'เลือก'}${CAT[c]}">${body}</g>`,tx=(x,y,t,max)=>`<text x="${x}" y="${y}"${t.length*8.2>max?` textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''}>${esc(t)}</text>`;
  const cut=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t,cn=b.cpu?shortCpu(b.cpu.n).replace(/^(Ryzen|Core|Xeon|Pentium|Celeron|Athlon)( Gold| Ultra| Threadripper| PRO| II| 2 Duo| 2 Quad| X4)?( \d(?= ))?( X\d(?= ))? ?/,'').trim()||'CPU':'CPU';
  const rn=b.ram?Math.min(4,b.ram.sticks*b.ramq):0,gl=b.gpu&&b.gpu!=='none',L=gl?Math.max(150,Math.min(262,(b.gpu.len||240)*.8)):262,m2=b.st.filter(x=>/^M/.test(x.ff)),sa=b.st.filter(x=>!/^M/.test(x.ff)),cool=b.cool;
  const deco='<path class="deco" d="M190 60h14M190 72h14M190 84h14M190 96h14M190 108h14M96 158v24M108 158v24M120 158v24M132 158v24M150 254v14l10 10h20M270 130l20 20v36M282 126l22 22v30M60 254v12M72 254v12M250 40l-14 -14h-60"/>';
  $('box').innerHTML=`<rect x="6" y="6" width="348" height="318" rx="10" fill="none" stroke="#fff" stroke-width="2"/>${deco}${[[22,22],[338,22],[22,306],[338,306]].map(([x,y])=>`<circle class="hole" cx="${x}" cy="${y}" r="6"/>`).join('')}`+
   g('cool',cool,`<circle class="a" cx="114" cy="100" r="66"/><path class="d" d="M114 40a60 60 0 0 1 42 18M54 100a60 60 0 0 1 18 -42"/>${tx(114,157,cool?(cool==='stock'?'พัดลมแถม':cool.wet?'ชุดน้ำ '+(cool.rad||''):'ฮีตซิงก์'):'ฮีตซิงก์',86)}`)+
   g('cpu',b.cpu,`<rect class="a" x="74" y="64" width="80" height="72" rx="4" ${b.cpu?'style="stroke:#1537c8"':''}/><path class="d" d="M80 70h68v60h-68z"/>${tx(114,105,cut(cn,12),62)}`)+
   g('ram',b.ram,`${[0,1,2,3].map(i=>`<rect class="a" ${b.ram&&i>=rn?'style="fill:var(--mask2);stroke-dasharray:5 4;stroke-width:1.5"':''} x="${212+i*15}" y="34" width="10" height="112" rx="2"/>`).join('')}<rect x="206" y="28" width="68" height="146" fill="transparent"/><text x="240" y="166" style="fill:#fff">${b.ram?esc(tb(b.ram.sticks*b.ram.gb*b.ramq)):'แรม'}</text>`)+
   g('psu',b.psu,`<rect class="a" x="292" y="40" width="50" height="106" rx="4"/><path class="d" d="M300 50h34M300 58h34M300 66h34M300 118m17 0m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0"/>${tx(317,93,b.psu?b.psu.w+' W':'เพาเวอร์',44)}`)+
   g('gpu',b.gpu,gl?`<rect class="a" x="22" y="180" width="${L}" height="66" rx="5"/><path class="d" d="${L>225?'M58 213m-23 0a23 23 0 1 0 46 0a23 23 0 1 0 -46 0':''}M${22+L-36} 213m-23 0a23 23 0 1 0 46 0a23 23 0 1 0 -46 0"/>${tx(L>225?22+L/2:22+(L-62)/2+2,218,PR.canon(b.gpu),L>225?L-122:L-72)}`:`<rect class="a" x="22" y="198" width="262" height="30" rx="3"/>${tx(153,218,b.gpu?'ใช้จอในตัว CPU':'การ์ดจอ',200)}`)+
   g('st',m2.length||(!sa.length&&0),`<rect class="a" x="38" y="272" width="104" height="28" rx="3"/><path class="d" d="M130 272v28"/>${tx(84,291,m2.length?(m2.length>1?m2.length+'× ':'')+tb(m2[0].gb)+' M.2':sa.length?'เพิ่ม M.2':'SSD / HDD',92)}`,B.st.length?'st.m':'st')+
   (sa.length?g('st',1,`<rect class="a" x="292" y="196" width="50" height="50" rx="4"/><path class="d" d="M298 202h38v26h-38z"/>${tx(317,240,sa.length>1?sa.length+' ลูก':tb(sa[0].gb),44)}`,'st.s'):'')+
   g('mb',b.mb,`<rect class="a" x="154" y="264" width="72" height="44" rx="4"/>${tx(190,291,b.mb?b.mb.chip:'เมนบอร์ด',62)}`)+
   g('cs',b.cs,`<rect class="a" x="238" y="264" width="84" height="44" rx="4"/>${tx(280,291,b.cs?b.cs.type.replace(/ Tower/,'').replace('Micro ATX','mATX'):'เคส',74)}`)}
function drawBuild(){
  const b=opened(B),w=peak(b),iss=PL.check({...b,watt:w}),bads=new Set(iss.filter(x=>x[0]==='bad').flatMap(x=>x[1])),n=count(),T=total(),nb=iss.filter(x=>x[0]==='bad').length,bs=B.cpu&&B.gpu?calc(buildState()).b:null,all=parts(),no=all.filter(([c,r])=>!cost(c,r).v).length;
  $('bp').textContent=n0(T);$('bpt').textContent=!all.length?'ยังไม่ได้เลือก':no?`ยังไม่มีราคา ${no} ชิ้น`:`รวม ${all.length} ชิ้น`;
  $('bw').textContent=w?n0(w)+' W':'–';$('bb').textContent=bs==null?'–':n0(bs)+' บาท';$('b3').textContent=bs==null?'–':n0(T+bs*36)+' บาท';
  $('bsum').textContent=!n?'แตะช่องบนเมนบอร์ดเพื่อเลือกชิ้นส่วน หรือเริ่มจากชุดตัวอย่างด้านล่าง':`เลือกแล้ว ${n} จาก 8 อย่าง `+(nb?`ใส่กันไม่ได้ ${nb} จุด`:'ใส่ด้วยกันได้')+(w?` เพาเวอร์แนะนำ ${PL.recommend(w)} W ขึ้นไป`:'');
  board(b,bads);
  const slot=(c,r,i)=>{const o=op(c,r),sp=typeof r==='string'?SPECIAL[c][1]:'',k=`${c}${i!=null?'.'+i:''}`,q=c==='ram'?B.ramq:1,p=sp?null:cost(c,r);
    return`<div class="slot${bads.has(c)?' bad':''}"><button type="button" class="p" data-pick="${k}"><small class="cat">${CAT[c]}${bads.has(c)?' ใส่ด้วยกันไม่ได้':''}</small><strong>${esc(sp||o.n)}</strong>${sp?'':`<small>${esc(LINE[c](o))}</small><b>${p.v?(p.est?'~':'')+n0(p.v*q):'ไม่มีราคา'}</b>`}</button><div class="m">${sp?'':`<div class="duo" role="group" aria-label="ราคาที่ใช้">${p.n?`<button type="button" data-cond="${o.id}.0" aria-pressed="${!p.own&&!p.sec}">ใหม่ ${priceTx(p.n,p.ns)}</button>`:''}${p.u?`<button type="button" data-cond="${o.id}.1" aria-pressed="${!p.own&&!!p.sec}">มือสอง ${priceTx(p.u,p.us)}</button>`:''}<button type="button" data-own="${o.id}" aria-pressed="${!!p.own}" aria-expanded="${ownId===o.id||!!p.own}">ใส่เอง</button></div>`}<button type="button" class="mini" data-rm="${k}" aria-label="เอา${CAT[c]}ออก"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2"/></svg></button>${!sp&&(ownId===o.id||p.own)?`<input type="number" inputmode="numeric" min="0" max="999999" id="pr-${o.id}" data-price="${o.id}" value="${p.own||''}" placeholder="กี่บาท" aria-label="ราคาที่ได้จริงของ ${esc(o.n)}"><a href="${esc(seek(o.n))}" target="_blank" rel="noopener">หาราคาล่าสุด</a>`:''}${c==='ram'?`<div class="qty"><span>ชุด</span><button type="button" class="mini" data-q="-1" aria-label="ลดชุดแรม">−</button><output>${B.ramq}</output><button type="button" class="mini" data-q="1" aria-label="เพิ่มชุดแรม">+</button></div>`:''}</div></div>`};
  const empty=(c,t)=>`<div class="slot"><button type="button" class="p e" data-pick="${c}">${t}</button></div>`,act=document.activeElement,typing=act&&act.dataset&&act.dataset.price;
  if(!typing)$('slots').innerHTML=CK.map(c=>c==='st'?B.st.map((r,i)=>slot(c,r,i)).join('')+empty('st',B.st.length?'เพิ่มไดรฟ์อีกตัว':'เลือก'+CAT.st):B[c]?slot(c,B[c]):empty(c,'เลือก'+(c==='cpu'?' ':'')+CAT[c])).join('');
  $('sumrow').innerHTML=T?`<span>รวมทั้งเครื่อง</span><b>${n0(T)} บาท</b>`:'';
  const miss=CK.filter(c=>c==='st'?!B.st.length:!B[c]).map(c=>CAT[c]),LV={bad:'ใส่ไม่ได้',warn:'ควรเช็ค',info:'แนะนำ'};
  $('issues').innerHTML=!n?'<li style="display:block">เลือกชิ้นส่วนก่อน แล้วผลเช็คซ็อกเก็ต แรม ขนาดเคส และกำลังไฟจะขึ้นตรงนี้</li>':(nb?'':'<li class="good"><b>ผ่าน</b><span>ชิ้นที่เลือกไว้ใส่ด้วยกันได้</span></li>')+['bad','warn','info'].flatMap(l=>iss.filter(x=>x[0]===l)).map(x=>`<li class="${x[0]}"><b>${LV[x[0]]}</b><span>${esc(x[2])}</span></li>`).join('')+(miss.length?`<li class="info"><b>ยังขาด</b><span>${miss.join(', ')}</span></li>`:'')}
let ownId='';
function put(c,r,i){if(c==='st'){if(i!=null)B.st[i]=r;else if(B.st.length<8)B.st.push(r)}else B[c]=r;show()}

// ---------- หน้าต่างเลือกชิ้นส่วน ใช้ร่วมกันสองงาน: เลือกชิ้นจริง (pick) กับเลือกรุ่นในหน้าค่าไฟ (pickModel) ----------
let K=null,klim=60;
const rate80=e=>/Titanium/.test(e)?'Titanium':/Platinum/.test(e)?'Platinum':/Gold/.test(e)?'Gold':/Bronze|Silver/.test(e)?'Bronze':'ทั่วไป';
const near=(a,x)=>a.reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p);
const SIZE=[120,250,500,1000,2000,3000,4000,6000,8000,10000,12000,14000,16000,18000,20000,22000,24000,28000,32000,36000],PW=[300,400,450,500,550,600,650,700,750,850,1000,1200,1500,1600,2000];
const FACET={cpu:['ทุกซ็อกเก็ต',o=>o.sock],mb:['ทุกชิปเซ็ต',o=>`${o.chip} (${o.sock})`],ram:['ทุกความจุ',o=>`${o.mem} ${o.sticks*o.gb} GB`],gpu:['ทุกชิป',o=>PR.canon(o)],
 st:['ทุกความจุ',o=>`${o.type==='HDD'?'HDD':/^PCIe/.test(o.bus)?'SSD NVMe':'SSD SATA'} ${tb(near(SIZE,o.gb))}`],psu:['ทุกกำลังไฟ',o=>`${near(PW,o.w)} W ${rate80(o.eff)}`],cs:['ทุกขนาด',o=>o.type],cool:['ทุกแบบ',o=>o.wet?'ชุดน้ำ '+(o.rad?o.rad+' มม.':'ไม่ระบุขนาด'):!o.h?'ฮีตซิงก์ ไม่ระบุความสูง':o.h<=75?'ฮีตซิงก์เตี้ย ไม่เกิน 75 มม.':o.h<150?'ฮีตซิงก์กลาง 76–149 มม.':'ฮีตซิงก์สูง 150 มม. ขึ้นไป']};
const byPrice=p=>p.n||p.u||1/0;
const prHtml=p=>p.n?`${priceTx(p.n,p.ns)}${p.u?`<small>มือสอง ${priceTx(p.u,p.us)}</small>`:''}`:p.u?`${priceTx(p.u,p.us)}<small>มือสอง</small>`:'<small>ไม่มีราคา</small>';
function why(c,r,i){const t=packB(B);if(c==='st'){if(i!=null)t.st[i]=r;else t.st.push(r)}else t[c]=r;const b=opened(t),w=peak(b);
  return PL.check({...b,watt:w}).filter(x=>x[0]==='bad'&&(x[1].includes(c)||(x[1][0]==='psu'&&x[1].length===1&&(c==='cpu'||c==='gpu')))).map(x=>x[2])}
const PH={cpu:'เช่น 9800X3D หรือ i5-4590',mb:'เช่น B850 MSI หรือ H81',ram:'เช่น Kingston 6000 หรือ DDR3',gpu:'เช่น RTX 5070 หรือ GTX 1060',st:'เช่น Samsung 990 2TB',psu:'เช่น Corsair 850',cs:'เช่น Lian Li',cool:'เช่น Thermalright'};
function openPk(c,title,all,f,facet){
  K.f=f;const m=[...new Set(all.map(f))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
  $('pkt').textContent=title;$('pkq').value='';$('pkq').placeholder=PH[c];$('pkf').innerHTML=`<option value="">${K.ft}</option>`+m.map(x=>`<option${x===facet?' selected':''}>${esc(x)}</option>`).join('');
  $('pkcl').hidden=!!K.model;klim=60;$('pk').showModal();list();$('pkl').scrollTop=0}
function pick(k,facet){let[c,i]=k.split('.');if(!P){toast('ยังโหลดรายการชิ้นส่วนไม่เสร็จ ลองใหม่อีกครั้ง');return}
  if(c==='st'&&(i==='m'||i==='s')){const j=B.st.findIndex(r=>/^M/.test(r[5])===(i==='m'));i=j<0?null:j}
  K={c,i:i==null?null:+i,ft:FACET[c][0]};K.all=P.d[c].map(r=>{const o=PL.open(c,r);o.r=r;o.p=PR.ref(D,c,o);o.no=why(c,r,K.i);o.s=(o.n+' '+(o.chip||'')+' '+(o.mem||'')).toLowerCase();o.k=PL.key(o.s);o.Y=yr(o);return o});
  openPk(c,'เลือก'+(c==='cpu'?' ':'')+CAT[c],K.all,FACET[c][1],facet)}
function pickModel(c){
  const base=MODEL[c].length?MODEL[c]:(c==='cpu'?cpus:gpus).map(x=>({n:x[0],c,o:{sock:x[x.length-1]},w:c==='cpu'?[x[1],x[2]]:x[1],y:0,p:{n:0,u:0}}));
  K={c,model:1,ft:c==='cpu'?'ทุกซ็อกเก็ต':'ทุกค่าย'};K.all=base.map(m=>({...m,s:m.n.toLowerCase(),k:PL.key(m.n),no:[],Y:m.y}));
  openPk(c,'เครื่องคุณใช้'+(c==='cpu'?' CPU ':'การ์ดจอ')+'อะไร',K.all,c==='cpu'?m=>m.o.sock:m=>gpuBrand(m.n))}
const SORT={new:(a,b)=>b.Y-a.Y||byPrice(b.p)%1e9-byPrice(a.p)%1e9,cheap:(a,b)=>byPrice(a.p)-byPrice(b.p),dear:(a,b)=>(b.p.n||b.p.u)-(a.p.n||a.p.u)};
function list(){const c=K.c,q=$('pkq').value.toLowerCase().trim().split(/\s+/).filter(Boolean),fv=$('pkf').value,only=!K.model&&$('pkc').checked;
  let hid=0;const L=K.all.filter(o=>{if(fv&&K.f(o)!==fv||!q.every(t=>o.s.includes(t)||o.k.includes(PL.key(t)||t)))return false;if(only&&o.no.length){hid++;return false}return true}).sort(SORT[$('pks').value]);K.L=L;
  const top=q.length||fv?'':K.model?(c==='gpu'?'<button type="button" class="o" data-mod="none"><strong>ไม่มีการ์ดจอแยก</strong></button>':'')+'<button type="button" class="o" data-mod="custom"><strong>ไม่มีในรายการ ใส่วัตต์เอง</strong></button>':SPECIAL[c]?`<button type="button" class="o" data-sp="${SPECIAL[c][0]}"><strong>${SPECIAL[c][1]}</strong></button>`:'';
  $('pkl').innerHTML=`<p class="hint" role="status" style="padding:10px 0">${n0(L.length)} รุ่น${hid?` ซ่อนไว้ ${n0(hid)} รุ่นที่ใส่กับชิ้นที่เลือกแล้วไม่ได้`:''} ราคาเป็นบาท</p>`+top+L.slice(0,klim).map((o,i)=>K.model?
    `<button type="button" class="o" data-mod="${i}"><strong>${esc(o.n)}</strong><small>${c==='cpu'?`${o.o.cores?o.o.cores+' คอร์ '+o.o.thr+' เธรด, ':''}งานหนักราว ${n0(o.w[1])} W`:`สูงสุด ${n0(o.w)} W`}${o.y?', ปี '+o.y:''}</small><span class="pr">${o.p.n||o.p.u?prHtml(o.p):''}</span></button>`:
    `<button type="button" class="o" data-id="${o.id}"><strong>${esc(o.n)}${P.added[o.id]?'<span class="tag">มาใหม่</span>':''}</strong><small>${esc(LINE[c](o))}${o.y?', ปี '+o.y:''}</small>${o.no.length?`<small class="no">${esc(o.no[0])}</small>`:''}<span class="pr">${prHtml(o.p)}</span></button>`).join('')+(L.length>klim?'<p style="padding:14px 0"><button type="button" class="btn alt" id="pkm">แสดงเพิ่ม</button></p>':'')+(L.length?'':`<p>ไม่เจอรุ่นที่ค้น ลองใช้คำสั้นลง${K.model?'':' หรือเอาเครื่องหมาย "เฉพาะที่ใส่กับชิ้นที่เลือกแล้วได้" ออก'}</p>`)}

// ---------- หน้าราคาอุปกรณ์ ----------
let pc='gpu',clim=40,GC={};
// CPU กับการ์ดจอแสดงเป็นรุ่น หมวดอื่นรวมเป็นกลุ่มแล้วบอกช่วงราคา
function groups(c){if(MODEL[c])return MODEL[c].map(m=>({...m,s:(m.n+' '+(c==='cpu'?m.o.n+' '+m.o.sock:gpuBrand(m.n)+' geforce')).toLowerCase()}));
  if(GC[c])return GC[c];const g={};for(const r of P.d[c]){const o=PL.open(c,r),k=FACET[c][1](o);(g[k]??=[]).push([o,PR.ref(D,c,o)])}
  const mid=(a,f)=>{const v=a.map(x=>f(x[1])).filter(Boolean).sort((x,y)=>x-y);return v.length?[v[Math.floor(v.length*.1)],v[v.length>>1],v[Math.floor((v.length-1)*.9)]]:[0,0,0]};
  return GC[c]=Object.entries(g).map(([k,a])=>{const n=mid(a,p=>p.n),u=mid(a,p=>p.u),o=a[0][0],s=v=>(a.find(x=>x[1].n===v&&x[1].ns)||[0,{ns:''}])[1].ns,base=c==='mb'&&D?.mb[o.chip],ns=base?base[1]:s(n[1]);
    return{n:k,c,o,cnt:a.length,y:c==='mb'?Math.max(...a.map(x=>x[0].y)):o.y||0,p:base?{n:base[0],ns,u:base[2],us:''}:{n:n[1],ns,u:u[1],us:''},rn:n,ru:u,s:(k+' '+(o.sock||'')).toLowerCase()}})}
function drawCat(){
  if(!P||!D)return;$('pcat').innerHTML=['gpu','cpu','mb','ram','st','psu','cool','cs'].map(c=>`<button type="button" data-pc="${c}" aria-pressed="${c===pc}">${CAT[c]}</button>`).join('');
  const el=!!MODEL[pc],q=$('cq').value.toLowerCase().trim().split(/\s+/).filter(Boolean),cc=$('cc').value,R=calc(S),so=$('cs').value;$('cs').querySelector('[value=tco]').disabled=!el;
  const L=groups(pc).filter(g=>(!cc||(cc==='n'?g.p.n:!g.p.n&&g.p.u))&&q.every(t=>g.s.includes(t)||PL.key(g.s).includes(PL.key(t)||t))).map(g=>({...g,e:el?partBaht(g,R.r)*36:0}));
  const size=g=>+((g.n.match(/([\d.]+) TB/)||[])[1]*1000||(g.n.match(/(\d+) (GB|W|มม)/)||[])[1]||0);
  const kind=g=>g.n.replace(/ [\d.]+ [TG]B$/,'');
  L.sort(so==='cheap'?(a,b)=>byPrice(a.p)-byPrice(b.p):so==='dear'?(a,b)=>(b.p.n||b.p.u)-(a.p.n||a.p.u):so==='tco'&&el?(a,b)=>byPrice(a.p)+a.e-byPrice(b.p)-b.e:el||pc==='mb'?(a,b)=>b.y-a.y||(b.p.n||b.p.u)-(a.p.n||a.p.u):(a,b)=>pc==='ram'&&kind(b).localeCompare(kind(a))||pc==='st'&&kind(b).localeCompare(kind(a))||size(a)-size(b)||byPrice(a.p)-byPrice(b.p));
  const vis=L.slice(0,clim),M=Math.max(1,...vis.map(g=>(g.p.n||g.p.u)+g.e));
  $('key').innerHTML=`<span>${n0(L.length)} ${el?'รุ่น':'กลุ่ม'} ราคาเป็นบาท</span><span><i class="w"></i>ราคา</span>${el?`<span><i class="e"></i>ค่าไฟ 3 ปี เล่นเกมวันละ ${S.hg} ชม.</span>`:''}<span>~ คือราคาประมาณ</span>`;
  $('cat').innerHTML=vis.map((g,i)=>{const p=g.p,v=p.n||p.u,o=g.o,sub=pc==='cpu'?`${o.cores} คอร์ ${o.thr} เธรด, ${o.sock}, ${n0(g.w[1])} W`:pc==='gpu'?`${o.gb} GB, ${n0(g.w)} W`:pc==='mb'?`${o.mem}, ${n0(g.cnt)} รุ่น`:`${n0(g.cnt)} รุ่น`;
    return`<details data-g="${esc(g.n)}"><summary><strong>${esc(g.n)}</strong><small>${esc(sub)}${el&&g.y?', ปี '+g.y:''}</small><span class="pr">${prHtml(p)}</span><div class="mix"><i style="width:${v/M*100}%"></i>${g.e?`<u style="width:${g.e/M*100}%"></u>`:''}</div></summary><div class="more"><p>${p.n?`มือหนึ่ง ${priceTx(p.n,p.ns)} บาท แหล่ง: ${srcTx(p.ns)}${g.rn&&g.rn[0]<g.rn[2]?` ช่วงราคาในกลุ่ม ${n0(g.rn[0])}–${n0(g.rn[2])}`:''}<br>`:''}${p.u?`มือสอง ${priceTx(p.u,p.us)} บาท แหล่ง: ${srcTx(p.us)}`:''}${g.e?`<br>ค่าไฟราวเดือนละ ${n0(g.e/36)} บาท รวมราคากับไฟ 3 ปี ${n0(v+g.e)} บาท`:''}</p><div class="acts">${el?`<button type="button" class="btn sm" data-setm="${esc(g.n)}">คิดค่าไฟรุ่นนี้</button>`:''}<button type="button" class="btn alt sm" data-gpick="${esc(g.n)}">${pc==='cpu'?'ใส่ในสเปค':'เลือกรุ่นใส่ในสเปค'}</button><a class="btn alt sm" style="text-decoration:none;display:flex;align-items:center" href="${esc(seek(g.n))}" target="_blank" rel="noopener">หาราคาล่าสุด</a></div></div></details>`}).join('')+(L.length>clim?'<p style="padding:16px 0"><button type="button" class="btn alt" id="cm">แสดงเพิ่ม</button></p>':'')||'<p style="padding:20px 0">ไม่เจอรุ่นที่ค้น ลองใช้คำสั้นลง หรือเปลี่ยนหมวด</p>';
  drawNews()}
function priceInfo(){const n=MODEL.cpu.length+MODEL.gpu.length;$('pinfo').textContent=`CPU ${n0(MODEL.cpu.length)} รุ่น การ์ดจอ ${n0(MODEL.gpu.length)} ชิป ตั้งแต่ LGA 775 ถึงรุ่นล่าสุด รวบรวมราคาเมื่อ ${day(D.at)}`;
  $('psrc').innerHTML=`ราคาอุปกรณ์รวบรวมเมื่อ ${day(D.at)} จาก `+Object.values(D.src).map(([t,w,u])=>`<a href="${esc(u)}">${esc(t)}</a> (${esc(w)})`).join(', ')+' ราคาที่มี ~ คือประมาณจากรุ่นใกล้เคียงหรือราคาช่วงก่อน ราคาการ์ดจอคิดตามชิป ยี่ห้อและรุ่นย่อยต่างกันได้'}

function setView(v){view=v;for(const k of['cost','build','price','saved'])$('v-'+k).hidden=v!==k;for(const b of document.querySelectorAll('#tabs button'))b.setAttribute('aria-pressed',b.dataset.view===v);
  if(v==='price'&&P){store('pcwatt.seen',Object.keys(P.added));$('newn').hidden=true}if(v==='saved')$(lastV==='build'?'sk-build':'sk-cost').checked=true;else lastV=v}
let lastV='cost';

// ---------- อัปเดตรายการชิ้นส่วน ----------
const OD='buildcores/buildcores-open-db',day=d=>new Date(d).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'});
let nlim=6,busy=false,loadedAt=0;
const get=async(u,o)=>{const r=await fetch(u,o);if(!r.ok)throw Object.assign(new Error('HTTP '+r.status),{status:r.status});return r.json()};
function drawNews(){const L=P.d[pc].filter(r=>P.added[r[0]]).map(r=>[r,P.added[r[0]]]).sort((a,b)=>b[1]<a[1]?-1:b[1]>a[1]?1:0),inB=new Set(parts().map(x=>x[1][0]));
  $('news').innerHTML=L.slice(0,nlim).map(([r,d])=>{const p=PR.ref(D,pc,PL.open(pc,r));return`<div><div><strong>${esc(r[1])}</strong><small>${p.n||p.u?priceTx(p.n||p.u,p.n?p.ns:p.us)+' บาท, ':''}เข้าฐานข้อมูล ${day(d)}</small></div><button type="button" class="mini" data-add="${pc}.${r[0]}" ${inB.has(r[0])?'disabled':''}>${inB.has(r[0])?'ใส่แล้ว':'ใส่ในสเปค'}</button></div>`}).join('')+(L.length>nlim?'<p style="padding:14px 0"><button type="button" class="btn alt" id="nm">แสดงเพิ่ม</button></p>':'')||`<p style="padding:14px 0">${CAT[pc]}ไม่มีของใหม่ใน 90 วันที่ผ่านมา</p>`}
function stat(t){const n=CK.reduce((a,c)=>a+P.d[c].length,0);$('ustat').textContent=(t?t+' ':'')+`มี ${n0(n)} รายการ ข้อมูลถึงวันที่ ${day(P.at)} แอปเช็คให้เองทุกวันที่เปิดใช้`}
function useParts(){ // เรียกทุกครั้งที่รายการเปลี่ยน
  GC={};buildModels();
  const lim=new Date(Date.now()-90*864e5).toISOString().slice(0,10);for(const k in P.added)if(P.added[k]<lim)delete P.added[k];
  for(const c of CK){if(c==='st')B.st=B.st.map(r=>find(c,r[0])||r);else if(Array.isArray(B[c]))B[c]=find(c,B[c][0])||B[c]}
  const seen=store('pcwatt.seen');if(!Array.isArray(seen)||view==='price')store('pcwatt.seen',Object.keys(P.added));else{const k=Object.keys(P.added).filter(i=>!seen.includes(i)).length;$('newn').textContent=k;$('newn').hidden=!k}
  if(D)priceInfo();modelBtns();show()}
function merge(D){for(const c of CK)for(const r of D.d[c]||[])if(rowOk(c,r)&&!find(c,r[0]))P.d[c].push(r);Object.assign(P.added,D.added)}
async function loadParts(manual){
  const opt={cache:'no-cache'},old=get('classic.json',opt).catch(()=>null),pri=get('prices.json',opt).catch(()=>null);
  try{const n=await get('parts.json',opt);if(!CK.every(c=>Array.isArray(n.d?.[c])))throw new Error('bad');P=n;P.base=n.at;loadedAt=Date.now()}
  catch{if(!P)$('ustat').textContent=$('pinfo').textContent=location.protocol==='file:'?'เปิดจากไฟล์ตรง ๆ โหลดรายการไม่ได้ ต้องอัปขึ้นเว็บก่อน':'โหลดรายการชิ้นส่วนไม่ได้ เช็คเน็ตแล้วเปิดใหม่';return false}
  const C=await old;if(C?.d)merge({d:C.d,added:{}});D=await pri||D;
  const X=store('pcwatt.delta');if(X&&X.d&&X.at>P.at){merge(X);P.trees={...P.trees,...X.trees};P.at=X.at}else if(X)try{localStorage.removeItem('pcwatt.delta')}catch{}
  useParts();stat();
  const last=store('pcwatt.checked')||0;if(!manual&&!window.claude&&navigator.onLine&&Date.now()-Date.parse(P.at)>48*36e5&&Date.now()-last>20*36e5)direct(true);
  return true}
// เว็บไม่ได้อัปเดต parts.json เกิน 2 วัน: ดึงเฉพาะรหัสที่ยังไม่รู้จักจาก OpenDB ตรง ๆ
async function direct(quiet){
  if(busy)return;busy=true;$('chk').disabled=true;let got=0,left=0;
  try{
    if(!quiet)$('ustat').textContent='กำลังเช็คของใหม่';
    const api='https://api.github.com/repos/'+OD+'/git/trees/',root=await get(api+'main'),odb=await get(api+root.tree.find(x=>x.path==='open-db').sha);
    const D=store('pcwatt.delta')||{d:{},added:{},trees:{},seen:{}},todo=[];let known=null;
    for(const c of CK){const t=odb.tree.find(x=>x.path===PL.DIR[c]);if(!t||t.sha===P.trees[c])continue;
      known??=await get('known.json',{cache:'no-cache'});
      const s=known[c]||'',set=new Set(D.seen[c]||[]);for(let i=0;i<s.length;i+=6)set.add(s.slice(i,i+6));
      const f=(await get(api+t.sha)).tree.map(x=>x.path).filter(p=>/^[0-9a-f-]{36}\.json$/.test(p)&&!set.has(p.slice(0,6)));
      todo.push([c,t.sha,f])}
    let room=240;const today=new Date().toISOString().slice(0,10);
    for(const[c,sha,all]of todo){const f=all.slice(0,room);room-=f.length;let fail=0;
      for(let i=0;i<f.length;i+=8){const part=f.slice(i,i+8);
        const res=await Promise.allSettled(part.map(p=>get(`https://raw.githubusercontent.com/${OD}/${root.sha}/open-db/${PL.DIR[c]}/${p}`)));
        res.forEach((x,j)=>{if(x.status!=='fulfilled'){fail++;return}(D.seen[c]??=[]).push(part[j].slice(0,6));const r=PL.slim(c,x.value);
          if(r&&rowOk(c,r)&&!P.d[c].some(y=>PL.key(y[1])===PL.key(r[1]))&&!(D.d[c]||[]).some(y=>PL.key(y[1])===PL.key(r[1]))){(D.d[c]??=[]).push(r);D.added[r[0]]=today;got++}});
        if(!quiet)$('ustat').textContent=`กำลังโหลดของใหม่ ${CAT[c]} ${Math.min(i+8,f.length)}/${f.length}`}
      left+=all.length-f.length+fail;if(f.length===all.length&&!fail)D.trees[c]=sha}
    D.at=new Date().toISOString();store('pcwatt.delta',D);store('pcwatt.checked',Date.now());merge(D);P.trees={...P.trees,...D.trees};P.at=D.at;useParts();
    stat(got?`เพิ่มของใหม่ ${got} รายการแล้ว`+(left?` เหลืออีก ${left} จะโหลดต่อรอบหน้า`:''):left?`ยังโหลดไม่ครบ เหลือ ${left} รายการ`:'ยังไม่มีของใหม่')}
  catch(e){if(!quiet&&P)stat(e.status===403||e.status===429?'GitHub จำกัดจำนวนครั้ง ลองใหม่ในหนึ่งชั่วโมง':'เช็คไม่สำเร็จ ลองใหม่ตอนเน็ตพร้อม')}
  finally{busy=false;$('chk').disabled=false}}
const again=()=>{if(document.visibilityState==='visible'&&navigator.onLine&&Date.now()-loadedAt>6*36e5&&!$('pk').open)loadParts()};
document.addEventListener('visibilitychange',again);addEventListener('online',again);


// ---------- ปุ่มและช่องต่าง ๆ ----------
$('pre').innerHTML=PRE.map((x,i)=>`<button type="button" data-pre="${i}">${x[0]}</button>`).join('');
const relist=()=>{klim=60;list();$('pkl').scrollTop=0};$('pkq').addEventListener('input',relist);for(const k of['pkf','pkc','pks'])$(k).addEventListener('change',relist);
const recat=()=>{clim=40;drawCat()};$('cq').addEventListener('input',recat);$('cc').addEventListener('change',recat);$('cs').addEventListener('change',recat);
for(const k of['sk-cost','sk-build'])$(k).addEventListener('change',drawSaved);
$('slots').addEventListener('input',e=>{const id=e.target.dataset.price;if(!id)return;const v=num(e.target.value,0,999999);if(v)prices[id]=v;else delete prices[id];show()});
$('slots').addEventListener('focusout',e=>{if(e.target.dataset.price)setTimeout(drawBuild,150)});
const tapBoard=e=>{const c=e.target.closest?.('g[data-p]')?.dataset.p;if(c)pick(c)};$('box').addEventListener('click',tapBoard);
$('box').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tapBoard(e)}});
let before=null;const undoB=()=>{B=before;before=null;show();toast('เอากลับมาแล้ว')};
function setModel(c,m){S.kind='pc';if(typeof m==='string')S[c]=m;else{addDyn(c==='cpu'?'c':'g',c==='cpu'?[m.n,m.w[0],m.w[1],/^AMD/.test(m.o.n||'')?'AMD':'Intel']:[m.n,m.w,gpuBrand(m.n)]);S[c]=m.n}fill()}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.view){setView(d.view);show();scrollTo(0,0)}
  if(d.m){mode=d.m;show();document.querySelector(`[data-m=${mode}]`).focus({preventScroll:true})}
  if(d.st){const q=STEP.find(x=>x[0]===d.st);S[d.st]=num(S[d.st]+ +d.d,q[2],q[3]);sync()}
  if(d.model)pickModel(d.model);
  if(d.mod){const c=K.c;setModel(c,/^\d+$/.test(d.mod)?K.L[+d.mod]:d.mod);$('pk').close();if(d.mod==='custom')$(c+'W').focus()}
  if(d.pick)pick(d.pick);
  if(d.rm){before=packB(B);const[c,i]=d.rm.split('.');if(c==='st')B.st.splice(+i,1);else B[c]=null;if(c==='ram')B.ramq=1;show();toast('เอา'+CAT[c]+'ออกแล้ว','เอากลับ',undoB)}
  if(d.q){B.ramq=num(B.ramq+ +d.q,1,4);show();$('slots').querySelector(`[data-q="${d.q}"]`)?.focus({preventScroll:true})}
  if(d.cond){const[id,u]=d.cond.split('.');delete prices[id];ownId='';if(+u)used[id]=1;else delete used[id];show();$('slots').querySelector(`[data-cond="${d.cond}"]`)?.focus({preventScroll:true})}
  if(d.own){ownId=d.own;show();$('pr-'+d.own)?.focus({preventScroll:true})}
  if(d.id){put(K.c,find(K.c,d.id),K.i);$('pk').close();if(view!=='build')toast('ใส่ในสเปคแล้ว','ดูสเปค',()=>{setView('build');show();scrollTo(0,0)})}
  if(d.sp){put(K.c,d.sp);$('pk').close()}
  if(b.id==='pkx')$('pk').close();
  if(b.id==='pkm'){klim+=120;const y=$('pkl').scrollTop;list();$('pkl').scrollTop=y}
  if(d.pc){pc=d.pc;clim=40;nlim=6;if($('cs').value==='tco'&&!MODEL[pc])$('cs').value='new';$('cq').value='';drawCat();$('pcat').querySelector('[aria-pressed=true]').scrollIntoView({inline:'center',block:'nearest'})}
  if(b.id==='cm'){clim+=60;drawCat()}
  if(b.id==='nm'){nlim+=16;drawNews()}
  if(d.setm){const c=pc;setModel(c,MODEL[c].find(m=>m.n===d.setm));setView('cost');show();scrollTo(0,0);toast('ใส่ '+d.setm+' ในหน้าค่าไฟแล้ว')}
  if(d.gpick){if(pc==='cpu'){before=packB(B);put('cpu',MODEL.cpu.find(m=>m.n===d.gpick).r);toast('ใส่ '+d.gpick+' ในสเปคแล้ว','ดูสเปค',()=>{setView('build');show();scrollTo(0,0)})}else pick(pc,d.gpick)}
  if(d.add){const[c,id]=d.add.split('.');put(c,find(c,id));toast('ใส่ในสเปคแล้ว','ดูสเปค',()=>{setView('build');show();scrollTo(0,0)})}
  if(d.pre){if(!P)return toast('ยังโหลดรายการชิ้นส่วนไม่เสร็จ');const had=count(),o=EMPTY(),x=PRE[d.pre];before=packB(B);x[1].forEach((id,i)=>{const c=CK[i],r=/^(none|stock)$/.test(id)?id:find(c,id);if(!r)return;if(c==='st')o.st.push(r);else o[c]=r;if(Array.isArray(r)){if(x[2])used[r[0]]=1;else delete used[r[0]]}});B=o;show();had?toast('ใส่ชุด "'+x[0]+'" แล้ว','เอากลับ',undoB):toast('ใส่ชุด "'+x[0]+'" แล้ว')}
  if(b.id==='clear-build'&&count()){before=packB(B);B=EMPTY();show();toast('ล้างสเปคแล้ว','เอากลับ',undoB)}
  if(b.id==='use-build'){if(!B.cpu||!B.gpu)return toast('เลือก CPU และการ์ดจอก่อน ถ้าไม่ใส่การ์ดจอให้เลือก "ใช้จอในตัว CPU"');S=buildState();setView('cost');fill();scrollTo(0,0);toast('ใส่สเปคที่จัดไว้ในหน้าค่าไฟแล้ว')}
  if(b.id==='copy-build'){const t=CK.flatMap(c=>(c==='st'?B.st:[B[c]]).filter(Boolean).map(r=>{if(typeof r==='string')return`${CAT[c]}: ${SPECIAL[c][1]}`;const p=cost(c,r),q=c==='ram'?B.ramq:1;return`${CAT[c]}: ${r[1]}${q>1?' × '+q:''}${p.v?` ${p.est?'~':''}${n0(p.v*q)} บาท${p.sec&&!p.own?' (มือสอง)':''}`:''}`}));
    if(!t.length)return toast('ยังไม่มีชิ้นส่วนให้คัดลอก');t.push(`รวม ${n0(total())} บาท`,`กินไฟสูงสุดราว ${$('bw').textContent}`);navigator.clipboard?.writeText(t.join('\n')).then(()=>toast('คัดลอกแล้ว'),()=>toast('เครื่องนี้ไม่อนุญาตให้คัดลอก'))}
  if(b.id==='chk'){const ok=await loadParts(true);if(ok&&!busy)direct(false)}
  if(d.load){const v=saved[d.load];S=clean(v.s);if(v.b){B=cleanB(v.b);Object.assign(prices,v.b.own||{});for(const[,r]of parts())if(v.b.used?.[r[0]])used[r[0]]=1;else delete used[r[0]]}setView(v.b?'build':'cost');fill();scrollTo(0,0);toast('เปิด "'+v.n+'" แล้ว')}
  if(d.del){undo=[+d.del,saved.splice(d.del,1)[0]];show();toast('ลบแล้ว','เลิกลบ',()=>{saved.splice(undo[0],0,undo[1]);undo=null;show()})}
  if(b.id==='reset'){S={...DEF};mode='month';setView('cost');fill();scrollTo(0,0)}
  if(b.id==='copy'){const R=calc(S);navigator.clipboard?.writeText(`ค่าไฟคอม ${n0(R.b)} บาท/เดือน (${n1(R.u)} หน่วย)\n${spec(S)}\nเล่นเกม ${S.hg} ชม. ทั่วไป ${S.hl} ชม. งานหนัก ${S.hh} ชม./วัน เดือนละ ${S.days} วัน`).then(()=>toast('คัดลอกแล้ว'),()=>toast('เครื่องนี้ไม่อนุญาตให้คัดลอก'))}});
$('saveform').addEventListener('submit',e=>{e.preventDefault();const bd=$('sk-build').checked;if(bd&&!count())return toast('ยังไม่ได้จัดสเปค ไปเลือกชิ้นส่วนก่อน');
  const s=bd?buildState():{...S},n=$('name').value.trim()||spec(s),own={},us={};if(bd)for(const[,r]of parts()){if(prices[r[0]])own[r[0]]=prices[r[0]];if(used[r[0]])us[r[0]]=1}
  saved.push({n:n.slice(0,60),s,...(bd?{b:{...packB(B),price:total(),own,used:us}}:{})});$('name').value='';show();toast('บันทึก "'+n+'" แล้ว')});
$('form').addEventListener('input',e=>{const t=e.target,k=t.type==='radio'?t.name:t.id;if(!(k in DEF))return;
  let v=typeof DEF[k]==='number'?(t.value===''?'':+t.value):t.value;
  if(['hg','hl','hh'].includes(k)){const rest=['hg','hl','hh'].filter(x=>x!==k).reduce((a,x)=>a+S[x],0);if(v>24-rest){v=24-rest;t.value=v}}
  S[k]=v;sync()});

const ix=a=>a.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('');
restoreDyn();$('psu').innerHTML=ix(PSU);$('mon').innerHTML=ix(MON);$('nb').innerHTML=ix(NB);
$('steps').innerHTML=STEP.map(([k,t])=>`<div class="st"><span>${t}</span><div><button type="button" data-st="${k}" data-d="-1" aria-label="ลด${t}">−</button><output id="${k}-o"></output><button type="button" data-st="${k}" data-d="1" aria-label="เพิ่ม${t}">+</button></div></div>`).join('');
const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{},VIEWS=['cost','build','price','saved'];
const start=d=>{let o=d&&d.S?d:null;if(!o)o=store('pcwatt.v1');
  if(o){S=clean(o.S);saved=Array.isArray(o.saved)?o.saved.filter(x=>x&&x.s).map(x=>({n:String(x.n),s:clean(x.s),...(x.b?{b:{...packB(cleanB(x.b)),price:+x.b.price||0,own:obj(x.b.own),used:obj(x.b.used)}}:{})})):[];B=cleanB(o.B);prices=obj(o.prices);used=obj(o.used);if(VIEWS.includes(o.view))view=o.view;if(o.mode==='month'||MODE.some(m=>m[0]===o.mode))mode=o.mode}
  if(o?.name)$('name').value=o.name;const h=location.hash.slice(1);if(VIEWS.includes(h))view=h;setView(view);fill()};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({S,saved,mode,name:$('name').value,B:packB(B),prices,used,view}));
start();loadParts();
if(hot?.ready)hot.ready(d=>{if(d&&d.S)start(d)});else if(hot?.data?.S)start(hot.data);
}
