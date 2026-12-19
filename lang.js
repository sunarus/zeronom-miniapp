/* ZRO-LANG: satu tombol pilihan bahasa English/中文/Indonesia/Español/Melayu untuk semua game.
   Pilihan disimpan di localStorage key "zro-lang" (terpisah dari save progres).
   Default English. Teks dwibahasa ditampilkan satu bahasa saja. */
(function(){if(window.__zroLangLoaded)return;window.__zroLangLoaded=1;var IS_DASH=!!(document.currentScript&&/^lang\.js(\?|$)/.test(document.currentScript.getAttribute("src")||""));
"use strict";
var KEY="zro-lang";
var lang="en";
try{var _l=(localStorage.getItem(KEY)||"").toLowerCase();var _m={"zh-cn":"zh","zh-tw":"zh","zh-hk":"zh","in":"id","id-id":"id","es-es":"es","ms-my":"ms","en-us":"en","en-gb":"en"};if(_m[_l])_l=_m[_l];if(["en","zh","id","es","ms"].indexOf(_l)>=0)lang=_l;else localStorage.setItem(KEY,"en");}catch(e){}
var CJK=/[\u3400-\u9fff\uf900-\ufaff]/;
var KEEP={catsniper:1,zeronom:1,farcaster:1,telegram:1,facebook:1,base:1,nft:1,lv:1,xp:1,defisniper:1,zro:1,dsnipe:1,eth:1,usdt:1,ok:1,s:1,x:1,qr:1,url:1,app:1,web:1};
var DICT={
"BACK":"返回","WAYANG BONUS":"WAYANG BONUS","HIBISCUS":"HIBISCUS","PALM":"PALM","COCONUT":"COCONUT","COFFEE":"COFFEE","TEMPLE WILD":"TEMPLE WILD","GARUDA SCATTER":"GARUDA SCATTER","LAVA ROCK":"LAVA ROCK","LAVA HEART":"LAVA HEART","VOLCANO CAT":"VOLCANO CAT","OBSIDIAN WILD":"OBSIDIAN WILD","VOLCANO SCATTER":"VOLCANO SCATTER","START":"开始","SPIN":"旋转","STOP":"停止","AUTO":"自动","TURBO":"极速","PAUSE":"暂停","RESUME":"继续",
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
"SHARE LEVEL":"分享等级","FACEBOOK":"Facebook","FARCASTER":"Farcaster",
"Free crypto games hub. Play credits (dSNIPE) only, no real money.":"免费加密货币游戏中心。仅游戏积分 (dSNIPE)，无真钱。",
"Free crypto games hub. Play credits (ZRO) only, no real money.":"免费加密货币游戏中心。仅游戏积分 (ZRO)，无真钱。",
"23 free games · 23款免费游戏":"23款免费游戏","Wallet not connected":"钱包未连接","COPY LINK":"复制链接",
"🌟 Scatter":"🌟 老虎机","🔤 Word":"🔤 单词","🎯 Shooter":"🎯 射击","🎮 More":"🎮 更多","🍜 Culinary":"🍜 美食","📦 Logistics":"📦 物流",
"HOT":"热门","NEW":"新",
"Memorize 12 words":"记住12个单词","Memorize 24 words":"记住24个单词","Collect golden fish":"收集金鱼","200 questions":"200道题","Match the cards":"配对卡片","Catch 9,000 coins":"抓住9,000金币","Fastest aim wins":"最快瞄准目标","Shoot falling coins":"射击掉落金币","Target practice":"靶场练习","Hold off the zombies":"抵御僵尸进攻","Create your cat":"创建你的猫咪","23 free games":"23款免费游戏","Hafalkan 12 kata":"记住12个单词","Hafalkan 24 kata":"记住24个单词",
"Scatter pays + tumble":"Scatter 赔付 + 连消","Crypto symbols 5×4":"加密货币符号 5×4",
"Multiplier bombs":"倍数炸弹","Mahjong 20 paylines":"麻将 20条赔付线","Dragon wild x100":"神龙百搭 x100",
"Egyptian cat book":"埃及猫咪宝书","Sakura scatter x25":"樱花夺宝 x25","Lava multiplier tumble":"熔岩倍数消除","Garuda free spins":"金翅鸟免费旋转","Kumpulkan ikan emas":"收集金鱼","Cowboy gold rush":"牛仔淘金",
"200 pertanyaan":"200道题","Cocokkan kartu":"配对卡片","Tangkap koin 9.000":"抓住9,000金币",
"Bidik target tercepat":"最快瞄准目标","Tembak koin jatuh":"射击掉落金币","Latihan bidik target":"靶场练习",
"Tahan serangan zombie":"抵御僵尸进攻","Living with mental illness in LA":"在洛杉矶与精神疾病共处","Warehouse tycoon":"仓库大亨",
"Buat kucingmu · free mint on Base · 免费铸造":"创建你的猫咪 · Base 免费铸造",
"🃏 CATSNIPER CAT CARD ✨ MINT SOON":"🃏 CATSNIPER 猫咪卡 ✨ 即将铸造",
"🃏 ZERONOM CAT CARD ✨ MINT SOON":"🃏 ZERONOM 猫咪卡 ✨ 即将铸造",
"CAT CARD MINT SOON":"猫咪卡即将铸造","MINT SOON":"即将铸造",
"Only 160 cards max · exclusive for active players · random mint · 仅160张 · 活跃玩家专属 · 随机铸造 · 即将铸造":"仅160张 · 活跃玩家专属 · 随机铸造 · 即将铸造",
"🔔 ENABLE NOTIFICATIONS 启用通知":"🔔 启用通知","🔕 DISABLE NOTIFICATIONS 关闭通知":"🔕 关闭通知","ENABLE NOTIFICATIONS":"启用通知","DISABLE NOTIFICATIONS":"关闭通知","🔔 Notifications enabled! 已启用通知!":"🔔 已启用通知!","🔕 Notifications disabled. 已关闭通知。":"🔕 已关闭通知。","Open in Farcaster to change notifications. 请在 Farcaster 中打开以更改通知。":"请在 Farcaster 中打开以更改通知。","Notifications enabled!":"已启用通知!","Notifications disabled.":"已关闭通知。","Open in Farcaster to change notifications.":"请在 Farcaster 中打开以更改通知。",
"🎁 BONUS $defisniper":"🎁 奖励 $defisniper","BONUS":"奖励",
"Connect Base wallet, claim bonus tokens (coming soon)":"连接 Base 钱包，领取奖励代币（即将推出）",
"Connect Base wallet, claim bonus tokens":"连接 Base 钱包，领取奖励代币",
"Catch the falling crypto with your wallet. Dodge the bombs!":"用钱包接住掉落的加密货币，躲开炸弹！",
"in 60 seconds with 5 lives!":"60秒内完成，你有5条命！",
"Missing a gem costs a life; missing a coin costs 100 points!":"漏掉宝石扣一条命，漏掉金币扣100分！",
"Free play credits (dSNIPE) — fun games only, no real money.":"免费游戏积分 (dSNIPE) — 仅供娱乐，无真钱。",
"Free play credits (ZRO) — fun games only, no real money.":"免费游戏积分 (ZRO) — 仅供娱乐，无真钱。",
"DAILY BONUS":"每日奖励","FREE SPINS":"免费旋转","FREE SPIN":"免费旋转","BUY FREE SPIN":"购买免费旋转","BACKGROUND":"背景","Shoot!":"射击！","Time up!":"时间到！","Final score":"最终分数","come back tomorrow":"明天再来","GAME MENU":"游戏菜单","Welcome to Zeronom Games!":"欢迎来到 Zeronom Games！","to play 7 free crypto games.":"游玩免费加密货币游戏。",
"Donate via Saweria":"通过 Saweria 捐赠","CLOSE":"关闭","Daily Contracts":"每日合同","New contracts every day":"每日更新","Special Cargo":"特殊货物","Frozen":"冷冻货","Fragile":"易碎品","Medicine":"药品","Electronics":"电子产品","Ship this order for reward x3":"发货奖励3倍","Golden Box":"黄金箱","Golden Box appeared! Tap it fast":"黄金箱出现，快点击","Daily contract complete!":"每日合同完成!","Special Cargo arrived! Reward x3":"特殊货物到达，奖励3倍","Special cargo delivered! Reward x3":"特殊货物已送达，奖励3倍","CLAIMED":"已领取","route rewards":"次路线奖励","rewards":"次奖励","boxes":"箱","orders":"单","expires in":"剩余","Reward":"奖励","Route reward":"路线奖励","faster":"更快","BUY":"购买","START ROUTE":"开始路线","READY":"就绪","Weather":"天气","Clear":"晴天","Wind":"大风","Rain":"下雨","Storm":"暴风雨","Driver":"司机","Prestige":"声望","Warehouse Skins":"仓库皮肤","Skins":"皮肤","Classic":"经典","Sakura":"樱花","Ocean":"海洋","Neon":"霓虹","Gold":"黄金","Galaxy":"星系","Asia":"亚洲","Europe":"欧洲","America":"美洲","World":"世界","International":"国际","Route capacity":"路线容量","Equipped":"已装备","Owned":"已拥有","EQUIPPED":"已装备","EQUIP":"装备","Badge":"徽章","permanent":"永久","coins permanent":"金币永久","Prestige unlocks at LV 100":"声望在100级解锁","Buy skins with game coins, equip anytime.":"用游戏金币购买皮肤，可随时装备。","Claim routes to gain Driver XP":"领取路线获得司机经验","MAX DRIVER":"司机满级","MAX PRESTIGE":"声望满级","PRESTIGE NOW":"立即声望","TAP AGAIN TO RESET ALL":"确认重置全部","Requires LV 100.":"需要100级。","WARNING: resets coins, level, upgrades, fleet, branches, routes and skins.":"警告：重置金币、等级、升级、车队、分公司、路线和皮肤。","Keeps permanent badge: +10% coins each.":"保留永久徽章：每枚+10%金币。","Trucks drive automatically, claim coin + XP when done. Offline progress capped 2 hours.":"卡车自动行驶，完成后领取金币和经验。离线进度上限2小时。","Bigger fleet = bigger route rewards and more route slots. Every extra vehicle adds +15 route capacity (max +150). Play credits only.":"车队越大，路线奖励越高，槽位越多。每辆额外车辆路线容量+15（最高+150）。仅游戏积分。","+15 route capacity per extra vehicle (max +150)":"每辆额外车辆路线容量+15（最高+150）","routes 2x faster":"路线快2倍","Branch bank":"分公司金库","Accumulates offline, capped 2 hours":"离线累积，上限2小时","Passive":"被动","OPEN BRANCH":"开设分公司","UPGRADE":"升级","Slots":"槽位","Vehicles":"车辆","After opening:":"开设后：","After opening":"开设后","boxes packed":"已打包","Ready to ship!":"可以发货了!","voluntary support":"自愿支持","Capacity":"容量","next":"下一级",


};
var ZH2EN={"老虎机":"Scatter","单词":"Word","射击":"Shooter","更多":"More","发货":"Ship","仓库":"Warehouse","路线":"Routes","车队":"Fleet","分公司":"Branches","工人":"Workers","叉车":"Forklift","卡车":"Trucks","皮卡":"Pickup","厢式货车":"Box Truck","集装箱车":"Container Truck","电动卡车":"EV Truck","上海总部":"Shanghai HQ","深圳分公司":"Shenzhen Branch","成都分公司":"Chengdu Branch","新加坡路线":"Singapore Route","首次配送":"First Delivery","首次路线":"First Route","打包":"Pack","配送":"Deliveries","升级":"Upgrade","免费旋转":"Free Spins","每日奖励":"Daily Bonus","捐赠支持":"Donate","玩法":"How to Play","点击继续":"Tap to continue","首次旋转":"First Spin","首次最高大奖":"First MAX WIN","分享成就":"Share an Achievement","稀有奖励尚未开放。":"Rare bonus not open yet.","开始":"Start","菜单":"Menu","分数":"Score","时间":"Time","最高":"Best","金币":"Coins","任务":"Missions","奖励":"Bonus","连接钱包":"Connect Wallet","免费畅玩":"Free to play","无真钱":"No real money","仅游戏积分":"Play credits only","返回":"Back","分享":"Share","领取":"Claim","已打包":"Packed","新订单":"New Order","新加坡":"Singapore"};
var CITY={"上海":1,"深圳":1,"广州":1,"北京":1,"成都":1,"武汉":1,"西安":1,"杭州":1,"南京":1,"天津":1,"重庆":1,"苏州":1,"东莞":1,"佛山":1,"郑州":1,"长沙":1,"沈阳":1,"青岛":1,"昆明":1,"大连":1,"厦门":1,"哈尔滨":1,"济南":1,"宁波":1};
var TR=[["WAYANG BONUS","WAYANG BONUS","WAYANG BONUS","WAYANG BONUS"],["HIBISCUS","HIBISCUS","HIBISCUS","HIBISCUS"],["PALM","PALM","PALM","PALM"],["COCONUT","COCONUT","COCONUT","COCONUT"],["COFFEE","COFFEE","COFFEE","COFFEE"],["TEMPLE WILD","TEMPLE WILD","TEMPLE WILD","TEMPLE WILD"],["GARUDA SCATTER","GARUDA SCATTER","GARUDA SCATTER","GARUDA SCATTER"],["LAVA ROCK","LAVA ROCK","LAVA ROCK","LAVA ROCK"],["LAVA HEART","LAVA HEART","LAVA HEART","LAVA HEART"],["VOLCANO CAT","VOLCANO CAT","VOLCANO CAT","VOLCANO CAT"],["OBSIDIAN WILD","OBSIDIAN WILD","OBSIDIAN WILD","OBSIDIAN WILD"],["VOLCANO SCATTER","VOLCANO SCATTER","VOLCANO SCATTER","VOLCANO SCATTER"],["BACK","KEMBALI","VOLVER","KEMBALI"],["Back","Kembali","Volver","Kembali"],["START","MULAI","EMPEZAR","MULA"],["Start","Mulai","Empezar","Mula"],["SPIN WHEEL","PUTAR RODA","GIRAR RUEDA","PUTAR RODA"],["SPIN","PUTAR","GIRAR","PUTAR"],["STOP","BERHENTI","PARAR","BERHENTI"],["AUTO","OTOMATIS","AUTO","AUTO"],["TURBO","TURBO","TURBO","TURBO"],["PAUSE","JEDA","PAUSA","JEDA"],["PAUSED","DIJEDA","PAUSADO","DIJEDA"],["RESUME","LANJUT","SEGUIR","SAMBUNG"],["MENU","MENU","MENÚ","MENU"],["CLOSE","TUTUP","CERRAR","TUTUP"],["DONATE","DONASI","DONAR","DERMA"],["CLAIM","KLAIM","RECLAMAR","TUNTUT"],["Claim","Klaim","Reclamar","Tuntut"],["CONNECT WALLET","HUBUNGKAN DOMPET","CONECTAR CARTERA","SAMBUNG DOMPET"],["Connect Wallet","Hubungkan Dompet","Conectar Cartera","Sambung Dompet"],["DISCONNECT","PUTUSKAN","DESCONECTAR","PUTUSKAN"],["Wallet not connected","Dompet belum terhubung","Cartera no conectada","Dompet belum disambung"],["No wallet connected yet.","Dompet belum terhubung.","Aún no hay cartera conectada.","Dompet belum disambung."],["COPY ADDRESS","SALIN ALAMAT","COPIAR DIRECCIÓN","SALIN ALAMAT"],["COPY LINK","SALIN TAUTAN","COPIAR ENLACE","SALIN PAUTAN"],["COPY TEXT","SALIN TEKS","COPIAR TEXTO","SALIN TEKS"],["CREATE CAT NFT","BUAT CAT NFT","CREAR CAT NFT","CIPTA CAT NFT"],["CAT CARD MINT SOON","CAT CARD SEGERA MINT","CAT CARD PRONTO","CAT CARD TIDAK LAMA LAGI"],["MINT SOON","SEGERA MINT","PRONTO","TIDAK LAMA LAGI"],["ENABLE NOTIFICATIONS","AKTIFKAN NOTIFIKASI","ACTIVAR NOTIFICACIONES","HIDUPKAN NOTIFIKASI"],["DISABLE NOTIFICATIONS","MATIKAN NOTIFIKASI","DESACTIVAR NOTIFICACIONES","MATIKAN NOTIFIKASI"],["Notifications enabled!","Notifikasi aktif!","¡Notificaciones activadas!","Notifikasi dihidupkan!"],["Notifications disabled.","Notifikasi mati.","Notificaciones desactivadas.","Notifikasi dimatikan."],["Open in Farcaster to change notifications.","Buka di Farcaster untuk mengubah notifikasi.","Abre en Farcaster para cambiar las notificaciones.","Buka dalam Farcaster untuk menukar notifikasi."],["RANDOMIZE","ACAK","ALEATORIO","RAWAK"],["MINT NFT","MINT NFT","ACUÑAR NFT","MINT NFT"],["DOWNLOAD PNG","UNDUH PNG","DESCARGAR PNG","MUAT TURUN PNG"],["SAVE CAT","SIMPAN KUCING","GUARDAR GATO","SIMPAN KUCING"],["SHARE YOUR MINT","BAGIKAN MINT-MU","COMPARTE TU NFT","KONGSI MINT ANDA"],["SHARE LEVEL","BAGIKAN LEVEL","COMPARTIR NIVEL","KONGSI TAHAP"],["SHARE","BAGIKAN","COMPARTIR","KONGSI"],["Share","Bagikan","Compartir","Kongsi"],["MY CATS","KUCINGKU","MIS GATOS","KUCING SAYA"],["SELECT","PILIH","ELEGIR","PILIH"],["DELETE","HAPUS","BORRAR","PADAM"],["PRINCESS CAT DRESS UP","DANDAN PUTRI KUCING","VESTIR GATA PRINCESA","DANDAN PUTERI KUCING"],["MALE CAT SETUP","SET KUCING JANTAN","ESTILO GATO MACHO","SET KUCING JANTAN"],["CONNECT WALLET & LOAD MY NFT","HUBUNGKAN & MUAT NFT-KU","CONECTAR Y CARGAR MI NFT","SAMBUNG & MUAT NFT SAYA"],["GLAMOUR","PESONA","GLAMOUR","PESONA"],["POWER","KEKUATAN","PODER","KUASA"],["COMMON","UMUM","COMÚN","BIASA"],["RARE","LANGKA","RARO","JARANG"],["EPIC","EPIK","ÉPICO","EPIK"],["LEGENDARY","LEGENDA","LEGENDARIO","LEGENDA"],["Fur","Bulu","Pelaje","Bulu"],["Eyes","Mata","Ojos","Mata"],["Accessory","Aksesori","Accesorio","Aksesori"],["Glasses","Kacamata","Gafas","Cermin Mata"],["Background","Latar","Fondo","Latar"],["Outfit","Pakaian","Atuendo","Pakaian"],["Gender","Kelamin","Género","Jantina"],["Male","Jantan","Macho","Jantan"],["Female","Betina","Hembra","Betina"],["Free to play","Gratis dimainkan","Juega gratis","Main percuma"],["Play credits only","Hanya kredit game","Solo créditos de juego","Kredit permainan sahaja"],["No real money","Tanpa uang asli","Sin dinero real","Tiada wang sebenar"],["Free play only, no real money.","Gratis saja, tanpa uang asli.","Juego gratis, sin dinero real.","Main percuma, tiada wang sebenar."],["Fun game only — no real money involved.","Game hiburan saja — tanpa uang asli.","Solo diversión, sin dinero real.","Permainan hiburan sahaja — tiada wang sebenar."],["SCORE","SKOR","PUNTOS","SKOR"],["Score","Skor","Puntos","Skor"],["TIME","WAKTU","TIEMPO","MASA"],["BEST","TERBAIK","MEJOR","TERBAIK"],["Best","Terbaik","Mejor","Terbaik"],["LEVEL","LEVEL","NIVEL","TAHAP"],["Level","Level","Nivel","Tahap"],["MOVES","LANGKAH","MOVIMIENTOS","LANGKAH"],["Coins","Koin","Monedas","Syiling"],["Packed","Terpaket","Empacado","Dibungkus"],["Deliveries","Pengiriman","Entregas","Penghantaran"],["PACK BOX","PAKET BOX","EMPACAR","BUNGKUS KOTAK"],["SHIP IT","KIRIM","ENVIAR","HANTAR"],["Upgrades","Upgrade","Mejoras","Naik Taraf"],["Upgrade","Upgrade","Mejora","Naik Taraf"],["Missions","Misi","Misiones","Misi"],["Reset progress","Reset progres","Reiniciar progreso","Set semula kemajuan"],["BALANCE","SALDO","SALDO","BAKI"],["BET","TARUHAN","APUESTA","PERTARUHAN"],["WIN","MENANG","GANANCIA","MENANG"],["BIG WIN","MENANG BESAR","GRAN PREMIO","MENANG BESAR"],["DAILY BONUS","BONUS HARIAN","BONO DIARIO","BONUS HARIAN"],["Daily Bonus","Bonus Harian","Bono Diario","Bonus Harian"],["BONUS","BONUS","BONO","BONUS"],["Bonus","Bonus","Bono","Bonus"],["BUY FREE SPIN","BELI FREE SPIN","COMPRAR GIROS GRATIS","BELI PUTARAN PERCUMA"],["FREE SPINS","FREE SPIN","GIROS GRATIS","PUTARAN PERCUMA"],["Free Spins","Free Spin","Giros Gratis","Putaran Percuma"],["FREE DEPOSIT","DEPOSIT GRATIS","DEPÓSITO GRATIS","DEPOSIT PERCUMA"],["DEPOSIT NOW","DEPOSIT SEKARANG","DEPOSITAR AHORA","DEPOSIT SEKARANG"],["DEPOSIT","DEPOSIT","DEPÓSITO","DEPOSIT"],["AMOUNT","JUMLAH","CANTIDAD","JUMLAH"],["NETWORK","JARINGAN","RED","RANGKAIAN"],["BEST / HISTORY","TERBAIK / RIWAYAT","MEJOR / HISTORIAL","TERBAIK / SEJARAH"],["BEST WIN","MENANG TERBAIK","MEJOR PREMIO","MENANG TERBAIK"],["Recent wins","Kemenangan terakhir","Premios recientes","Kemenangan terkini"],["FULLSCREEN","LAYAR PENUH","PANTALLA COMPLETA","SKRIN PENUH"],["Paytable","Tabel Bayaran","Tabla de pagos","Jadual Bayaran"],["HOW TO PLAY","CARA MAIN","CÓMO JUGAR","CARA MAIN"],["How to Play","Cara Main","Cómo Jugar","Cara Main"],["tap to continue","ketuk untuk lanjut","toca para seguir","ketik untuk sambung"],["Tap to continue","Ketuk untuk lanjut","Toca para seguir","Ketik untuk sambung"],["Shoot!","Tembak!","¡Dispara!","Tembak!"],["Time up!","Waktu habis!","¡Se acabó el tiempo!","Masa tamat!"],["Final score","Skor akhir","Puntuación final","Skor akhir"],["PLAY AGAIN","MAIN LAGI","JUGAR OTRA VEZ","MAIN LAGI"],["Good luck!","Semoga beruntung!","¡Buena suerte!","Semoga berjaya!"],["Spin the wheel for free","Putar roda gratis","Gira la rueda gratis","Putar roda percuma"],["Free play credits, once a day. Cannot be cashed out.","Kredit game gratis, sekali sehari. Tidak bisa dicairkan.","Créditos gratis, una vez al día. No se pueden retirar.","Kredit percuma, sekali sehari. Tidak boleh dikeluarkan."],["Other games:","Game lain:","Otros juegos:","Permainan lain:"],["23 free games","20 game gratis","20 juegos gratis","20 permainan percuma"],["Scatter","Scatter","Scatter","Scatter"],["Word","Kata","Palabras","Perkataan"],["Shooter","Tembak","Disparos","Tembak"],["More","Lainnya","Más","Lagi"],["Culinary","Kuliner","Cocina","Kuliner"],["Logistics","Logistik","Logística","Logistik"],["Scatter games","Game scatter","Juegos scatter","Permainan scatter"],["Shooter games","Game tembak","Juegos de disparos","Permainan tembak"],["Warehouse","Gudang","Almacén","Gudang"],["Routes","Rute","Rutas","Laluan"],["Fleet","Armada","Flota","Armada"],["Branches","Cabang","Sucursales","Cawangan"],["Workers","Pekerja","Trabajadores","Pekerja"],["Forklift","Forklift","Montacargas","Forklift"],["Trucks","Truk","Camiones","Lori"],["Pickup","Pickup","Pickup","Pickup"],["Box Truck","Truk Box","Camión caja","Lori Kotak"],["Container Truck","Truk Kontainer","Camión contenedor","Lori Kontena"],["EV Truck","Truk EV","Camión EV","Lori EV"],["New Order","Order Baru","Nuevo pedido","Pesanan Baharu"],["First Delivery","Pengiriman Pertama","Primera entrega","Penghantaran Pertama"],["First Route","Rute Pertama","Primera ruta","Laluan Pertama"],["First Spin","Spin Pertama","Primer giro","Putaran Pertama"],["First MAX WIN","MAX WIN Pertama","Primer MAX WIN","MAX WIN Pertama"],["Share an Achievement","Bagikan Pencapaian","Comparte un logro","Kongsi Pencapaian"],["Living with mental illness in LA","Hidup dengan sakit jiwa di LA","Vivir con enfermedad mental en LA","Hidup dengan sakit jiwa di LA"],["Warehouse tycoon","Taipan gudang","Magnate del almacén","Taikun gudang"],["Memorize 12 words","Hafalkan 12 kata","Memoriza 12 palabras","Hafal 12 perkataan"],["Memorize 24 words","Hafalkan 24 kata","Memoriza 24 palabras","Hafal 24 perkataan"],["Collect golden fish","Kumpulkan ikan emas","Recoge peces dorados","Kumpul ikan emas"],["200 questions","200 pertanyaan","200 preguntas","200 soalan"],["Match the cards","Cocokkan kartu","Empareja cartas","Padankan kad"],["Catch 9,000 coins","Tangkap koin 9.000","Atrapa 9.000 monedas","Tangkap 9,000 syiling"],["Fastest aim wins","Bidik target tercepat","Apunta más rápido","Sasar terpantas"],["Shoot falling coins","Tembak koin jatuh","Dispara monedas","Tembak syiling jatuh"],["Target practice","Latihan bidik target","Práctica de puntería","Latihan menyasar"],["Hold off the zombies","Tahan serangan zombie","Resiste a los zombis","Tahan serangan zombi"],["Create your cat","Buat kucingmu","Crea tu gato","Cipta kucing anda"],["Hafalkan 12 kata","Hafalkan 12 kata","Memoriza 12 palabras","Hafal 12 perkataan"],["Hafalkan 24 kata","Hafalkan 24 kata","Memoriza 24 palabras","Hafal 24 perkataan"],["200 pertanyaan","200 pertanyaan","200 preguntas","200 soalan"],["Cocokkan kartu","Cocokkan kartu","Empareja cartas","Padankan kad"],["Tangkap koin 9.000","Tangkap koin 9.000","Atrapa 9.000 monedas","Tangkap 9,000 syiling"],["Bidik target tercepat","Bidik target tercepat","Apunta más rápido","Sasar terpantas"],["Tembak koin jatuh","Tembak koin jatuh","Dispara monedas","Tembak syiling jatuh"],["Latihan bidik target","Latihan bidik target","Práctica de puntería","Latihan menyasar"],["Tahan serangan zombie","Tahan serangan zombie","Resiste a los zombis","Tahan serangan zombi"],["Kumpulkan ikan emas","Kumpulkan ikan emas","Recoge peces dorados","Kumpul ikan emas"],["Buat kucingmu","Buat kucingmu","Crea tu gato","Cipta kucing anda"],["free mint on Base","mint gratis di Base","acuñación gratis en Base","mint percuma di Base"],["Connect Base wallet, claim bonus tokens (coming soon)","Hubungkan dompet Base, klaim token bonus (segera)","Conecta tu cartera Base y reclama tokens (pronto)","Sambung dompet Base, tuntut token bonus (tidak lama lagi)"],
["Connect Base wallet, claim bonus tokens","Hubungkan dompet Base, klaim token bonus","Conecta tu cartera Base y reclama tokens bonus","Sambung dompet Base, tuntut token bonus"],
["Catch the falling crypto with your wallet. Dodge the bombs!","Tangkap crypto yang jatuh dengan dompetmu. Hindari bom!","Atrapa las cripto que caen con tu cartera. ¡Esquiva las bombas!","Tangkap kripto yang jatuh dengan dompet anda. Elak bom!"],
["in 60 seconds with 5 lives!","dalam 60 detik dengan 5 nyawa!","¡en 60 segundos con 5 vidas!","dalam 60 saat dengan 5 nyawa!"],
["Missing a gem costs a life; missing a coin costs 100 points!","Kehilangan permata mengurangi nyawa; kehilangan koin mengurangi 100 poin!","Perder una gema cuesta una vida; perder una moneda cuesta 100 puntos.","Kehilangan permata mengurangkan nyawa; kehilangan syiling mengurangkan 100 mata."],["BONUS LOCKED","BONUS TERKUNCI","BONO BLOQUEADO","BONUS DIKUNCI"],["BONUS AVAILABLE","BONUS TERSEDIA","BONO DISPONIBLE","BONUS TERSEDIA"],["BONUS CLAIMED TODAY","BONUS SUDAH DIKLAIM HARI INI","BONO RECLAMADO HOY","BONUS SUDAH DITUNTUT HARI INI"],["CLAIM EASY BONUS","KLAIM BONUS MUDAH","RECLAMAR BONO FÁCIL","TUNTUT BONUS MUDAH"],["Rare bonus not open yet.","Bonus langka belum dibuka.","Bono raro aún no abierto.","Bonus jarang belum dibuka."],["not open yet","belum dibuka","aún no abierto","belum dibuka"],["HARD","SULIT","DIFÍCIL","SUKAR"],["EASY","MUDAH","FÁCIL","MUDAH"],["NORMAL","NORMAL","NORMAL","NORMAL"],["YOU WIN","KAMU MENANG","¡GANASTE!","ANDA MENANG"],["GAME OVER","GAME OVER","FIN DEL JUEGO","TAMAT"],["NEW","BARU","NUEVO","BAHARU"],["HOT","HOT","HOT","HOT"],["WILD","WILD","WILD","WILD"],["ways","cara","formas","cara"],["Singapore","Singapura","Singapur","Singapura"],["Gudang","Gudang","Almacén","Gudang"],["Rute","Rute","Rutas","Laluan"],["Armada","Armada","Flota","Armada"],["Cabang","Cabang","Sucursales","Cawangan"],["Warehouse Manager","Manajer Gudang","Gerente de almacén","Pengurus Gudang"],["Back to Catsniper Game","Kembali ke Catsniper Game","Volver a Catsniper Game","Kembali ke Catsniper Game"],["Back to Zeronom Games","Kembali ke Zeronom Games","Volver a Zeronom Games","Kembali ke Zeronom Games"],["Design your own cat, give it a name, then mint it as an NFT to your wallet on","Desain kucingmu, beri nama, lalu mint sebagai NFT ke dompetmu di","Diseña tu gato, ponle nombre y acuñalo como NFT en tu cartera en","Reka kucing anda, beri nama, kemudian mint sebagai NFT ke dompet anda di"],["Your cat name shows on the NFT image and in its metadata.","Nama kucing tampil di gambar NFT dan metadata-nya.","El nombre de tu gato aparece en la imagen NFT y sus metadatos.","Nama kucing anda terpapar pada imej NFT dan metadatanya."],
["Free crypto games hub. Play credits (dSNIPE) only, no real money.","Hub game crypto gratis. Hanya kredit game (dSNIPE), tanpa uang asli.","Centro de juegos cripto gratis. Solo créditos de juego (dSNIPE), sin dinero real.","Hab permainan kripto percuma. Kredit permainan sahaja (dSNIPE), tiada wang sebenar."],
["Free crypto games hub. Play credits (ZRO) only, no real money.","Hub game crypto gratis. Hanya kredit game (ZRO), tanpa uang asli.","Centro de juegos cripto gratis. Solo créditos de juego (ZRO), sin dinero real.","Hab permainan kripto percuma. Kredit permainan sahaja (ZRO), tiada wang sebenar."],
["Wallet not connected","Dompet belum terhubung","Cartera no conectada","Dompet belum disambung"],
["Scatter pays + tumble","Scatter pays + tumble","Pagos scatter + cascada","Scatter pays + tumble"],
["Crypto symbols 5×4","Simbol crypto 5×4","Símbolos cripto 5×4","Simbol kripto 5×4"],
["Multiplier bombs","Bom pengali","Bombas multiplicadoras","Bom pengganda"],
["Mahjong 20 paylines","Mahjong 20 paylines","Mahjong 20 líneas","Mahjong 20 paylines"],
["Dragon wild x100","Wild naga x100","Dragón comodín x100","Wild naga x100"],
["Egyptian cat book","Buku kucing Mesir","Libro gato egipcio","Buku kucing Mesir"],["Sakura scatter x25","Scatter sakura x25","Scatter sakura x25","Scatter sakura x25"],["Lava multiplier tumble","Tumble multiplier lava","Tumble multiplicador lava","Tumble multiplier lava"],["Garuda free spins","Free spin Garuda","Giros gratis Garuda","Free spin Garuda"],
["Cowboy gold rush","Demam emas koboi","Fiebre del oro vaquera","Demam emas koboi"],
["Buat kucingmu","Buat kucingmu","Crea tu gato","Cipta kucing anda"],
["Only 160 cards max · exclusive for active players · random mint","Hanya maks 160 kartu · eksklusif player aktif · mint acak","Solo 160 cartas máx · exclusivo jugadores activos · acuñación aleatoria","Hanya maks 160 kad · eksklusif pemain aktif · mint rawak"],
["Free play credits (dSNIPE) — fun games only, no real money.","Kredit game gratis (dSNIPE) — hiburan saja, tanpa uang asli.","Créditos gratis (dSNIPE) — solo diversión, sin dinero real.","Kredit percuma (dSNIPE) — hiburan sahaja, tiada wang sebenar."],
["Free play credits (ZRO) — fun games only, no real money.","Kredit game gratis (ZRO) — hiburan saja, tanpa uang asli.","Créditos gratis (ZRO) — solo diversión, sin dinero real.","Kredit percuma (ZRO) — hiburan sahaja, tiada wang sebenar."],
["GAME MENU","MENU GAME","MENÚ DE JUEGOS","MENU PERMAINAN"],
["Donate via Saweria","Donasi via Saweria","Donar vía Saweria","Derma melalui Saweria"],
["Pick a style, randomize, then mint your cat.","Pilih gaya, acak, lalu mint kucingmu.","Elige un estilo, aleatoriza y acuña tu gato.","Pilih gaya, rawak, kemudian mint kucing anda."],["Daily Contracts","Kontrak Harian","Contratos diarios","Kontrak Harian"],["New contracts every day","Kontrak baru setiap hari","Contratos nuevos cada día","Kontrak baharu setiap hari"],["Special Cargo","Kargo Spesial","Carga especial","Kargo Istimewa"],["Frozen","Beku","Congelado","Sejuk Beku"],["Fragile","Rapuh","Frágil","Rapuh"],["Medicine","Obat","Medicina","Ubat"],["Electronics","Elektronik","Electrónica","Elektronik"],["Ship this order for reward x3","Kirim order ini untuk reward x3","Envía este pedido por recompensa x3","Hantar pesanan ini untuk ganjaran x3"],["Golden Box","Kotak Emas","Caja dorada","Kotak Emas"],["Golden Box appeared! Tap it fast","Kotak Emas muncul! Ketuk cepat","¡Apareció la Caja Dorada! Tócala rápido","Kotak Emas muncul! Ketik cepat"],["Daily contract complete!","Kontrak harian selesai!","¡Contrato diario completo!","Kontrak harian selesai!"],["Special Cargo arrived! Reward x3","Kargo Spesial tiba! Reward x3","¡Llegó carga especial! Recompensa x3","Kargo Istimewa tiba! Ganjaran x3"],["Special cargo delivered! Reward x3","Kargo spesial terkirim! Reward x3","¡Carga especial entregada! Recompensa x3","Kargo istimewa dihantar! Ganjaran x3"],["CLAIMED","SUDAH DIKLAIM","RECLAMADO","SUDAH DITUNTUT"],["route rewards","reward rute","recompensas de ruta","ganjaran laluan"],["rewards","reward","recompensas","ganjaran"],["Pack","Paket","Empacar","Bungkus"],["boxes","kotak","cajas","kotak"],["Ship","Kirim","Enviar","Hantar"],["orders","order","pedidos","pesanan"],["expires in","berakhir dalam","vence en","tamat dalam"],["Reward","Reward","Recompensa","Ganjaran"],["Route reward","Reward rute","Recompensa de ruta","Ganjaran laluan"],["faster","lebih cepat","más rápido","lebih pantas"],["BUY","BELI","COMPRAR","BELI"],["START ROUTE","MULAI RUTE","INICIAR RUTA","MULA LALUAN"],["READY","SIAP","LISTO","SEDIA"],["Weather","Cuaca","Clima","Cuaca"],["Clear","Cerah","Despejado","Cerah"],["Wind","Angin","Viento","Angin"],["Rain","Hujan","Lluvia","Hujan"],["Storm","Badai","Tormenta","Ribut"],["Driver","Driver","Conductor","Pemandu"],["Prestige","Prestige","Prestigio","Prestige"],["Warehouse Skins","Skin Gudang","Aspectos de almacén","Skin Gudang"],["Skins","Skin","Aspectos","Skin"],["Classic","Klasik","Clásico","Klasik"],["Sakura","Sakura","Sakura","Sakura"],["Ocean","Samudra","Océano","Lautan"],["Neon","Neon","Neón","Neon"],["Gold","Emas","Oro","Emas"],["Galaxy","Galaksi","Galaxia","Galaksi"],["Asia","Asia","Asia","Asia"],["Europe","Eropa","Europa","Eropah"],["America","Amerika","América","Amerika"],["World","Dunia","Mundo","Dunia"],["International","Internasional","Internacional","Antarabangsa"],["Route capacity","Kapasitas rute","Capacidad de ruta","Kapasiti laluan"],["Equipped","Terpasang","Equipado","Dipasang"],["Owned","Dimiliki","Obtenido","Dimiliki"],["EQUIPPED","TERPASANG","EQUIPADO","DIPASANG"],["EQUIP","PASANG","EQUIPAR","PASANG"],["Badge","Badge","Insignia","Lencana"],["permanent","permanen","permanente","kekal"],["Prestige unlocks at LV 100","Prestige terbuka di LV 100","Prestigio se desbloquea en NV 100","Prestige dibuka pada LV 100"],["Buy skins with game coins, equip anytime.","Beli skin pakai koin game, pasang kapan saja.","Compra aspectos con monedas del juego, equípalos cuando quieras.","Beli skin dengan syiling permainan, pasang bila-bila masa."],["Claim routes to gain Driver XP","Klaim rute untuk XP Driver","Reclama rutas para XP de conductor","Tuntut laluan untuk XP Pemandu"],["MAX DRIVER","DRIVER MAKS","CONDUCTOR MÁX","PEMANDU MAKS"],["MAX PRESTIGE","PRESTIGE MAKS","PRESTIGIO MÁX","PRESTIGE MAKS"],["PRESTIGE NOW","PRESTIGE SEKARANG","PRESTIGIO AHORA","PRESTIGE SEKARANG"],["TAP AGAIN TO RESET ALL","KETUK LAGI UNTUK RESET SEMUA","TOCA OTRA VEZ PARA REINICIAR TODO","KETIK LAGI UNTUK SET SEMULA SEMUA"],["Requires LV 100.","Butuh LV 100.","Requiere NV 100.","Perlu LV 100."],["WARNING: resets coins, level, upgrades, fleet, branches, routes and skins.","PERINGATAN: reset koin, level, upgrade, armada, cabang, rute, dan skin.","ADVERTENCIA: reinicia monedas, nivel, mejoras, flota, sucursales, rutas y aspectos.","AMARAN: set semula syiling, tahap, naik taraf, armada, cawangan, laluan dan skin."],["Keeps permanent badge: +10% coins each.","Badge permanen tetap: +10% koin tiap badge.","Insignia permanente: +10% monedas cada una.","Lencana kekal: +10% syiling setiap satu."],["Trucks drive automatically, claim coin + XP when done. Offline progress capped 2 hours.", "Truk jalan otomatis, klaim koin + XP saat selesai. Progres offline maks 2 jam.", "Los camiones conducen solos, reclama monedas + XP al terminar. Progreso sin conexión máx. 2 horas.", "Lori bergerak automatik, tuntut syiling + XP apabila siap. Kemajuan luar talian maks 2 jam."],["Bigger fleet = bigger route rewards and more route slots. Every extra vehicle adds +15 route capacity (max +150). Play credits only.", "Armada besar = reward rute besar dan slot rute lebih banyak. Tiap kendaraan ekstra +15 kapasitas rute (maks +150). Hanya kredit game.", "Flota grande = más recompensas y más espacios de ruta. Cada vehículo extra +15 capacidad (máx. +150). Solo créditos de juego.", "Armada besar = ganjaran laluan besar dan slot laluan lebih banyak. Setiap kenderaan ekstra +15 kapasiti laluan (maks +150). Kredit permainan sahaja."],["+15 route capacity per extra vehicle (max +150)", "+15 kapasitas rute per kendaraan ekstra (maks +150)", "+15 capacidad de ruta por vehículo extra (máx. +150)", "+15 kapasiti laluan setiap kenderaan ekstra (maks +150)"],["routes 2x faster", "rute 2x lebih cepat", "rutas 2x más rápidas", "laluan 2x lebih pantas"],["Branch bank", "Bank cabang", "Banco de sucursal", "Bank cawangan"],["Accumulates offline, capped 2 hours", "Terkumpul offline, maks 2 jam", "Se acumula sin conexión, máx. 2 horas", "Terkumpul luar talian, maks 2 jam"],["Passive", "Pasif", "Pasivo", "Pasif"],["OPEN BRANCH", "BUKA CABANG", "ABRIR SUCURSAL", "BUKA CAWANGAN"],["UPGRADE", "UPGRADE", "MEJORAR", "NAIK TARAF"],["Slots", "Slot", "Espacios", "Slot"],["Vehicles", "Kendaraan", "Vehículos", "Kenderaan"],["After opening:", "Setelah dibuka:", "Al abrir:", "Selepas dibuka:"],["After opening", "Setelah dibuka", "Al abrir", "Selepas dibuka"],["boxes packed", "kotak terpaket", "cajas empacadas", "kotak dibungkus"],["Ready to ship!", "Siap kirim!", "¡Listo para enviar!", "Sedia dihantar!"],["voluntary support", "dukungan sukarela", "apoyo voluntario", "sokongan sukarela"],["Capacity", "Kapasitas", "Capacidad", "Kapasiti"],["next", "berikutnya", "siguiente", "seterusnya"],];
var LANGS=[["en","English"],["zh","中文"],["id","Indonesia"],["es","Español"],["ms","Melayu"]];
var TRIDX={id:1,es:2,ms:3};
function escRe(x){return x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}
function repWord(out,from,to){var re=new RegExp("(^|[^A-Za-z])"+escRe(from)+"(?![A-Za-z])","g");var prev;do{prev=out;out=out.replace(re,function(m,p){return p+to;});}while(out!==prev);return out;}
function toLang(s){
  var base=toEN(s,true); if(!base||!base.trim())return base;
  var idx=TRIDX[lang], out=base;
  TR.slice().sort(function(a,b){return b[0].length-a[0].length;}).forEach(function(r){
    if(out.indexOf(r[0])<0)return;
    out=repWord(out,r[0],r[idx]);
  });
  return out;
}
function clean(s){
  return s.replace(/\s+/g," ").replace(/(\s*·\s*){2,}/g," · ")
    .replace(/^[\s·|,\-—:;]+/,"").replace(/[\s·|,\-—:;]+$/,"").trim();
}
var ID2EN=[["Hafalkan 12 kata","Memorize 12 words"],["Hafalkan 24 kata","Memorize 24 words"],["Kumpulkan ikan emas","Collect golden fish"],["200 pertanyaan","200 questions"],["Cocokkan kartu","Match the cards"],["Tangkap koin 9.000","Catch 9,000 coins"],["Bidik target tercepat","Fastest aim wins"],["Tembak koin jatuh","Shoot falling coins"],["Latihan bidik target","Target practice"],["Tahan serangan zombie","Hold off the zombies"],["Buat kucingmu","Create your cat"],["Gudang","Warehouse"],["Rute","Routes"],["Armada","Fleet"],["Cabang","Branches"]];
function idToEN(s){var out=s;ID2EN.forEach(function(r){out=repWord(out,r[0],r[1]);});return out;}
function toEN(s,keepID){
  if(!CJK.test(s))return keepID?s:idToEN(s);
  var t=s.trim();
  if(CITY[t])return s;
  if(/[A-Za-z]/.test(s)){
    /* Bilingual text: keep the Latin side, drop the Chinese side.
       Re-translating the Chinese side duplicated it ("Shoot! Shooter"). */
    var out=s.replace(/\d[\d,.]*(?=[\u3400-\u9fff\uf900-\ufaff])/g,"")
      .replace(/([\u3400-\u9fff\uf900-\ufaff])\d[\d,.]*/g,"$1")
      .replace(/[\u3400-\u9fff\uf900-\ufaff]+/g,"")
      .replace(/[，。！？、：；「」『』（）【】《》]/g," ");
    out=clean(out).replace(/(\d[\d,.]*)\s+\1$/,"$1");
    if(!/[A-Za-z]/.test(out)||/^[\d,.]+\s+\$/.test(out))return "";
    return keepID?out:idToEN(out);
  }
  if(ZH2EN[t])return s.replace(t,ZH2EN[t]);
  var pre=s;
  Object.keys(ZH2EN).sort(function(a,b){return b.length-a.length;}).forEach(function(k){pre=pre.split(k).join(ZH2EN[k]+" ");});
  var out2=clean(pre.replace(/[\u3400-\u9fff\uf900-\ufaff]+/g,"").replace(/[，。！？、：；「」『』（）【】《》]/g," "));
  if(out2&&/[A-Za-z]/.test(out2))return out2;
  /* Pure-Chinese sentence: English version is shown elsewhere, hide duplicate. */
  return t.length>4?"":s;
}
function toZH(s){
  var t=s.trim();
  if(DICT[t])return s.replace(t,DICT[t]);
  if(!CJK.test(s)){
    var out=s,hit=false;
    Object.keys(DICT).sort(function(a,b){return b.length-a.length;}).forEach(function(k){
      if(k.length<3||CJK.test(k)||out.indexOf(k)<0)return;
      var nw=repWord(out,k,DICT[k]);
      if(nw!==out){out=nw;hit=true;}
    });
    return hit?out:s;
  }
  var out=s.replace(/[A-Za-z][A-Za-z']*/g,function(w){
    return KEEP[w.toLowerCase()]?w:"";
  }).replace(/[!?.,:;'"()\[\]]/g," ");
  out=clean(out);
  return out||s;
}
function dedupe(s){
  if(!s)return s;
  var seen={},parts=s.split("·").filter(function(x){var k=x.trim().toLowerCase();if(!k||seen[k])return false;seen[k]=1;return true;});
  var out=parts.join(" · ");
  for(var i=0;i<3;i++)out=out.replace(/(^|[^A-Za-z\u3400-\u9fff\uf900-\ufaff])([A-Za-z\u3400-\u9fff\uf900-\ufaff]+(?: [A-Za-z\u3400-\u9fff\uf900-\ufaff]+)?) \2(?![A-Za-z\u3400-\u9fff\uf900-\ufaff])/gi,"$1$2");
  return out;
}
var orig=new WeakMap(),applied=new WeakMap();
function trNode(n){
  var cur=n.nodeValue;
  if(!cur||!cur.trim()){
    if(orig.get(n)&&applied.get(n)===""){cur=orig.get(n);}
    else return;
  }
  if(applied.get(n)!==cur&&cur.trim())orig.set(n,cur);
  var src=orig.get(n);
  if(n.parentNode&&n.parentNode.nodeName==="SMALL"&&/^[\u3400-\u9fff]+$/.test(src.trim())){if(cur!=="")n.nodeValue="";applied.set(n,"");return;}
  var LOCKEN=["100 days in Singapore, many endings", "How to Go Crazy in 100 Days", "WAYANG BONUS", "HIBISCUS", "PALM", "COCONUT", "COFFEE", "TEMPLE WILD", "GARUDA SCATTER", "LAVA ROCK", "LAVA HEART", "VOLCANO CAT", "OBSIDIAN WILD", "VOLCANO SCATTER"];function lockEN(s){var saved=[];LOCKEN.forEach(function(k,i){if(s.indexOf(k)>=0){saved.push(k);s=s.split(k).join('\uE000'+(saved.length-1)+'\uE001');}});return[s,saved];}function unlockEN(s,saved){saved.forEach(function(k,i){s=s.split('\uE000'+i+'\uE001').join(k);});return s;}var _lk=lockEN(src);var out=unlockEN(dedupe(lang==="zh"?toZH(_lk[0]):(lang==="en"?toEN(_lk[0]):toLang(_lk[0]))),_lk[1]);
  if(out!==cur){n.nodeValue=out;}
  applied.set(n,n.nodeValue);
}
function trAttr(el,attr){
  var cur=el.getAttribute(attr);if(!cur)return;
  var k="__zro_"+attr;
  if(el[k+"_applied"]!==cur)el[k]=cur;
  var out=lang==="zh"?toZH(el[k]):(lang==="en"?toEN(el[k]):toLang(el[k]));
  if(out!==cur)el.setAttribute(attr,out);
  el[k+"_applied"]=el.getAttribute(attr);
}
var applying=false;
function applyAll(){
  if(applying||!document.body)return;
  if(IS_DASH&&!document.getElementById("zro-lang-wrap"))addBtn();
  applying=true;
  try{
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
      acceptNode:function(n){
        var p=n.parentNode;
        if(!p)return NodeFilter.FILTER_REJECT;
        var tag=p.nodeName;
        if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA"||(p.closest&&p.closest("#zro-lang-wrap")))return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }});
    var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
    nodes.forEach(trNode);
    /* Bilingual buttons split over two text nodes ("DAILY BONUS" / "每日奖励")
       translate to the same words twice: blank the later duplicate sibling. */
    var byParent=new Map();
    nodes.forEach(function(n){
      if(!n.parentNode)return;
      if(!byParent.has(n.parentNode))byParent.set(n.parentNode,[]);
      byParent.get(n.parentNode).push(n);
    });
    byParent.forEach(function(list){
      var seen={};
      list.forEach(function(n){
        var k=(n.nodeValue||"").toLowerCase().replace(/[^a-z0-9\u3400-\u9fff\uf900-\ufaff]+/g,"");
        if(k.length<3||!/[a-z\u3400-\u9fff\uf900-\ufaff]/.test(k))return;
        if(seen[k]){n.nodeValue="";applied.set(n,"");}
        else seen[k]=1;
      });
    });
    document.querySelectorAll("[placeholder],[title]").forEach(function(el){
      if(el.closest&&el.closest("#zro-lang-wrap"))return;
      if(el.hasAttribute("placeholder"))trAttr(el,"placeholder");
      if(el.hasAttribute("title"))trAttr(el,"title");
    });
    document.documentElement.lang=lang==="zh"?"zh-CN":lang;
    var b=document.getElementById("zro-lang-btn");
    if(b){var nm="English";LANGS.forEach(function(L){if(L[0]===lang)nm=L[1];});b.textContent="🌐 "+nm+" ▾";}
    var m=document.getElementById("zro-lang-menu");
    if(m)m.querySelectorAll("button").forEach(function(x){x.style.background=x.getAttribute("data-lang")===lang?"rgba(255,255,255,.28)":"transparent";});
  }finally{applying=false;}
}
function addBtn(){
  if(!IS_DASH)return; /* tombol bahasa hanya di dashboard */
  if(document.getElementById("zro-lang-wrap"))return;
  var wrap=document.createElement("div");
  wrap.id="zro-lang-wrap";
  wrap.style.cssText="position:relative;z-index:99992;font:800 12.5px system-ui,sans-serif;display:flex;justify-content:flex-end;width:100%;align-self:stretch;grid-column:1/-1;box-sizing:border-box;margin:0 0 8px";
  var b=document.createElement("button");
  b.id="zro-lang-btn";b.type="button";
  b.setAttribute("aria-label","Language");
  b.style.cssText="width:auto;flex:none;height:36px;padding:0 11px;border-radius:999px;border:1.5px solid rgba(255,255,255,.55);background:linear-gradient(180deg,#a855f7,#7c3aed);color:#fff;font:800 12.5px system-ui,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.45);cursor:pointer;-webkit-tap-highlight-color:transparent";
  var nm="English";LANGS.forEach(function(L){if(L[0]===lang)nm=L[1];});
  b.textContent="🌐 "+nm+" ▾";
  var menu=document.createElement("div");
  menu.id="zro-lang-menu";
  menu.style.cssText="display:none;position:absolute;top:42px;right:0;min-width:132px;padding:5px;border-radius:14px;background:rgba(38,16,72,.97);border:1.5px solid rgba(255,255,255,.4);box-shadow:0 8px 24px rgba(0,0,0,.55)";
  LANGS.forEach(function(L){
    var o=document.createElement("button");
    o.type="button";o.setAttribute("data-lang",L[0]);o.textContent=L[1];
    o.style.cssText="display:block;width:100%;height:40px;padding:0 12px;border:0;border-radius:9px;background:"+(L[0]===lang?"rgba(255,255,255,.28)":"transparent")+";color:#fff;font:800 14px system-ui,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent";
    o.addEventListener("click",function(){
      lang=L[0];
      try{localStorage.setItem(KEY,lang);}catch(e){}
      menu.style.display="none";
      applyAll();
    });
    menu.appendChild(o);
  });
  b.addEventListener("click",function(ev){
    ev.stopPropagation();
    menu.style.display=menu.style.display==="none"?"block":"none";
  });
  document.addEventListener("click",function(ev){
    if(!wrap.contains(ev.target))menu.style.display="none";
  });
  wrap.appendChild(b);wrap.appendChild(menu);
  var notif=document.getElementById("notifBtn");
  if(notif&&notif.parentNode){wrap.style.margin="0 0 12px";notif.parentNode.insertBefore(wrap,notif.nextSibling);}
  else if(document.getElementById("walletBar")){var anchor=document.getElementById("walletBar");anchor.parentNode.insertBefore(wrap,anchor);}
  else{wrap.style.cssText="position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:max(8px,calc(50% - 252px));z-index:99992;font:800 12.5px system-ui,sans-serif";document.body.appendChild(wrap);}
}
function init(){
  var st=document.createElement("style");
  st.textContent=".controls>*{min-width:0}";
  document.head.appendChild(st);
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
