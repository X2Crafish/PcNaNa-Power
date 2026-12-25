// กติกาคัดและย่อข้อมูลชิ้นส่วนจาก BuildCores OpenDB
// ใช้ร่วมกันทั้งในแอป (อัปเดตตรงจากเครื่องผู้ใช้) และ tools/build-parts.mjs (อัปเดตรายวันบน GitHub)
(function(root){
const DIR={cpu:'CPU',mb:'Motherboard',ram:'RAM',gpu:'GPU',st:'Storage',psu:'PSU',cs:'PCCase',cool:'CPUCooler'};
// ลำดับช่องของแต่ละหมวดใน parts.json (สองช่องแรกคือ id และชื่อ ช่องที่สามคือปี)
const F={
 cpu:['sock','cores','thr','tdp','ppt','mem','igpu','fan'],
 mb:['sock','ff','chip','mem','slots','max','m2','sata'],
 ram:['mem','mhz','sticks','gb','cl'],
 gpu:['chip','gb','tdp','len','c12','c8'],
 st:['gb','type','ff','bus'],
 psu:['w','ff','eff','len','c12','c8'],
 cs:['type','mb','gpu','cool','psu','psul'],
 cool:['sock','wet','h','rad']};
const num=v=>typeof v==='number'&&isFinite(v)&&v>0?Math.round(v):0;
const txt=v=>typeof v==='string'?v.replace(/[™®©\u200b]/g,'').replace(/\s+/g,' ').trim():'';
const arr=v=>Array.isArray(v)?v.map(txt).filter(Boolean):[];
// ซ็อกเก็ตเก่าหรือเซิร์ฟเวอร์ที่ไม่เอา ซ็อกเก็ตใหม่ที่ยังไม่รู้จักจะผ่านเข้ามาเอง
const OLD=/^(\d+ x |LGA ?(771|775|1150|1151|1155|1156|1356|1366|2011|2066|3647|4189|4677|4710)|AM[123]\b|AM[23]\+|FM\d|s?TRX?\d|sW|SP\d|G34|C32|Integrated|BGA)/i;
const OLDGPU=/quadro|firepro|nvs|titan|tesla|\bpro\b|vega|radeon vii|instinct|^T\d|^RTX|^GP100|GeForce (\d|GT |GTS|GTX [4-9]\d\d\b|GTX 10)|Radeon (HD|R\d|RX \d{3}\b)/i;
const ok=(o)=>o&&Object.keys(o).length;
const T={
 cpu(r){const s=r.specifications||{},c=r.cores||{},g=s.integratedGraphics;
  if(!txt(r.socket)||OLD.test(r.socket)||!num(s.tdp))return;
  const n=txt(r.metadata.name);if(/xeon|epyc|threadripper|opteron/i.test(n))return;
  return[txt(r.socket),num(c.total),num(c.threads),num(s.tdp),num(s.ppt),arr((s.memory||{}).types).filter(x=>/^DDR\d/.test(x)).join(','),g&&txt(g.model)&&!/^(none|no|n\/a)$/i.test(txt(g.model))?1:0,s.includesCooler?1:0]},
 mb(r){const m=r.memory||{};if(!txt(r.socket)||OLD.test(r.socket)||!txt(r.form_factor)||!txt(m.ram_type))return;
  return[txt(r.socket),txt(r.form_factor).replace('Thin ',''),txt(r.chipset).replace(/^(AMD|Intel) /,''),txt(m.ram_type),num(m.slots),num(m.max),(r.m2_slots||[]).filter(x=>!x.key||/M/.test(x.key)).length,num((r.storage_devices||{}).sata_6_gb_s)]},
 ram(r){const m=r.modules||{},t=txt(r.ram_type);if(!/^DDR([4-9]|\d\d)$/.test(t)||/SO-?DIMM/i.test(r.form_factor||'')||/^registered/i.test(r.registered||'')||!num(m.quantity)||!num(m.capacity_gb))return;
  return[t,num(r.speed),num(m.quantity),num(m.capacity_gb),num(r.cas_latency)]},
 gpu(r){const c=txt(r.chipset),p=r.power_connectors||{};if(!c||OLDGPU.test(c)||!num(r.tdp))return;
  return[c.replace(/^GeForce |^Radeon /,''),num(r.memory),num(r.tdp),num(r.length),num(p.pcie_12VHPWR)+num(p.pcie_12V_2x6),num(p.pcie_8_pin)]},
 st(r){const f=txt(r.form_factor),b=txt(r.interface),hdd=r.storage_type==='HDD',gb=num(r.capacity);
  if(!/^(SSD|HDD)$/.test(r.storage_type||'')||!/^(M\.2|2\.5|3\.5)/.test(f)||/SAS|PATA|U\.\d|mSATA|1\.5 Gb/.test(b)||gb<240||(hdd&&(gb<1000||!/^3\.5/.test(f))))return;
  return[gb,r.storage_type,f.replace(/"$/,'″'),b.replace(/^M\.2 /,'').replace(/ Gb\/s$/,'')]},
 psu(r){const w=num(r.wattage),c=r.connectors||{};if(w<300)return;
  return[w,txt(r.form_factor)||'ATX',txt(r.efficiency_rating),num(r.length),num(c.pcie_12vhpwr)+num(c.pcie_12v_2x6),num(c.pcie_6_plus_2_pin)+num(c.pcie_8_pin)]},
 cs(r){const m=arr(r.supported_motherboard_form_factors);if(!m.length||/server|rack/i.test(r.form_factor||''))return;
  return[txt(r.form_factor),m.join(','),num(r.max_video_card_length),num(r.max_cpu_cooler_height),arr(r.supported_power_supply_form_factors).join(','),num(r.max_psu_length)]},
 cool(r){const s=arr(r.cpu_sockets).filter(x=>!OLD.test(x));if(!s.length)return;const d=num(r.radiator_size);
  return[s.join(','),r.water_cooled?1:0,num(r.height),d>=120&&d<=480?d:0]}};
const BORN={AM5:2022,'LGA 1851':2024,'LGA 1700':2021};
const id=x=>String(x).replace(/-/g,'').slice(0,8);
function slim(cat,r){ // คืนแถวข้อมูล หรือ null ถ้าเก่าไป ไม่ใช่ของคอมประกอบ หรือข้อมูลไม่พอเช็คความเข้ากันได้
  try{const m=r.metadata||{},n=txt(m.name).replace(/ Solid State Drive$/,'').replace(/ OEM\/Tray$/,'');if(!n||!ok(r))return null;
    const v=T[cat](r);if(!v)return null;let y=num(m.releaseYear);
    if(cat==='cpu'&&y<(BORN[v[0]]||2010)||y>2100)y=0; // ปีก่อนซ็อกเก็ตออกขาย คือข้อมูลต้นทางผิด
    return[id(r.opendb_id),n,y,...v]}catch{return null}}
const key=n=>n.toLowerCase().replace(/[^a-z0-9ก-๙+.]/g,'');
const open=(cat,row)=>{const o={cat,id:row[0],n:row[1],y:row[2]};F[cat].forEach((k,i)=>o[k]=row[i+3]);
  if(cat==='cpu'&&/\d{3,5}K?F\b/.test(o.n))o.igpu=0; // รุ่นลงท้าย F ไม่มีจอในตัว ต้นทางบางแถวใส่ผิด
  return o};
// เช็คความเข้ากันได้ b={cpu,mb,ram,ramq,gpu,st:[],psu,cs,cool,watt} แต่ละชิ้นเป็นผลจาก open()
// gpu เป็น 'none' ได้ (ใช้จอในตัว CPU) และ cool เป็น 'stock' ได้ (พัดลมแถม) คืน [ระดับ, หมวดที่เกี่ยว, ข้อความ]
// ซ็อกเก็ตเก่าที่ใส่ข้ามกันได้: CPU -> บอร์ดที่รับ
const FITS={AM3:['AM3+'],FM2:['FM2+']};
const sockOk=(c,m)=>c===m||(FITS[c]||[]).includes(m);
const I115=/^LGA (1150|1151( v2)?|1155|1156)$/; // รูยึดฮีตซิงก์ระยะเดียวกับ LGA 1200
const isOldSock=s=>OLD.test(s)||/^(sTRX4|TR4)$/.test(s);
const recommend=w=>w?Math.max(450,Math.ceil((w*1.25+80)/50)*50):0;
function check(b){
  const o=[],bad=(c,t)=>o.push(['bad',c,t]),warn=(c,t)=>o.push(['warn',c,t]),info=(c,t)=>o.push(['info',c,t]);
  const {cpu,mb,ram,psu,cs}=b,st=b.st||[],gpu=b.gpu==='none'?null:b.gpu,cool=b.cool==='stock'?null:b.cool,has=(l,x)=>l.split(',').includes(x);
  if(cpu&&mb){
    if(!sockOk(cpu.sock,mb.sock))bad(['cpu','mb'],`CPU ใช้ซ็อกเก็ต ${cpu.sock} แต่เมนบอร์ดเป็น ${mb.sock}`);
    else{const c=mb.chip,m=(cpu.n.match(/(\d{4,5})[A-Z0-9]*/)||[])[1]||'';
      if((cpu.sock==='AM5'&&/^9/.test(m)&&/^[ABX]6/.test(c))||(cpu.sock==='LGA 1700'&&/^14/.test(m)&&/^[BHZ]6/.test(c))||(cpu.sock==='LGA 1700'&&/^13/.test(m)&&/^[BHZ]6/.test(c))||(cpu.sock==='AM4'&&/^5/.test(m)&&/^[ABX][34]/.test(c)))
        warn(['cpu','mb'],`บอร์ด ${c} ออกก่อน CPU รุ่นนี้ ถามร้านก่อนว่าอัปเดต BIOS มาให้แล้วหรือยัง`);
      if((/^(H61|Z68|P67)$/.test(c)&&/i\d-3\d{3}|v2|G2\d{3}/.test(cpu.n))||(/^[HBZ]1[157]0$/.test(c)&&/i\d-7\d{3}|G39|G45/.test(cpu.n))||(c==='X99'&&/ v4|i7-6[89]/.test(cpu.n))||(/^[HBZ]3[1-7]0$/.test(c)&&/i\d-9\d{3}/.test(cpu.n)))
        warn(['cpu','mb'],`บอร์ด ${c} ออกก่อน CPU รุ่นนี้ ต้องเป็น BIOS รุ่นใหม่ ถามคนขายก่อน`)}}
  if(ram){const n=ram.sticks*(b.ramq||1),gb=n*ram.gb;
    if(mb){if(ram.mem!==mb.mem)bad(['ram','mb'],`แรมเป็น ${ram.mem} แต่เมนบอร์ดใช้ ${mb.mem}`);
      if(mb.slots&&n>mb.slots)bad(['ram','mb'],`แรม ${n} แถว แต่เมนบอร์ดมี ${mb.slots} ช่อง`);
      else if(mb.max&&gb>mb.max)bad(['ram','mb'],`แรมรวม ${gb} GB เกินที่เมนบอร์ดรับได้ ${mb.max} GB`)}
    if(cpu&&cpu.mem&&!has(cpu.mem,ram.mem))bad(['ram','cpu'],`CPU รองรับ ${cpu.mem.replace(',',' / ')} แต่แรมเป็น ${ram.mem}`);
    if(n===1)info(['ram'],'แรมแถวเดียวทำงานช้ากว่าแรมคู่ ถ้างบพอเลือกชุด 2 แถว');
    if(n>2&&ram.mem==='DDR5')info(['ram'],'DDR5 สี่แถวมักวิ่งได้ช้ากว่าสองแถว')}
  const m2=st.filter(x=>/^M\.2/.test(x.ff)).length,sata=st.length-m2;
  if(mb&&m2&&!mb.m2&&isOldSock(mb.sock))bad(['st','mb'],'บอร์ดรุ่นนี้ไม่มีช่อง M.2 ใช้ SSD แบบ SATA 2.5 นิ้วแทน');
  else if(mb&&m2>mb.m2)(mb.m2?bad:warn)(['st','mb'],mb.m2?`M.2 ${m2} ตัว แต่เมนบอร์ดมีช่อง M.2 ${mb.m2} ช่อง`:'ฐานข้อมูลไม่มีจำนวนช่อง M.2 ของบอร์ดนี้ เช็คสเปคก่อนซื้อ');
  if(mb&&mb.sata&&sata>mb.sata)bad(['st','mb'],`ไดรฟ์ SATA ${sata} ตัว แต่เมนบอร์ดมี ${mb.sata} พอร์ต`);
  if(cpu&&b.gpu==='none'&&!cpu.igpu)bad(['cpu','gpu'],'CPU รุ่นนี้ไม่มีจอในตัว ต้องมีการ์ดจอแยกถึงจะต่อจอได้');
  if(cs){
    if(mb&&!has(cs.mb,mb.ff)&&!(mb.ff==='XL ATX'&&has(cs.mb,'EATX')))bad(['cs','mb'],`เคสไม่รองรับเมนบอร์ดขนาด ${mb.ff}`);
    if(gpu&&cs.gpu&&gpu.len>cs.gpu)bad(['cs','gpu'],`การ์ดจอยาว ${gpu.len} มม. แต่เคสใส่ได้ ${cs.gpu} มม.`);
    else if(gpu&&cs.gpu&&gpu.len>cs.gpu-15)warn(['cs','gpu'],`การ์ดจอเหลือที่ในเคสแค่ ${cs.gpu-gpu.len} มม. ถ้าติดหม้อน้ำด้านหน้าอาจชน`);
    else if(gpu&&(!cs.gpu||!gpu.len))info(['cs','gpu'],'ไม่มีข้อมูลความยาวการ์ดจอหรือเคส เช็คก่อนซื้อ');
    if(cool&&!cool.wet){if(cs.cool&&cool.h>cs.cool)bad(['cs','cool'],`ฮีตซิงก์สูง ${cool.h} มม. แต่เคสใส่ได้ ${cs.cool} มม.`);
      else if(!cs.cool||!cool.h)info(['cs','cool'],`ไม่มีข้อมูลความสูงของ${cs.cool?'ฮีตซิงก์':'ที่ว่างในเคส'} เช็คว่าฮีตซิงก์${cool.h?' '+cool.h+' มม.':''} ใส่ในเคสได้`)}
    if(cool&&cool.wet)info(['cs','cool'],`เช็คสเปคเคสว่าติดหม้อน้ำ${cool.rad?' '+cool.rad+' มม.':''} ได้`);
    if(psu&&cs.psu&&!has(cs.psu,psu.ff)){if(/^ATX/.test(psu.ff)&&!has(cs.psu,'ATX'))bad(['cs','psu'],`เคสใช้เพาเวอร์ ${cs.psu.replace(',',' / ')} แต่ตัวนี้เป็น ${psu.ff}`);
      else if(!/^ATX/.test(psu.ff))warn(['cs','psu'],`เพาเวอร์ ${psu.ff} ใส่เคสนี้อาจต้องใช้แผ่นแปลง`)}
    if(psu&&cs.psul&&psu.len>cs.psul)bad(['cs','psu'],`เพาเวอร์ยาว ${psu.len} มม. แต่เคสใส่ได้ ${cs.psul} มม.`)}
  if(cool&&cpu&&!has(cool.sock,cpu.sock)&&!(I115.test(cpu.sock)&&has(cool.sock,'LGA 1200'))){const near={'AM5':'AM4','LGA 1851':'LGA 1700'}[cpu.sock];
    if(near&&has(cool.sock,near))warn(['cool','cpu'],`ฐานข้อมูลระบุว่าชุดระบายความร้อนรองรับ ${near} แต่ไม่ได้ระบุ ${cpu.sock} เช็คขายึดก่อนซื้อ`);
    else if(isOldSock(cpu.sock))warn(['cool','cpu'],`ฐานข้อมูลไม่ได้ระบุว่าชุดระบายความร้อนนี้ใส่ ${cpu.sock} ได้ไหม เช็คขายึดก่อนซื้อ`);
    else bad(['cool','cpu'],`ชุดระบายความร้อนไม่รองรับซ็อกเก็ต ${cpu.sock}`)}
  if(cpu&&b.cool==='stock'&&!cpu.fan)warn(['cool','cpu'],'ฐานข้อมูลระบุว่า CPU รุ่นนี้ไม่แถมพัดลม ต้องซื้อแยก');
  if(psu&&b.watt){const r=recommend(b.watt);
    if(psu.w<b.watt)bad(['psu'],`เพาเวอร์ ${psu.w} W ไม่พอ เครื่องกินไฟสูงสุดราว ${b.watt} W`);
    else if(psu.w<r)warn(['psu'],`เพาเวอร์ ${psu.w} W เผื่อน้อยไป แนะนำ ${r} W ขึ้นไป`)}
  if(psu&&gpu&&(psu.c12||psu.c8)){
    if(gpu.c12&&!psu.c12)warn(['psu','gpu'],'การ์ดจอใช้หัวไฟ 12V-2x6 แต่เพาเวอร์ไม่มีหัวนี้ ต้องใช้สายแปลงที่แถมกับการ์ด');
    else if(gpu.c8>psu.c8)warn(['psu','gpu'],`การ์ดจอใช้ไฟ 8 พิน ${gpu.c8} หัว แต่เพาเวอร์มี ${psu.c8} หัว`)}
  return o}
root.PartsLib={BORN,isOldSock,check,recommend,DIR,F,slim,key,open,id};
})(typeof globalThis!=='undefined'?globalThis:this);
