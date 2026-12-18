/* ZRO-LANG: satu tombol pilihan bahasa English / 中文 untuk semua game.
   Pilihan disimpan di localStorage key "zro-lang" (terpisah dari save progres).
   Default English. Teks dwibahasa ditampilkan satu bahasa saja. */
(function(){
"use strict";
var KEY="zro-lang";
var lang="en";
try{lang=localStorage.getItem(KEY)==="zh"?"zh":"en";}catch(e){}
var CJK=/[\u3400-\u9fff\uf900-\ufaff]/;
var KEEP={catsniper:1,zeronom:1,farcaster:1,telegram:1,facebook:1,base:1,nft:1,lv:1,xp:1,defisniper:1,zro:1,dsnipe:1,eth:1,usdt:1,ok:1,s:1,x:1,qr:1,url:1,app:1,web:1};
var DICT={
"BACK":"返回","START":"开始","SPIN":"旋转","STOP":"停止","AUTO":"自动","TURBO":"极速","PAUSE":"暂停","RESUME":"继续",
"MENU":"菜单","DONATE":"捐赠","CLAIM":"领取","CONNECT WALLET":"连接钱包","DISCONNECT":"断开连接",
"CREATE CAT NFT":"创建猫咪 NFT","RANDOMIZE":"随机生成","MINT NFT":"铸造 NFT","DOWNLOAD PNG":"下载 PNG","SAVE CAT":"保存猫咪",
"SHARE YOUR MINT":"分享你的铸造","COPY TEXT":"复制文本","MY CATS":"我的猫咪","SELECT":"选择","SHARE":"分享","DELETE":"删除",
"PRINCESS CAT DRESS UP":"公主猫换装","MALE CAT SETUP":"公猫造型","CAT NAME — tap to edit":"猫咪名字 — 点击编辑",
"Design your own cat, give it a name, then mint it as an NFT to your wallet on":"设计你的猫咪，取个名字，然后铸造为 NFT 到你的钱包，网络",
"6 cute princess looks — one tap, then mint her as your Cat NFT.":"6款可爱公主造型 — 一键选择，然后铸造为你的猫咪 NFT。",
"One tap for a male look, then mint it as your Cat NFT.":"一键公猫造型，然后铸造为你的猫咪 NFT。",
"Your cat name shows on the NFT image and in its metadata.":"猫咪名字会显示在 NFT 图片和元数据中。",
"Pick a style, randomize, then mint your cat.":"选择造型，随机生成，然后铸造你的猫咪。",
"Opens a ready-to-post composer with your minted cat image, name and rarity.":"打开发布框，附上你铸造的猫咪图片、名字和稀有度。",
"CONNECT WALLET & LOAD MY NFT":"连接钱包并加载我的 NFT",
"Back to Catsniper Game":"返回 Catsniper 游戏","Back to Zeronom Games":"返回 Zeronom 游戏",
"GLAMOUR":"魅力","POWER":"力量","COMMON":"普通","RARE":"稀有","EPIC":"史诗","LEGENDARY":"传说",
"Fur":"毛色","Eyes":"眼睛","Accessory":"配饰","Glasses":"眼镜","Background":"背景","Outfit":"服装","Gender":"性别",
"Male":"公猫","Female":"母猫","Free to play":"免费畅玩","Play credits only":"仅游戏积分","No real money":"无真钱",
"SCORE":"分数","TIME":"时间","BEST":"最高","LEVEL":"等级","Coins":"金币","Packed":"已打包","Deliveries":"配送",
"PACK BOX":"打包","SHIP IT":"发货","Upgrades":"升级","Missions":"任务","Reset progress":"重置进度",
"SHARE LEVEL":"分享等级","FACEBOOK":"Facebook","FARCASTER":"Farcaster"
};
var ZH2EN={"老虎机":"Scatter","单词":"Word","射击":"Shooter","更多":"More","发货":"Ship","仓库":"Warehouse","路线":"Routes","车队":"Fleet","分公司":"Branches","工人":"Workers","叉车":"Forklift","卡车":"Trucks","皮卡":"Pickup","厢式货车":"Box Truck","集装箱车":"Container Truck","电动卡车":"EV Truck","上海总部":"Shanghai HQ","深圳分公司":"Shenzhen Branch","成都分公司":"Chengdu Branch","新加坡路线":"Singapore Route","首次配送":"First Delivery","首次路线":"First Route","打包":"Pack","配送":"Deliveries","升级":"Upgrade","免费旋转":"Free Spins","每日奖励":"Daily Bonus","捐赠支持":"Donate","玩法":"How to Play","点击继续":"Tap to continue","首次旋转":"First Spin","首次最高大奖":"First MAX WIN","分享成就":"Share an Achievement","稀有奖励尚未开放。":"Rare bonus not open yet.","开始":"Start","菜单":"Menu","分数":"Score","时间":"Time","最高":"Best","金币":"Coins","任务":"Missions","奖励":"Bonus","连接钱包":"Connect Wallet","免费畅玩":"Free to play","无真钱":"No real money","仅游戏积分":"Play credits only","返回":"Back","分享":"Share","领取":"Claim","已打包":"Packed","新订单":"New Order","新加坡":"Singapore"};
var CITY={"上海":1,"深圳":1,"广州":1,"北京":1,"成都":1,"武汉":1,"西安":1,"杭州":1,"南京":1,"天津":1,"重庆":1,"苏州":1,"东莞":1,"佛山":1,"郑州":1,"长沙":1,"沈阳":1,"青岛":1,"昆明":1,"大连":1,"厦门":1,"哈尔滨":1,"济南":1,"宁波":1};
function clean(s){
  return s.replace(/\s+/g," ").replace(/(\s*·\s*){2,}/g," · ")
    .replace(/^[\s·|,\-—:;]+/,"").replace(/[\s·|,\-—:;]+$/,"").trim();
}
function toEN(s){
  if(!CJK.test(s))return s;
  var t=s.trim();
  if(ZH2EN[t])return s.replace(t,ZH2EN[t]);
  if(CITY[t])return s;
  var pre=s;Object.keys(ZH2EN).forEach(function(k){pre=pre.split(k).join(ZH2EN[k]+" ");});
  var out=pre.replace(/[\u3400-\u9fff\uf900-\ufaff]+/g,"")
    .replace(/[，。！？、：；「」『』（）【】《》]/g," ");
  out=clean(out);
  if(out)return out;
  /* Pure-Chinese sentence: English version is shown elsewhere, hide duplicate. */
  return t.length>4?"":s;
}
function toZH(s){
  var t=s.trim();
  if(DICT[t])return s.replace(t,DICT[t]);
  if(!CJK.test(s)){
    var out=s,hit=false;
    Object.keys(DICT).sort(function(a,b){return b.length-a.length;}).forEach(function(k){
      if(k.length>=4&&out.indexOf(k)>=0){out=out.split(k).join(DICT[k]);hit=true;}
    });
    return hit?out:s;
  }
  var out=s.replace(/[A-Za-z][A-Za-z']*/g,function(w){
    return KEEP[w.toLowerCase()]?w:"";
  }).replace(/[!?.,:;'"()\[\]]/g," ");
  out=clean(out);
  return out||s;
}
var orig=new WeakMap(),applied=new WeakMap();
function trNode(n){
  var cur=n.nodeValue;
  if(!cur||!cur.trim())return;
  if(applied.get(n)!==cur)orig.set(n,cur);
  var src=orig.get(n);
  var out=lang==="zh"?toZH(src):toEN(src);
  if(out!==cur){n.nodeValue=out;}
  applied.set(n,n.nodeValue);
}
function trAttr(el,attr){
  var cur=el.getAttribute(attr);if(!cur)return;
  var k="__zro_"+attr;
  if(el[k+"_applied"]!==cur)el[k]=cur;
  var out=lang==="zh"?toZH(el[k]):toEN(el[k]);
  if(out!==cur)el.setAttribute(attr,out);
  el[k+"_applied"]=el.getAttribute(attr);
}
var applying=false;
function applyAll(){
  if(applying||!document.body)return;applying=true;
  try{
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
      acceptNode:function(n){
        var p=n.parentNode;
        if(!p)return NodeFilter.FILTER_REJECT;
        var tag=p.nodeName;
        if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA"||p.id==="zro-lang-btn")return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }});
    var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
    nodes.forEach(trNode);
    document.querySelectorAll("[placeholder],[title]").forEach(function(el){
      if(el.id==="zro-lang-btn")return;
      if(el.hasAttribute("placeholder"))trAttr(el,"placeholder");
      if(el.hasAttribute("title"))trAttr(el,"title");
    });
    document.documentElement.lang=lang==="zh"?"zh-CN":"en";
    var b=document.getElementById("zro-lang-btn");
    if(b)b.textContent=lang==="zh"?"🌐 English":"🌐 中文";
  }finally{applying=false;}
}
function addBtn(){
  if(document.getElementById("zro-lang-btn"))return;
  var b=document.createElement("button");
  b.id="zro-lang-btn";b.type="button";
  b.setAttribute("aria-label","Language / 语言");
  b.style.cssText="position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:calc(10px + env(safe-area-inset-right,0px));z-index:99992;padding:9px 14px;border-radius:999px;border:1.5px solid rgba(255,255,255,.55);background:linear-gradient(180deg,#a855f7,#7c3aed);color:#fff;font:900 14px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.5);cursor:pointer;-webkit-tap-highlight-color:transparent";
  b.textContent=lang==="zh"?"🌐 English":"🌐 中文";
  b.addEventListener("click",function(){
    lang=lang==="zh"?"en":"zh";
    try{localStorage.setItem(KEY,lang);}catch(e){}
    applyAll();
  });
  document.body.appendChild(b);
}
function init(){
  addBtn();applyAll();
  var t=null;
  var mo=new MutationObserver(function(){
    if(applying)return;
    clearTimeout(t);t=setTimeout(applyAll,60);
  });
  mo.observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
window.ZroLang={get:function(){return lang;},apply:applyAll};
})();
