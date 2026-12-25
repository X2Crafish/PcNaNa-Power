// คำนวณราคากลางของอุปกรณ์จาก prices.json
// ref(หมวด, ชิ้นส่วนที่เปิดด้วย PartsLib.open) คืน {n:มือหนึ่ง, ns:แหล่ง, u:มือสอง, us:แหล่ง} หน่วยบาท 0 = ไม่มีราคา แหล่งว่าง = ประมาณ
(function(root){
// ชื่อ CPU แบบย่อ ใช้เป็นคีย์ใน prices.json
const pk=n=>n.replace(/^(AMD|Intel) /,'').replace(/ \d\.\d+ ?GHz.*$/,'').replace(/ 10th Anniv.*$/,'').toLowerCase().replace(/[^a-z0-9+]/g,'');
// ชื่อชิปการ์ดจอแบบเดียวกันทั้งแอป แยกความจุเฉพาะชิปที่ขายหลายความจุ
const MULTI=/^(RTX (2060|3050|3060|3080|4060 Ti|5060 Ti)|RX (9060 XT|580|570|480|5500 XT|6500 XT)|GTX (1060|960)|Arc A770)$/;
const canon=o=>{const b=o.chip.replace(/ \d+ ?GB$/,'').replace(/ (LHR|GDDR6X)$/,'');return MULTI.test(b)?b+' '+o.gb+'GB':b};
const nice=v=>!v?0:v<1000?Math.round(v/10)*10:v<20000?Math.round(v/100)*100:Math.round(v/500)*500;
// เทียบสัดส่วนจากจุดราคาที่ใกล้ที่สุดสองจุด ตรงจุดพอดีใช้ราคาและแหล่งเดิม
function ip(t,x,k){k=k||1;const near=t.find(r=>Math.abs(r[0]-x)<=r[0]*.07);
  if(near){const[,n,s,u]=near;return k===1?{n,ns:s,u,us:''}:{n:nice(n*k),ns:'',u:nice(u*k),us:''}}
  let i=t.findIndex(r=>r[0]>x);if(i<0)i=t.length-1;if(i<1)i=1;const a=t[i-1],b=t[i]||a,f=b[0]===a[0]?0:(x-a[0])/(b[0]-a[0]);
  const m=j=>a[j]&&b[j]?nice(Math.max(a[j]*Math.min(1,x/a[0]),a[j]+(b[j]-a[j])*f)*k):0;return{n:m(1),ns:'',u:m(3),us:''}}
const row=(r,k)=>!r?null:!k||k===1?{n:r[0],ns:r[1],u:r[2],us:r[3]}:{n:nice(r[0]*k),ns:'',u:nice(r[2]*k),us:''};
const TOPGPU=/astral|strix|matrix|aorus (master|xtreme)|suprim|hall of fame|waterforce|liquid|neptune|taichi|red devil|nitro|kingpin|vulcan/i;
const TOPMB=/godlike|extreme(?!4)|apex|maximus|crosshair|xtreme|\bace\b|taichi|aqua|creator/i,MIDMB=/strix|carbon|tomahawk|steel legend|\btuf\b|\bedge\b|aorus (elite|pro|master)|unify|nova|riptide|proart/i;
const CSX=/lian li|fractal|nzxt|corsair|phanteks|hyte|be quiet|asus|silverstone|cooler master (haf|cosmos)|thermaltake (tower|view|core)/i,CLX=/noctua|be quiet|nzxt|corsair|rog|ryujin|lian li|phanteks|hyte|aorus|mag coreliquid|mpg/i;
const T={
 cpu:(D,o)=>row(D.cpu[pk(o.n)]),
 gpu:(D,o)=>row(D.gpu[canon(o)],TOPGPU.test(o.n)?1.15:1),
 mb:(D,o)=>{const k=(TOPMB.test(o.n)?2.1:MIDMB.test(o.n)?1.3:1)*(o.ff==='Mini-ITX'?1.25:1),r=row(D.mb[o.chip],k);return r&&{...r,ns:'',us:''}},
 ram:(D,o)=>{const t=D.ram[o.mem];return t?ip(t,o.sticks*o.gb,o.mem==='DDR5'&&o.mhz>=7200?1.2:o.mem==='DDR4'&&o.mhz>=4000?1.15:1):null},
 st:(D,o)=>ip(D.st[o.type==='HDD'?'hdd':/^PCIe/.test(o.bus)?'nvme':'sata'],o.gb,/PCIe 5/.test(o.bus)?1.4:1),
 psu:(D,o)=>ip(D.psu[/Titanium/.test(o.eff)?'titanium':/Platinum/.test(o.eff)?'platinum':/Gold/.test(o.eff)?'gold':/Bronze|Silver/.test(o.eff)?'bronze':'none'],o.w,/SFX|Flex/.test(o.ff)?1.25:1),
 cs:(D,o)=>{const b=/Full/.test(o.type)?5500:/Mini ITX|HTPC/.test(o.type)?2900:/Micro/.test(o.type)?1500:/Bench|Open/.test(o.type)?2500:2300,n=nice(b*(CSX.test(o.n)?1.6:1));return{n,ns:'',u:nice(n*.5),us:''}},
 cool:(D,o)=>{const b=o.wet?({120:1700,140:1900,240:2500,280:3200,360:3700,420:4900}[o.rad]||2500):!o.h||o.h<=75?590:o.h<130?690:o.h<150?890:o.h<158?1300:1700,old=/115x|AM3/.test(o.n+o.sock)&&!/AM4/.test(o.sock),n=old?0:nice(b*(CLX.test(o.n)?1.7:1));return{n,ns:'',u:old?150:nice(n*.5),us:''}}};
root.PriceLib={pk,canon,ref:(D,c,o)=>D&&T[c](D,o)||{n:0,ns:'',u:0,us:''}};
})(typeof globalThis!=='undefined'?globalThis:this);
