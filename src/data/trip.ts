export const trip={name:'和你一起，沿著海岸跨年',travelers:'',people:null,timezone:'Asia/Taipei',dates:'2026.12.31–2027.01.02',videoUrl:''};
export interface Stop{id:string;title:string;time?:string;end?:string;period?:string;note?:string;query?:string;official?:string;kind:'visit'|'food'|'car'|'hotel';optional?:boolean;meal?:boolean;estimated?:boolean;}
export interface TripDay{id:number;date:string;weekday:string;title:string;subtitle:string;hotel?:string;stops:Stop[]}
export const days:TripDay[]=[{id:1,date:'2026-12-31',weekday:'四',title:'往花蓮，迎接新的一年',subtitle:'新竹 ➜ 宜蘭短暫停留 ➜ 花蓮',hotel:'花蓮被浪打到',stops:[
{id:'1-start',title:'新竹出發・買早餐路上吃',time:'08:00',kind:'car',query:'新竹'},
{id:'1-zoo',title:'蘭陽動植物王國',time:'10:00',end:'12:30',kind:'visit',query:'蘭陽動植物王國 宜蘭壯圍',official:'https://travel.yilan.gov.tw/zh-tw/attraction/656/',note:'12:30 前離開，繼續往花蓮。'},
{id:'1-cliff',time:'14:10',end:'14:20',estimated:true,title:'清水斷崖',period:'途中',kind:'visit',query:'清水斷崖',note:'經過拍照；不影響 14:50 抵達管制點。現場若不開放或時間不足，直接略過。'},
{id:'1-queue',title:'砂卡礑隧道東口・排隊等待',time:'14:50',end:'15:00',kind:'car',query:'砂卡礑隧道東口',note:'太魯閣東側管制點，提前到達等候放行。'},
{id:'1-taroko',title:'太魯閣・預計通行',time:'15:00',end:'17:00',kind:'visit',query:'太魯閣國家公園',official:'https://www.taroko.gov.tw/ch/listicle/faq/405',note:'目標於 15:00–15:05 放行進入，17:00 離開。隨車隊行進，沿線不逗留；可遊憩範圍依現場開放。'},
{id:'1-dinner',time:'17:45',end:'18:45',estimated:true,title:'晚餐｜山下村',period:'晚餐',kind:'food',query:'山下村 花蓮',note:'餐廳已確定為山下村；17:45 為預估用餐時間，非訂位確認。'},
{id:'1-hotel',time:'19:30',end:'20:00',estimated:true,title:'花蓮被浪打到・Check in',period:'入住',kind:'hotel',query:'花蓮 被浪打到',note:'住宿依提供名稱，地址待確認。'},
{id:'1-party',time:'20:15',end:'20:45',estimated:true,title:'採買跨年零食與泡麵',period:'跨年',kind:'visit',note:'提前買好零食與泡麵。跨年活動場地與時間待確認，採買後保留休息與出發緩衝。'},
{id:'1-countdown',time:'23:30',estimated:true,title:'準備倒數跨年',period:'跨年',kind:'visit',note:'23:30 為建議準備倒數時段，跨至 1/1 00:00；活動場地與官方煙火時刻待確認。'}]},
{id:2,date:'2027-01-01',weekday:'五',title:'把新年的第一天留給海',subtitle:'花蓮 ➜ 台東・看海＋吃美食',hotel:'台東趣淘漫旅',stops:[
{id:'2-sun',time:'06:00',end:'07:00',estimated:true,title:'自行起床看日出',period:'早晨',kind:'visit',note:'06:00–07:00 為預估外出看日出的時段，非日出時刻；地點未指定。'},
{id:'2-breakfast',time:'07:30',end:'10:30',estimated:true,title:'回去補眠＋早餐',period:'早餐',kind:'food'},
{id:'2-checkout',time:'11:00',title:'整理行李・退房',period:'退房',kind:'hotel'},
{id:'2-yuli',time:'11:15',end:'11:50',estimated:true,title:'玉里橋頭臭豆腐 花蓮店',period:'午餐',kind:'food',query:'玉里橋頭臭豆腐 花蓮店 和平路55號',note:'依確認改吃白天營業的花蓮店，11:15–11:50 為預估用餐；排隊時間較長時壓縮順遊停留，不繞往玉里鎮。'},
{id:'2-cave',time:'13:00',end:'13:20',estimated:true,title:'石門洞（麻糬洞）',period:'途中',kind:'visit',query:'石門班哨角 花蓮',official:'https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/266/'},
{id:'2-tropic',time:'13:45',end:'14:00',estimated:true,title:'北回歸線地標',period:'途中',kind:'visit',note:'13:45 預估到達，以台11線靜浦北回歸線標碑估時；地點仍待確認，若改瑞穗需重排路線。'},
{id:'2-bun',time:'15:00',end:'15:20',estimated:true,title:'東河包子',period:'點心',kind:'food',query:'東河 包子',note:'店家與分店待確認，15:00 為預估停留時間。'},
{id:'2-water',time:'15:50',end:'16:05',estimated:true,title:'水往上流',period:'順遊',kind:'visit',query:'水往上流 台東',optional:true,note:'有時間再去。'},
{id:'2-sea',time:'16:20',end:'17:00',estimated:true,title:'富山漁業保育區・下午茶看海',period:'午後',kind:'visit',query:'富山護漁區',note:'預估 16:20–17:00 看海；冬季開放資訊列平日到 17:00，連假與當天公告需再確認。下午茶店家未指定，若壅塞先略過水往上流。'},
{id:'2-hotel',time:'17:40',end:'18:00',estimated:true,title:'台東趣淘漫旅・Check in',period:'入住',kind:'hotel',query:'趣淘漫旅 台東',official:'https://taitung.chamcham.com.tw/'},
{id:'2-dinner',time:'18:30',end:'20:00',estimated:true,title:'晚餐／小吃',period:'晚餐',kind:'food',meal:true,note:'寶桑豆花・阿宏炸雞・叮哥飲料；分店與營業時間待確認。'},
{id:'2-noodle',time:'21:00',end:'21:30',estimated:true,title:'飯店宵夜・泡麵',period:'宵夜',kind:'food'}]},
{id:3,date:'2027-01-02',weekday:'六',title:'慢慢南下，帶著回憶回家',subtitle:'台東 ➜ 南下 ➜ 屏東／台南',stops:[
{id:'3-breakfast',time:'08:30',end:'09:30',estimated:true,title:'飯店早餐',period:'早餐',kind:'food'},
{id:'3-checkout',time:'10:00',title:'整理行李・退房',period:'退房',kind:'hotel'},
{id:'3-forest',time:'10:30',end:'12:00',estimated:true,title:'台東森林公園・騎腳踏車',period:'上午',kind:'visit',query:'台東森林公園'},
{id:'3-lunch',time:'12:15',end:'13:00',estimated:true,title:'午餐',period:'午餐',kind:'food',meal:true,note:'暫定小生滿雨米苔目，尚未確認店家資訊。'},
{id:'3-choice',time:'14:00',end:'15:00',estimated:true,title:'沿途景點・三選一',period:'順遊',kind:'visit',note:'太麻里平交道／千禧曙光紀念園區／多良車站。14:00–15:00 為三選一的預估停留時段，依選點與路況調整，並非三處都去。'},
{id:'3-dinner',time:'18:00',end:'19:00',estimated:true,title:'晚餐',period:'晚餐',kind:'food',meal:true,note:'屏東 or 台南，依回程進度決定。'}]}];
export const chapters:{day:number;name:string;seconds:number;actualTime?:string}[]=[];
export const officialSources=[{title:'太魯閣通行與開放資訊',url:'https://www.taroko.gov.tw/ch/listicle/faq/405'},{title:'太平洋公園',url:'https://hualien.travel/zh-tw/attraction/4/'},{title:'蘭陽動植物王國',url:'https://travel.yilan.gov.tw/zh-tw/attraction/656/'},{title:'石門遊憩區',url:'https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/266/'},{title:'靜浦北回歸線標碑（候選）',url:'https://www.eastcoast-nsa.gov.tw/zh-tw/attractions/detail/15/'},{title:'趣淘漫旅台東',url:'https://taitung.chamcham.com.tw/'}];


