(function(){
const PASSWORD="Tis12345",KEY="tis_portal_authenticated",REM="tis_portal_remember",DAYS=30;
const id=x=>document.getElementById(x),gate=id("loginGate"),form=id("loginForm"),input=id("portalPassword"),error=id("loginError");
const store=(f,d)=>{try{return f()}catch(e){return d}};
function lock(on){gate.hidden=!on;document.body.classList.toggle("locked",on);document.querySelectorAll("header,main,footer").forEach(e=>e.inert=on);if(on){form.reset();input.type="password";error.textContent="";input.focus()}}
function clear(){store(()=>{sessionStorage.removeItem(KEY);localStorage.removeItem(REM)})}
const ok=store(()=>sessionStorage.getItem(KEY)==="1"||Number(localStorage.getItem(REM))>Date.now(),false);
lock(!ok);
form.addEventListener("submit",e=>{e.preventDefault();if(input.value!==PASSWORD){error.textContent="รหัสผ่านไม่ถูกต้อง กรุณาลองอีกครั้ง";input.value="";input.focus();return}
clear();store(()=>{sessionStorage.setItem(KEY,"1");if(id("remember").checked)localStorage.setItem(REM,Date.now()+DAYS*864e5)});lock(false);scrollTo(0,0)});
id("togglePassword").onclick=()=>input.type=input.type==="password"?"text":"password";
id("logout").onclick=()=>{clear();lock(true)};
addEventListener("storage",e=>{if(e.key===REM&&e.oldValue&&!e.newValue){store(()=>sessionStorage.removeItem(KEY));lock(true)}});
})();
const groups=[
{th:"ระบบบริหารจัดการอ้อยและโลจิสติกส์",en:"Cane & Logistics Management",items:[
["checklist","ตรวจสอบคุณภาพอ้อย","https://skywalker698.github.io/checklist/"],
["Dashtis","Dashboard วิเคราะห์ข้อมูลอ้อย","https://skywalker698.github.io/Dashtis/"],
["FiberTIS","ติดตามรถบรรทุกอ้อย","https://skywalker698.github.io/FiberTIS/"],
["hubdoc","เอกสารและบิลชาวไร่อ้อย","https://skywalker698.github.io/hubdoc/"],
["Landid","จัดการ ID แปลงไร่","https://skywalker698.github.io/Landid/"],
["PicRai","รายงานอ้อยเข้าหีบประจำวัน","https://skywalker698.github.io/PicRai/"],
["subsin","ระบบหลักทรัพย์ชาวไร่","https://skywalker698.github.io/subsin/"],
["sugar-truck","ค้นหารถบรรทุกอ้อย","https://skywalker698.github.io/sugar-truck/"],
["sugardaily","ติดตามการรับอ้อยประจำวัน","https://skywalker698.github.io/sugardaily/"],
["sugartis","จัดการข้อมูลวันที่และเวลาตัดอ้อย","https://skywalker698.github.io/sugartis/"]]},
{th:"ระบบปฏิบัติการโรงงานและควบคุมคุณภาพ",en:"Factory Operations & Quality",items:[
["Carcheck","ตรวจสอบรถเข้า-ออกโรงงาน","https://skywalker698.github.io/Carcheck/"],
["Cartis","ระบบงานปฏิบัติการ TIS","https://skywalker698.github.io/Cartis/"],
["fir-tis","แจ้งตรวจพบจุดเสียหาย","https://skywalker698.github.io/fir-tis/"],
["recheck","ตรวจสอบและวิเคราะห์ผล QA","https://skywalker698.github.io/recheck/"],
["tistalk","ระบบ Remote Scale","https://skywalker698.github.io/tistalk/"],
["tractor","ระบบแจ้งซ่อม","https://skywalker698.github.io/tractor/"],
["trucktis","รายงานผลวิเคราะห์น้ำตาลทรายดิบ","https://skywalker698.github.io/trucktis/"]]},
{th:"ระบบบุคลากรและบริหารงานองค์กร",en:"HR & Corporate Administration",items:[
["checkin","ระบบลงเวลาปฏิบัติงาน","https://skywalker698.github.io/checkin/"],
["DachTissugar","ติดตามหนี้ตายและหนี้ระงับ","https://skywalker698.github.io/DachTissugar/"],
["E-doc","ระบบเอกสารอิเล็กทรอนิกส์","https://skywalker698.github.io/E-doc/"],
["emailslip","จัดการข้อมูล Email Slip","https://skywalker698.github.io/emailslip/"],
["emailslipTis","ระบบจัดการ Email Slip TIS","https://skywalker698.github.io/emailslipTis/"],
["internalbook","ระบบหนังสือภายใน","https://skywalker698.github.io/internalbook/"],
["signhubtis","ระบบอนุมัติเอกสารออนไลน์","https://skywalker698.github.io/signhubtis/"],
["tishome","ศูนย์รวมระบบเอกสาร TIS","https://skywalker698.github.io/tishome/"],
["tismeet","ระบบจองห้องประชุม","https://skywalker698.github.io/tismeet/"],
["Tispayroll","ระบบสลิปเงินเดือนออนไลน์","https://skywalker698.github.io/Tispayroll/"]]},
{th:"ระบบสนับสนุนและเครื่องมือดิจิทัล",en:"Digital Tools & IT Support",items:[
["Aiexcel","AI ช่วยงานสูตรและคำนวณ Excel","https://skywalker698.github.io/Aiexcel/"],
["helptis","ระบบสนับสนุนและแจ้งปัญหา IT","https://skywalker698.github.io/helptis/"]]}];
const ICONS={"checklist":"<path d=\"M5 4h14v17H5zM9 2h6v4H9zM8 13l3 3 5-6\"/>","Dashtis":"<path d=\"M3 3v18h18M7 17v-5M12 17V7M17 17v-8\"/>","FiberTIS":"<path d=\"M2 6h11v10H2zM13 10h5l3 3v3h-8\"/><circle cx=\"6\" cy=\"17\" r=\"2\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>","hubdoc":"<path d=\"M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7\"/>","Landid":"<path d=\"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15\"/>","PicRai":"<path d=\"M12 21V9M12 13C7 13 5 10 5 6c5 0 7 3 7 7zM12 10c0-4 2-7 7-7 0 4-2 7-7 7z\"/>","subsin":"<path d=\"M12 3l8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6zM9 12l2 2 4-4\"/>","sugar-truck":"<path d=\"M2 4h10v8H2zM12 7h4l3 3v2h-7\"/><circle cx=\"5\" cy=\"14\" r=\"2\"/><circle cx=\"15.5\" cy=\"17\" r=\"4\"/><path d=\"M18.500 20l3 3\"/>","sugardaily":"<path d=\"M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 15l3 3 5-5\"/>","sugartis":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l4 2\"/>","Carcheck":"<path d=\"M5 11l2-5h10l2 5M3 11h18v7H3zM6 18v3M18 18v3M7 14.5h2M15 14.5h2\"/>","Cartis":"<path d=\"M3 21V10l6 4v-4l6 4V3h4l2 18zM7 18h2M12 18h2M17 18h1\"/>","fir-tis":"<path d=\"M12 3l10 18H2zM12 10v5M12 18v.1\"/>","recheck":"<path d=\"M9 3h6M10 3v6L4 20h16L14 9V3M7 15h10\"/>","tistalk":"<path d=\"M12 4v16M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM8 20h8\"/>","tractor":"<path d=\"M15 3a6 6 0 00-5.500 8L3 17.500 6.500 21l6.500-6.500A6 6 0 0021 9l-4 3-4-1-1-4z\"/>","trucktis":"<path d=\"M5 3h14v18H5zM12 7l3 4a3 3 0 11-6 0zM8 18h8\"/>","checkin":"<path d=\"M7 3H4v3M17 3h3v3M7 21H4v-3M17 21h3v-3M7 19c1-6 9-6 10 0\"/><circle cx=\"12\" cy=\"9\" r=\"3\"/>","DachTissugar":"<path d=\"M7 6h6a3 3 0 010 6H7h7a3 3 0 010 6H7V6M11 3v18\"/>","E-doc":"<path d=\"M6 3h9l4 4v14H6zM14 3v5h5M9 17l1-3 5-5 2 2-5 5z\"/>","emailslip":"<path d=\"M3 6h18v13H3zM3 7l9 7 9-7\"/>","emailslipTis":"<path d=\"M3 10l9-7 9 7v10H3zM3 10l9 6 9-6\"/>","internalbook":"<path d=\"M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14\"/>","signhubtis":"<path d=\"M3 21h18M5 17l1-4L16 3l4 4-10 10zM14 5l4 4\"/>","tishome":"<path d=\"M3 6h6l2 3h10v11H3zM9 17v-3l3-2 3 2v3z\"/>","tismeet":"<path d=\"M4 5h16v16H4zM4 10h16M8 3v4M16 3v4\"/><circle cx=\"9\" cy=\"15\" r=\"1.5\"/><circle cx=\"15\" cy=\"15\" r=\"1.5\"/>","Tispayroll":"<path d=\"M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6M9 16h3\"/>","Aiexcel":"<path d=\"M3 5h11v16H3zM3 11h11M3 16h11M8 11v10M19 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z\"/>","helptis":"<path d=\"M4 15v-3a8 8 0 0116 0v3M4 13h4v6H4zM16 13h4v6h-4zM18 19c0 2-3 3-6 3\"/>"};
let filter="all",deferredPrompt=null;const favs=new Set(JSON.parse(localStorage.getItem("tis-porthub-favs")||"[]"));
const $=id=>document.getElementById(id);
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){const q=$("q").value.trim().toLowerCase(),root=$("content");root.innerHTML="";let total=0;
groups.forEach((g,i)=>{if(filter!=="all"&&filter!=="fav"&&filter!==String(i))return;let items=g.items.filter(a=>(filter!=="fav"||favs.has(a[0]))&&(!q||(a[0]+" "+a[1]+" "+g.th+" "+g.en).toLowerCase().includes(q)));if(!items.length)return;total+=items.length;const sec=document.createElement("section");sec.className="section g"+i;sec.innerHTML=`<div class="section-head"><div class="section-title"><h3>${g.th}</h3><p>${g.en}</p></div><span class="count">${items.length} ระบบ</span></div><div class="grid"></div>`;const grid=sec.querySelector(".grid");items.forEach((a,j)=>{const [name,desc,url]=a;const card=document.createElement("a");card.className="appcard";card.href=url;card.target="_blank";card.rel="noopener noreferrer";card.setAttribute("aria-label",`เปิด ${name}: ${desc}`);card.innerHTML=`<div class="appicon"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]||""}</svg></div><div class="apptext"><strong>${esc(name)}</strong><small>${esc(desc)}</small></div><button class="fav ${favs.has(name)?"on":""}" aria-label="${favs.has(name)?"นำออกจาก":"เพิ่มใน"}รายการโปรด" title="รายการโปรด">${favs.has(name)?"★":"☆"}</button>`;card.querySelector(".fav").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();favs.has(name)?favs.delete(name):favs.add(name);localStorage.setItem("tis-porthub-favs",JSON.stringify([...favs]));render()});grid.append(card)});root.append(sec)});
if(!total)root.innerHTML='<div class="empty">ไม่พบระบบที่ตรงกับคำค้นหา<br><small>ลองค้นด้วยชื่อระบบหรือคำอธิบายบริการ</small></div>'}
$("q").addEventListener("input",render);$("clear").onclick=()=>{$("q").value="";render();$("q").focus()};$("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render()});$("refresh").onclick=()=>{render();toast("อัปเดตรายการบริการแล้ว")};function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function net(){ $("net").textContent=navigator.onLine?"ออนไลน์":"ออฟไลน์";$("net").style.color=navigator.onLine?"#b7f2d4":"#ffd1c9"}addEventListener("online",net);addEventListener("offline",net);net();render();
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("install").hidden=false});$("install").onclick=async()=>{if(!deferredPrompt){toast("iPhone: แตะ แชร์ แล้วเลือก Add to Home Screen");return}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("install").hidden=true};
if("serviceWorker"in navigator&&location.protocol!=="file:"){addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
