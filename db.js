// ฐานข้อมูลจำลองด้วย localStorage (ข้อมูลอยู่ในเบราว์เซอร์)
const $=s=>document.querySelector(s);
const DB={get(k,d){try{const v=localStorage.getItem('glow_'+k);return v?JSON.parse(v):d}catch{return d}},set(k,v){localStorage.setItem('glow_'+k,JSON.stringify(v))}};
const SEED_PRODUCTS=[
 {id:'lip',name:'ลิปสติกเนื้อแมตต์',price:290,e:'💄',desc:'สีชัด ติดทน เนื้อเบาไม่แห้ง',use:{lip:1}},
 {id:'cushion',name:'คุชชั่นกันแดด SPF50',price:590,e:'🪞',desc:'ปกปิดเนียน กันแดดในตัว ผิวโกลว์ใส',use:{cushion:1}},
 {id:'serum',name:'เซรั่มหน้าใส',price:450,e:'🧴',desc:'บำรุงผิวฉ่ำน้ำ ซึมไว ไม่เหนอะหนะ',use:{serum:1}},
 {id:'mascara',name:'มาสคาร่ากันน้ำ',price:250,e:'👁️',desc:'ขนตางอนยาว ไม่เลอะ ไม่ตกใต้ตา',use:{mascara:1}},
 {id:'foam',name:'โฟมล้างหน้าอ่อนโยน',price:190,e:'🫧',desc:'ล้างสะอาด ผิวไม่ตึง เหมาะผิวแพ้ง่าย',use:{foam:1}},
 {id:'blush',name:'บลัชออนสีพีช',price:320,e:'🌸',desc:'แก้มอมชมพู เกลี่ยง่าย ดูเป็นธรรมชาติ',use:{blush:1}}
];
const SEED_STOCK=[
 {id:'lip',name:'ลิปสติกเนื้อแมตต์',unit:'ชิ้น',qty:50,min:10},
 {id:'cushion',name:'คุชชั่นกันแดด SPF50',unit:'ชิ้น',qty:30,min:8},
 {id:'serum',name:'เซรั่มหน้าใส',unit:'ขวด',qty:40,min:10},
 {id:'mascara',name:'มาสคาร่ากันน้ำ',unit:'ชิ้น',qty:40,min:10},
 {id:'foam',name:'โฟมล้างหน้าอ่อนโยน',unit:'หลอด',qty:60,min:15},
 {id:'blush',name:'บลัชออนสีพีช',unit:'ชิ้น',qty:25,min:8}
];
if(!DB.get('stock'))DB.set('stock',SEED_STOCK);
if(!DB.get('products'))DB.set('products',SEED_PRODUCTS);
const PRODUCTS=DB.get('products',[]);
const AVATARS=['💄','🌸','✨','💙','🦋','🧴'];
const session=()=>DB.get('session',null);
const fmt=n=>Number(n).toLocaleString('th-TH');
const LOGO=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#1e6bd6" stroke="#bfe6ff" stroke-width="4"/><rect x="36" y="56" width="28" height="24" rx="3" fill="#fff"/><rect x="39" y="45" width="22" height="12" rx="2" fill="#8fd3ff"/><path d="M42 45V30l14-12v27z" fill="#ff6f9c"/><path d="M74 22l2.4 6.6 6.6 2.4-6.6 2.4L74 40l-2.4-6.6-6.6-2.4 6.6-2.4z" fill="#fff"/><path d="M24 30l1.4 3.6 3.6 1.4-3.6 1.4L24 40l-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#dff0ff"/></svg>`;
function header(active){
 const u=session(),pages=[['index.html','สินค้า'],['order.html','สั่งซื้อ/รับของ'],['member.html','สมาชิก'],['inventory.html','คลังสินค้า'],['report.html','รายงาน']];
 document.body.insertAdjacentHTML('afterbegin',`<header><a class="brand" href="index.html">${LOGO}<span>Glow Beauty</span></a>
 <nav>${pages.map(p=>`<a href="${p[0]}" class="${p[0]==active?'on':''}">${p[1]}</a>`).join('')}</nav>
 <div class="user">${u?`<span class="av">${u.avatar}</span><span>${u.name}</span><button class="btn sm" onclick="logout()">ออกจากระบบ</button>`:`<a class="btn sm" href="member.html">เข้าสู่ระบบ</a>`}</div></header>`);
}
function logout(){DB.set('session',null);location.href='index.html'}
function needManager(){
 if(sessionStorage.getItem('mgr'))return true;
 const m=document.querySelector('main');if(m)m.style.display='none';
 document.body.insertAdjacentHTML('beforeend',`<main><div class="card" style="max-width:380px;margin:auto"><h2>🔒 สำหรับผู้จัดการร้าน</h2><form id="mf"><input id="mp" type="password" inputmode="numeric" placeholder="รหัสผู้จัดการ" required autofocus><button class="btn primary">เข้าสู่ระบบผู้จัดการ</button></form><div id="me"></div></div></main>`);
 $('#mf').onsubmit=e=>{e.preventDefault();if($('#mp').value===getPin()){sessionStorage.setItem('mgr','1');location.reload()}else $('#me').innerHTML='<div class="msg err">รหัสไม่ถูกต้อง ลองอีกครั้ง</div>'};
 return false;
}
function mgrBar(){
 $('main').insertAdjacentHTML('afterbegin',`<div class="card noprint" style="margin-bottom:1rem"><div class="row"><b>โหมดผู้จัดการ</b><span><button class="btn sm" onclick="$('#pf').style.display=$('#pf').style.display=='grid'?'none':'grid'">เปลี่ยนรหัส</button> <button class="btn sm gray" onclick="sessionStorage.removeItem('mgr');location.reload()">ออกจากโหมดผู้จัดการ</button></span></div>
 <form id="pf" style="display:none"><input id="po" type="password" placeholder="รหัสเดิม" required><input id="pn" type="password" inputmode="numeric" placeholder="รหัสใหม่ (อย่างน้อย 4 ตัว)" minlength="4" required><input id="pc" type="password" placeholder="ยืนยันรหัสใหม่" required><button class="btn primary">บันทึกรหัสใหม่</button><div id="pm"></div></form></div>`);
 $('#pf').onsubmit=e=>{e.preventDefault();const say=(t,x)=>$('#pm').innerHTML=`<div class="msg ${x?'err':''}">${t}</div>`;
  if($('#po').value!==getPin())return say('รหัสเดิมไม่ถูกต้อง',1);
  if($('#pn').value.length<4)return say('รหัสใหม่ต้องมีอย่างน้อย 4 ตัว',1);
  if($('#pn').value!==$('#pc').value)return say('ยืนยันรหัสไม่ตรงกัน',1);
  DB.set('pin',$('#pn').value);e.target.reset();say('เปลี่ยนรหัสเรียบร้อย')};
}
