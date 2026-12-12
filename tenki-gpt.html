
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f5f7fa">
<title>Japan Weather | 日本城市天氣</title>
<style>
:root{
  --bg:#f5f7fa;--surface:#fff;--text:#202b3c;--muted:#8290a3;
  --line:#e8edf3;--blue:#3978c8;--blue-light:#edf4ff;
  --orange:#e99a49;--red:#df6868;--green:#4a9b83;
  --shadow:0 3px 14px rgba(31,50,75,.055);
  --radius:13px;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,
  "Noto Sans TC",sans-serif;font-size:14px}
button,input{font:inherit}
button{cursor:pointer}
.app{max-width:1600px;margin:auto;padding:24px}
header{display:flex;justify-content:space-between;align-items:center;
  gap:15px;margin-bottom:24px}
.brand{display:flex;align-items:center;gap:12px}
.brand-icon{width:42px;height:42px;border-radius:12px;background:#e8f1ff;
  display:grid;place-items:center;font-size:22px}
.brand h1{font-size:20px;margin:0;font-weight:750;letter-spacing:-.5px}
.brand p{margin:4px 0 0;color:var(--muted);font-size:12px}
.header-actions{display:flex;gap:8px;flex-wrap:wrap}
.btn{border:1px solid var(--line);background:white;color:var(--text);
  padding:9px 14px;border-radius:9px;font-size:13px}
.btn:hover{border-color:#a9c5e9;background:#f8fbff}
.btn-primary{background:var(--blue);color:white;border-color:var(--blue)}
.btn-primary:hover{background:#2868b7;color:white}
.btn-danger{color:#d45c5c}
.toolbar{display:flex;align-items:center;justify-content:space-between;
  gap:12px;margin-bottom:16px;flex-wrap:wrap}
.toolbar-left{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.section-title{font-size:17px;font-weight:750}
.subtext{font-size:12px;color:var(--muted);margin-top:4px}
.search{border:1px solid var(--line);background:white;padding:9px 12px;
  border-radius:9px;width:190px;outline:none}
.search:focus,input:focus{border-color:#8db3e6}
.status{font-size:12px;color:var(--muted)}
.panel{background:var(--surface);border:1px solid var(--line);
  border-radius:var(--radius);box-shadow:var(--shadow);overflow:hidden}
.table-wrap{overflow-x:auto}
table{border-collapse:collapse;width:100%;min-width:1100px}
th{background:#f8fafc;color:#7d8a9c;font-size:11px;font-weight:650;
  text-align:center;padding:12px 8px;white-space:nowrap;
  border-bottom:1px solid var(--line)}
th:first-child{text-align:left;padding-left:18px}
td{padding:10px 8px;text-align:center;border-bottom:1px solid #f0f2f5;
  white-space:nowrap;font-size:12px}
tr:last-child td{border-bottom:0}
.city-row{cursor:pointer;transition:background .15s}
.city-row:hover{background:#f7faff}
.city-name-cell{text-align:left;padding-left:18px;min-width:145px}
.city-name{font-weight:700;font-size:13px;color:#34445a}
.city-pref{font-size:11px;color:var(--muted);margin-top:3px}
.weather-cell{min-width:65px}
.weather-icon{width:35px;height:25px;object-fit:contain;display:block;
  margin:0 auto 3px}
.temp-pair{font-size:11px}
.high{color:#d66f5e;font-weight:700}
.low{color:#5486bd;font-weight:700}
.precip-text{color:#7390aa;font-size:11px;margin-top:3px}
.today-cell{background:#f4f8ff}
.empty-cell{color:#c2cad4}
.table-footer{padding:12px 16px;color:var(--muted);font-size:11px;
  border-top:1px solid var(--line)}
.loading{padding:38px;text-align:center;color:var(--muted)}
.spinner{display:inline-block;width:20px;height:20px;
  border:2px solid #dbe6f4;border-top-color:var(--blue);
  border-radius:50%;animation:spin .8s linear infinite;vertical-align:middle;
  margin-right:8px}
@keyframes spin{to{transform:rotate(360deg)}}
.error{color:#c45b5b;background:#fff6f5;border:1px solid #f4d9d5;
  border-radius:9px;padding:12px;font-size:12px}
.detail-header{display:flex;align-items:center;gap:12px;
  justify-content:space-between;margin-bottom:18px;flex-wrap:wrap}
.detail-city{font-size:21px;font-weight:750}
.detail-meta{font-size:12px;color:var(--muted);margin-top:5px}
.forecast-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px}
.day-card{background:white;border:1px solid var(--line);
  border-radius:12px;overflow:hidden;box-shadow:var(--shadow)}
.day-summary{display:grid;grid-template-columns:1fr auto auto;
  align-items:center;gap:12px;padding:14px}
.day-date{font-weight:750;font-size:13px}
.day-week{color:var(--muted);font-size:11px;margin-top:4px}
.day-weather{display:flex;align-items:center;gap:7px;min-width:90px}
.day-weather img{width:40px;height:29px;object-fit:contain}
.day-weather span{font-size:12px}
.day-temp{text-align:right;min-width:65px}
.day-temp strong{font-size:15px}
.day-temp small{display:block;color:var(--muted);margin-top:3px}
.expand-btn{border:0;background:var(--blue-light);color:var(--blue);
  border-radius:8px;width:32px;height:32px;font-size:20px;
  line-height:1}
.day-extra{border-top:1px solid var(--line);padding:14px;
  background:#fbfcfe}
.extra-title{font-size:12px;font-weight:750;margin-bottom:12px}
.sun-row{display:flex;gap:18px;color:#718096;font-size:12px;
  margin-bottom:15px;flex-wrap:wrap}
.sun-row img{width:16px;height:16px;vertical-align:middle;margin-right:4px}
.hour-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));
  text-align:center;gap:4px;margin-bottom:14px}
.hour{background:white;border:1px solid #edf0f4;border-radius:8px;
  padding:8px 2px;min-width:0}
.hour-time{font-size:10px;color:var(--muted);margin-bottom:7px}
.hour img{width:31px;height:23px;object-fit:contain}
.hour-value{font-size:10px;margin-top:5px}
.hour-value span{display:block;margin-top:3px}
.data-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
  gap:8px}
.data-item{background:white;border:1px solid #edf0f4;border-radius:8px;
  padding:9px}
.data-label{font-size:10px;color:var(--muted);margin-bottom:5px}
.data-value{font-size:13px;font-weight:700}
.temp-chart{margin-top:14px;background:white;border:1px solid #edf0f4;
  border-radius:8px;padding:10px}
.temp-chart canvas{width:100%;height:100px;display:block}
.detail-loading{padding:30px;text-align:center;color:var(--muted)}
.empty-state{text-align:center;padding:50px 20px;color:var(--muted)}
.empty-state div{font-size:32px;margin-bottom:12px}
.modal-backdrop{position:fixed;inset:0;background:#18243866;
  display:none;align-items:center;justify-content:center;padding:15px;
  z-index:20}
.modal-backdrop.show{display:flex}
.modal{width:100%;max-width:470px;background:white;border-radius:15px;
  padding:22px;box-shadow:0 15px 60px #0002;max-height:90vh;overflow:auto}
.modal h2{font-size:17px;margin:0 0 18px}
.form-group{margin-bottom:14px}
.form-group label{display:block;font-size:12px;font-weight:650;
  margin-bottom:6px}
.form-group input{width:100%;padding:10px;border:1px solid var(--line);
  border-radius:8px;outline:none}
.form-hint{font-size:11px;color:var(--muted);margin-top:5px;line-height:1.5}
.modal-actions{display:flex;justify-content:space-between;
  gap:8px;margin-top:20px}
.modal-actions-right{display:flex;gap:8px}
.city-manager-list{max-height:300px;overflow:auto;border:1px solid var(--line);
  border-radius:9px}
.manager-item{display:flex;align-items:center;justify-content:space-between;
  padding:10px 12px;border-bottom:1px solid var(--line);gap:8px}
.manager-item:last-child{border:0}
.manager-item small{display:block;color:var(--muted);margin-top:3px}
.manager-actions{display:flex;gap:5px}
.mini-btn{border:1px solid var(--line);background:white;border-radius:6px;
  padding:6px 9px;font-size:11px}
footer{margin-top:20px;text-align:center;font-size:11px;color:#9aa5b3}
@media(max-width:650px){
  .app{padding:15px 11px}
  header{align-items:flex-start}
  .brand h1{font-size:17px}
  .brand-icon{width:36px;height:36px}
  .header-actions .btn{padding:8px 10px;font-size:12px}
  .forecast-grid{grid-template-columns:1fr}
  .search{width:145px}
  .day-summary{gap:7px;padding:11px}
  .day-weather{min-width:75px}
  .day-weather img{width:33px}
}
</style>
</head>
<body>
<div class="app">
  <header>
    <div class="brand">
      <div class="brand-icon">🌤️</div>
      <div>
        <h1>Japan Weather</h1>
        <p>日本城市 · 14 日天氣預報</p>
      </div>
    </div>
    <div class="header-actions">
      <button class="btn" id="manageBtn">⚙ 城市管理</button>
      <button class="btn btn-primary" id="addBtn">＋ 新增城市</button>
    </div>
  </header>

  <main id="main">
    <div class="toolbar">
      <div>
        <div class="section-title">多城市天氣比較</div>
        <div class="subtext" id="updateText">正在準備資料...</div>
      </div>
      <div class="toolbar-left">
        <input class="search" id="searchInput" placeholder="搜尋城市...">
        <button class="btn" id="refreshBtn">↻ 更新</button>
      </div>
    </div>
    <div id="content"></div>
  </main>

  <footer>Weather data: tenki.jp · 資料僅供參考，實際天氣以官方最新預報為準</footer>
</div>

<div class="modal-backdrop" id="cityModal">
  <div class="modal">
    <h2 id="modalTitle">新增城市</h2>
    <div class="form-group">
      <label>城市名稱</label>
      <input id="cityName" placeholder="例如：札幌">
    </div>
    <div class="form-group">
      <label>地區／備註</label>
      <input id="cityRegion" placeholder="例如：北海道">
    </div>
    <div class="form-group">
      <label>tenki.jp 預報網址</label>
      <input id="cityUrl" placeholder="https://tenki.jp/lite/forecast/.../10days.html">
      <div class="form-hint">
        請填入 tenki.jp 的 10days.html 網址。系統會從網頁擷取未來兩週的預報。
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-danger" id="deleteCityBtn" style="display:none">刪除城市</button>
      <div class="modal-actions-right">
        <button class="btn" id="cancelModalBtn">取消</button>
        <button class="btn btn-primary" id="saveCityBtn">儲存</button>
      </div>
    </div>
  </div>
</div>

<div class="modal-backdrop" id="managerModal">
  <div class="modal">
    <h2>城市管理</h2>
    <div class="form-hint" style="margin-bottom:12px">
      點選編輯可以修改城市網址。已新增的城市會保存在本機瀏覽器。
    </div>
    <div class="city-manager-list" id="managerList"></div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="managerAddBtn">＋ 新增城市</button>
      <button class="btn" id="closeManagerBtn">關閉</button>
    </div>
  </div>
</div>

<script>
// ======================================================
// 1. 後端 API 設定
// ======================================================

// 填入你的後端 API URL。
// 預期呼叫方式：GET API_ENDPOINT?url=encodeURIComponent(tenki.jp網址)
//
// 後端可以回傳：
// A. 直接回傳 HTML 字串
// B. JSON：{ "html": "<html>...</html>" }
// C. JSON：{ "content": "<html>...</html>" }
//
// 若你的 API 參數名稱不同，只需要修改 fetchWeatherHTML()。

const API_ENDPOINT = "https://newsbeiter.onrender.com/api/fetch";

// API 是否使用 ?url= 作為參數
const API_PARAM = "url";

// ======================================================
// 2. 城市初始資料
// ======================================================

const DEFAULT_CITIES = [
  {id:"kyoto",name:"京都",region:"京都府",url:"https://tenki.jp/lite/forecast/6/29/6110/26100/10days.html"},
  {id:"osaka",name:"大阪",region:"大阪府",url:"https://tenki.jp/lite/forecast/6/30/6200/27100/10days.html"},
  {id:"kobe",name:"神戶",region:"兵庫縣",url:""},
  {id:"kobe-nada",name:"神戶灘區",region:"兵庫縣",url:""},
  {id:"kix",name:"關西機場",region:"大阪府・泉佐野市",url:""},
  {id:"tokyo",name:"東京",region:"東京都",url:""},
  {id:"yokohama",name:"橫濱",region:"神奈川縣",url:""},
  {id:"kamakura",name:"鎌倉",region:"神奈川縣",url:""},
  {id:"enoshima",name:"江之島",region:"神奈川縣・藤澤市",url:""},
  {id:"hakata",name:"博多",region:"福岡縣",url:""},
  {id:"fukuoka",name:"福岡",region:"福岡縣",url:""},
  {id:"kumamoto",name:"熊本",region:"熊本縣",url:""},
  {id:"okayama",name:"岡山",region:"岡山縣",url:""},
  {id:"hiroshima",name:"廣島",region:"廣島縣",url:""},
  {id:"nagoya",name:"名古屋",region:"愛知縣",url:""},
  {id:"sapporo",name:"札幌",region:"北海道",url:""},
  {id:"sendai",name:"仙台",region:"宮城縣",url:""},
  {id:"niigata",name:"新潟",region:"新潟縣",url:""},
  {id:"kanazawa",name:"金澤",region:"石川縣",url:""},
  {id:"nagano",name:"長野",region:"長野縣",url:""},
  {id:"takayama",name:"高山",region:"岐阜縣",url:""},
  {id:"shizuoka",name:"靜岡",region:"靜岡縣",url:""},
  {id:"atami",name:"熱海",region:"靜岡縣",url:""},
  {id:"izu",name:"伊豆",region:"靜岡縣",url:""},
  {id:"kobe-arima",name:"有馬溫泉",region:"兵庫縣",url:""},
  {id:"nara",name:"奈良",region:"奈良縣",url:""},
  {id:"wakayama",name:"和歌山",region:"和歌山縣",url:""},
  {id:"tottori",name:"鳥取",region:"鳥取縣",url:""},
  {id:"matsue",name:"松江",region:"島根縣",url:""},
  {id:"takamatsu",name:"高松",region:"香川縣",url:""},
  {id:"matsuyama",name:"松山",region:"愛媛縣",url:""},
  {id:"kochi",name:"高知",region:"高知縣",url:""},
  {id:"tokushima",name:"德島",region:"德島縣",url:""},
  {id:"nagasaki",name:"長崎",region:"長崎縣",url:""},
  {id:"beppu",name:"別府",region:"大分縣",url:""},
  {id:"oita",name:"大分",region:"大分縣",url:""},
  {id:"kagoshima",name:"鹿兒島",region:"鹿兒島縣",url:""},
  {id:"naha",name:"那霸",region:"沖繩縣",url:""}
];

// ======================================================
// 3. 狀態與 localStorage
// ======================================================

const STORAGE_KEY = "japan_weather_cities_v1";
const CACHE_KEY = "japan_weather_cache_v1";
const CACHE_DURATION = 30 * 60 * 1000;

let cities = loadCities();
let weatherData = {};
let cache = loadCache();
let activeCityId = null;
let editingCityId = null;
let loadingIds = new Set();
let lastUpdate = null;

function loadCities(){
  try{
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(Array.isArray(saved) && saved.length) return saved;
  }catch(e){}
  return DEFAULT_CITIES.map(x=>({...x}));
}

function saveCities(){
  localStorage.setItem(STORAGE_KEY,JSON.stringify(cities));
}

function loadCache(){
  try{return JSON.parse(localStorage.getItem(CACHE_KEY))||{}}
  catch(e){return {}}
}

function saveCache(){
  try{localStorage.setItem(CACHE_KEY,JSON.stringify(cache))}
  catch(e){}
}

function escapeHTML(value){
  return String(value??"").replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

// ======================================================
// 4. 後端 API：取得完整網頁 HTML
// ======================================================

async function fetchWeatherHTML(url){
  if(!API_ENDPOINT || API_ENDPOINT.includes("YOUR-BACKEND")){
    throw new Error("請先設定 API_ENDPOINT 後端 API 網址。");
  }

  const apiURL = new URL(API_ENDPOINT);
  apiURL.searchParams.set(API_PARAM,url);

  const response = await fetch(apiURL.toString(),{
    method:"GET",
    headers:{"Accept":"text/html,application/json"}
  });

  if(!response.ok){
    throw new Error("後端 API 回應錯誤："+response.status);
  }

  const contentType = response.headers.get("content-type")||"";
  if(contentType.includes("application/json")){
    const json = await response.json();
    const html = json.html ?? json.content ?? json.body ?? json.data;
    if(typeof html === "string") return html;
    if(typeof html?.html === "string") return html.html;
    throw new Error("API JSON 中找不到 HTML 欄位。");
  }

  return await response.text();
}

// ======================================================
// 5. HTML 解析
// ======================================================

function textOf(parent,selector){
  return parent.querySelector(selector)?.textContent?.trim()||"";
}

function imageOf(parent,selector){
  const img=parent.querySelector(selector);
  return img?{
    src:img.getAttribute("src")||"",
    alt:img.getAttribute("alt")||img.getAttribute("title")||""
  }:null;
}

function parseNumber(value){
  const m=String(value??"").match(/-?\d+(?:\.\d+)?/);
  return m?Number(m[0]):null;
}

function extractNumbers(parent,selector){
  return [...(parent.querySelector(selector)?.querySelectorAll(":scope > span")||[])]
    .map(el=>parseNumber(el.textContent));
}

function parseDay(dd,index){
  const dateText=textOf(dd,".days");
  const week=textOf(dd,".days span");
  const weather=textOf(dd,".forecast span")||
    dd.querySelector(".forecast img")?.alt||"";
  const icon=imageOf(dd,".forecast img");

  const temps=[...dd.querySelectorAll(".temp span")]
    .map(x=>parseNumber(x.textContent));

  const details=dd.querySelector(".forecast10days-actab-content-list");

  const result={
    index,date:dateText,week,
    weather:weather||"—",
    icon:icon?.src||"",
    high:temps[0]??null,
    low:temps[1]??null,
    probability:parseNumber(textOf(dd,".prob-precip")),
    precipitation:parseNumber(textOf(dd,".precip")),
    sunrise:"—",sunset:"—",
    hours:[],
    humidity:[],
    wind:[],
    snow:[],
    temperatures:[],
    detailsAvailable:!!details
  };

  if(!details) return result;

  const detailText=details.textContent||"";
  const sunItems=details.querySelector(".sun-item");
  if(sunItems){
    const sunText=[...sunItems.querySelectorAll("p")]
      .map(p=>p.textContent.trim());
    result.sunrise=sunText.find(x=>x.includes("日の出"))?.split("｜")[1]||"—";
    result.sunset=sunText.find(x=>x.includes("日の入"))?.split("｜")[1]||"—";
  }

  const hours=[...details.querySelectorAll(".time-item span")]
    .map(x=>x.textContent.trim());

  const forecasts=[...details.querySelectorAll(".forecast-item img")]
    .map(img=>({src:img.getAttribute("src"),alt:img.alt||""}));

  const probs=extractNumbers(details,".prob-precip-item");
  const precips=extractNumbers(details,".precip-item");
  const snows=extractNumbers(details,".snow_fall-item");
  const humidity=extractNumbers(details,".humidity-item");

  const winds=[...details.querySelectorAll(".wind-item p")]
    .map(p=>({
      direction:p.querySelector("img")?.alt||"—",
      speed:parseNumber(p.querySelector("span")?.textContent)
    }));

  // 從原始 Chart.js script 讀取氣溫資料
  const scripts=[...details.querySelectorAll("script")];
  let temperatures=[];

  for(const script of scripts){
    const match=script.textContent.match(/data\s*:\s*\[([^\]]+)\]/);
    if(match){
      temperatures=match[1].split(",").map(x=>parseNumber(x)).filter(x=>x!==null);
      if(temperatures.length) break;
    }
  }

  const count=Math.max(hours.length,4);

  result.hours=Array.from({length:count},(_,i)=>({
    time:hours[i]||["00","06","12","18","24"][i]||"",
    forecast:forecasts[i]||null,
    probability:probs[i]??null,
    precipitation:precips[i]??null,
    snow:snows[i]??null,
    humidity:humidity[i]??null,
    wind:winds[i]||null,
    temperature:temperatures[i]??null
  }));

  result.humidity=humidity;
  result.wind=winds;
  result.snow=snows;
  result.temperatures=temperatures;

  return result;
}

function parseWeatherHTML(html){
  const doc=new DOMParser().parseFromString(html,"text/html");
  const lists=[...doc.querySelectorAll("dl.forecast10days-list")];

  if(!lists.length){
    throw new Error("找不到 dl.forecast10days-list，請確認 API 回傳完整網頁 HTML。");
  }

  const days=[];

  lists.forEach(list=>{
    const rows=[...list.querySelectorAll(":scope > dd.forecast10days-actab")];
    rows.forEach(dd=>{
      days.push(parseDay(dd,days.length));
    });
  });

  if(!days.length) throw new Error("找不到天氣預報資料。");

  return days.slice(0,14);
}

// ======================================================
// 6. 取得城市天氣，含快取
// ======================================================

async function loadCity(city,force=false){
  if(!city.url) throw new Error("尚未設定此城市的 tenki.jp 網址。");

  const cached=cache[city.id];
  if(!force && cached && Date.now()-cached.time<CACHE_DURATION){
    weatherData[city.id]=cached.days;
    return cached.days;
  }

  if(loadingIds.has(city.id)){
    return weatherData[city.id]||[];
  }

  loadingIds.add(city.id);
  render();

  try{
    const html=await fetchWeatherHTML(city.url);
    const days=parseWeatherHTML(html);

    weatherData[city.id]=days;
    cache[city.id]={time:Date.now(),days};
    saveCache();
    lastUpdate=new Date();

    return days;
  }finally{
    loadingIds.delete(city.id);
    render();
  }
}

async function loadAll(force=false){
  const configured=cities.filter(c=>c.url);
  if(!configured.length){
    render();
    return;
  }

  await Promise.allSettled(
    configured.map(city=>loadCity(city,force))
  );

  render();
  updateStatus();
}

// ======================================================
// 7. 多城市比較表
// ======================================================

function render(){
  if(activeCityId){
    renderCityDetail();
  }else{
    renderComparison();
  }
}

function renderComparison(){
  const keyword=document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered=cities.filter(c=>
    (c.name+" "+c.region).toLowerCase().includes(keyword)
  );

  if(!filtered.length){
    document.getElementById("content").innerHTML=
      '<div class="panel empty-state"><div>🔎</div>找不到符合的城市</div>';
    return;
  }

  const allDays=filtered.flatMap(c=>weatherData[c.id]||[]);
  const maxDays=Math.min(14,Math.max(0,...filtered.map(c=>(weatherData[c.id]||[]).length)));

  let dates=[];
  for(let i=0;i<maxDays;i++){
    dates.push(filtered.map(c=>weatherData[c.id]?.[i]?.date)
      .find(Boolean)||"第"+(i+1)+"天");
  }

  let html='<div class="panel"><div class="table-wrap"><table><thead><tr>';
  html+='<th>城市</th>';

  dates.forEach((date,i)=>{
    html+=`<th class="${i===0?'today-cell':''}">${escapeHTML(date)}</th>`;
  });

  html+='</tr></thead><tbody>';

  filtered.forEach(city=>{
    const days=weatherData[city.id]||[];
    const loading=loadingIds.has(city.id);

    html+=`<tr class="city-row" data-city="${escapeHTML(city.id)}">`;
    html+=`<td class="city-name-cell">
      <div class="city-name">${escapeHTML(city.name)}</div>
      <div class="city-pref">${escapeHTML(city.region)}</div>
    </td>`;

    if(!city.url){
      html+=`<td colspan="${Math.max(1,maxDays)}" class="empty-cell">
        尚未設定預報網址 · 點擊城市設定
      </td>`;
    }else if(loading && !days.length){
      html+=`<td colspan="${Math.max(1,maxDays)}" class="empty-cell">
        <span class="spinner"></span>載入中
      </td>`;
    }else if(!days.length){
      html+=`<td colspan="${Math.max(1,maxDays)}" class="empty-cell">
        尚無資料
      </td>`;
    }else{
      for(let i=0;i<maxDays;i++){
        const d=days[i];
        if(!d){
          html+='<td class="empty-cell">—</td>';
          continue;
        }
        html+=`<td class="weather-cell ${i===0?'today-cell':''}">
          ${d.icon?`<img class="weather-icon" src="${escapeHTML(d.icon)}" alt="">`:""}
          <div class="temp-pair">
            <span class="high">${d.high??"—"}°</span>
            <span style="color:#b5bdc8"> / </span>
            <span class="low">${d.low??"—"}°</span>
          </div>
          <div class="precip-text">☂ ${d.probability??"—"}%</div>
        </td>`;
      }
    }
    html+='</tr>';
  });

  html+='</tbody></table></div>';
  html+=`<div class="table-footer">
    共 ${filtered.length} 個城市 · 點選城市列查看詳細預報
    · ${maxDays?maxDays+" 天資料已載入":"尚未載入資料"}
  </div></div>`;

  document.getElementById("content").innerHTML=html;

  document.querySelectorAll(".city-row").forEach(row=>{
    row.addEventListener("click",()=>{
      openCity(row.dataset.city);
    });
  });
}

// ======================================================
// 8. 城市詳細預報
// ======================================================

function renderCityDetail(){
  const city=cities.find(c=>c.id===activeCityId);
  if(!city){
    activeCityId=null;
    render();
    return;
  }

  const days=weatherData[city.id]||[];
  const loading=loadingIds.has(city.id);

  let html=`<div class="detail-header">
    <div>
      <div class="detail-city">${escapeHTML(city.name)} <span style="font-size:13px;color:#8492a5;font-weight:400">${escapeHTML(city.region)}</span></div>
      <div class="detail-meta">未來 14 日天氣預報 · tenki.jp</div>
    </div>
    <div class="header-actions">
      <button class="btn" id="backBtn">← 城市比較</button>
      <button class="btn" id="editCurrentBtn">⚙ 編輯城市</button>
      <button class="btn" id="refreshCurrentBtn">↻ 更新</button>
    </div>
  </div>`;

  if(!city.url){
    html+=`<div class="panel empty-state">
      <div>🔗</div>
      <strong>尚未設定預報網址</strong>
      <p>請先設定 ${escapeHTML(city.name)} 的 tenki.jp 10days.html 網址。</p>
      <button class="btn btn-primary" id="configureBtn">設定網址</button>
    </div>`;
  }else if(loading&&!days.length){
    html+=`<div class="panel detail-loading"><span class="spinner"></span>正在取得天氣資料...</div>`;
  }else if(!days.length){
    html+=`<div class="panel empty-state">
      <div>🌥️</div>
      尚無預報資料
      <p>請檢查 API 設定及城市網址。</p>
      <button class="btn btn-primary" id="retryBtn">重新載入</button>
    </div>`;
  }else{
    html+='<div class="forecast-grid">';
    days.forEach((d,i)=>{
      html+=renderDayCard(d,city.id,i);
    });
    html+='</div>';
  }

  document.getElementById("content").innerHTML=html;

  document.getElementById("backBtn")?.addEventListener("click",()=>{
    activeCityId=null;render();
  });
  document.getElementById("editCurrentBtn")?.addEventListener("click",()=>{
    openCityEditor(city.id);
  });
  document.getElementById("refreshCurrentBtn")?.addEventListener("click",()=>{
    loadCity(city,true);
  });
  document.getElementById("configureBtn")?.addEventListener("click",()=>{
    openCityEditor(city.id);
  });
  document.getElementById("retryBtn")?.addEventListener("click",()=>{
    loadCity(city,true);
  });

  document.querySelectorAll(".expand-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const card=btn.closest(".day-card");
      const extra=card.querySelector(".day-extra");
      const open=extra.hidden;
      extra.hidden=!open;
      btn.textContent=open?"−":"+";
      if(open){
      extra.querySelectorAll(".temp-chart canvas").forEach(drawTemperatureChart);
      }
      btn.setAttribute("aria-expanded",String(open));
    });
  });

  document.querySelectorAll(".temp-chart canvas").forEach(canvas=>{
    drawTemperatureChart(canvas);
  });
}

function renderDayCard(d,cityId,index){
  const hours=d.hours||[];

  let hourHTML=hours.map(h=>`
    <div class="hour">
      <div class="hour-time">${escapeHTML(h.time)}時</div>
      ${h.forecast?.src?
        `<img src="${escapeHTML(h.forecast.src)}" alt="${escapeHTML(h.forecast.alt)}">`:
        '<div style="height:23px">—</div>'}
      <div class="hour-value">
        <span>${h.probability!=null?"☂ "+h.probability+"%":"—"}</span>
        <span>${h.precipitation!=null?h.precipitation+"mm":"—"}</span>
      </div>
    </div>`).join("");

  const windText=d.wind?.length?
    d.wind.map(w=>`${escapeHTML(w.direction)} ${w.speed??"—"}m/s`).join(" / "):"—";

  const humidityText=d.humidity?.length?
    d.humidity.map(v=>v==null?"—":v+"%").join(" / "):"—";

  const snowText=d.snow?.length?
    d.snow.map(v=>v==null?"—":v+"cm").join(" / "):"—";

  const chartId="chart-"+cityId+"-"+index;

  return `
  <article class="day-card">
    <div class="day-summary">
      <div>
        <div class="day-date">${escapeHTML(d.date||("第"+(index+1)+"天"))}</div>
        <div class="day-week">${escapeHTML(d.week||"")}</div>
      </div>
      <div class="day-weather">
        ${d.icon?`<img src="${escapeHTML(d.icon)}" alt="">`:""}
        <span>${escapeHTML(d.weather)}</span>
      </div>
      <div class="day-temp">
        <strong>
          <span class="high">${d.high??"—"}°</span>
          <span class="low">${d.low??"—"}°</span>
        </strong>
        <small>降水 ${d.probability??"—"}%</small>
      </div>
      <button class="expand-btn" aria-label="展開天氣明細" aria-expanded="false">+</button>
    </div>
    <div class="day-extra" hidden>
      <div class="extra-title">每日天氣明細</div>
      <div class="sun-row">
        <span><img src="https://static.tenki.jp/images/icon/common/svg/sunrise.svg">日出 ${escapeHTML(d.sunrise)}</span>
        <span><img src="https://static.tenki.jp/images/icon/common/svg/sunset.svg">日落 ${escapeHTML(d.sunset)}</span>
      </div>
      <div class="extra-title">時段預報</div>
      <div class="hour-grid">${hourHTML||"—"}</div>
      <div class="data-grid">
        <div class="data-item">
          <div class="data-label">🌡️ 最高／最低溫</div>
          <div class="data-value">${d.high??"—"}°C / ${d.low??"—"}°C</div>
        </div>
        <div class="data-item">
          <div class="data-label">☂ 降水機率</div>
          <div class="data-value">${d.probability??"—"}%</div>
        </div>
        <div class="data-item">
          <div class="data-label">💧 降水量</div>
          <div class="data-value">${d.precipitation??"—"} mm</div>
        </div>
        <div class="data-item">
          <div class="data-label">❄ 降雪量</div>
          <div class="data-value">${snowText}</div>
        </div>
        <div class="data-item">
          <div class="data-label">💦 濕度（時段）</div>
          <div class="data-value" style="font-size:11px">${humidityText}</div>
        </div>
        <div class="data-item">
          <div class="data-label">💨 風向／風速（時段）</div>
          <div class="data-value" style="font-size:11px">${windText}</div>
        </div>
      </div>
      ${d.temperatures.length?`
        <div class="temp-chart">
          <div class="extra-title">氣溫變化</div>
          <canvas id="${chartId}" data-values="${escapeHTML(JSON.stringify(d.temperatures))}"></canvas>
        </div>`:""}
    </div>
  </article>`;
}

// ======================================================
// 9. 氣溫圖表（原生 Canvas）
// ======================================================

function drawTemperatureChart(canvas){
  let values=[];
  try{values=JSON.parse(canvas.dataset.values||"[]")}catch(e){}
  if(!values.length)return;

  const width=canvas.clientWidth||300;
  const height=100;
  const ratio=window.devicePixelRatio||1;
  canvas.width=width*ratio;
  canvas.height=height*ratio;
  const ctx=canvas.getContext("2d");
  ctx.scale(ratio,ratio);

  const pad={left:25,right:25,top:20,bottom:20};
  const min=Math.min(...values)-2;
  const max=Math.max(...values)+2;
  const x=i=>pad.left+i*(width-pad.left-pad.right)/Math.max(1,values.length-1);
  const y=v=>pad.top+(max-v)*(height-pad.top-pad.bottom)/(max-min||1);

  ctx.strokeStyle="#edf0f4";
  ctx.lineWidth=1;
  for(let i=0;i<3;i++){
    const yy=pad.top+i*(height-pad.top-pad.bottom)/2;
    ctx.beginPath();ctx.moveTo(pad.left,yy);ctx.lineTo(width-pad.right,yy);ctx.stroke();
  }

  ctx.beginPath();
  values.forEach((v,i)=>{
    if(i===0)ctx.moveTo(x(i),y(v));
    else ctx.lineTo(x(i),y(v));
  });
  ctx.strokeStyle="#e99a80";
  ctx.lineWidth=2;
  ctx.stroke();

  values.forEach((v,i)=>{
    ctx.beginPath();ctx.arc(x(i),y(v),3,0,Math.PI*2);
    ctx.fillStyle="#e99a80";ctx.fill();
    ctx.fillStyle="#68798d";
    ctx.font="10px sans-serif";
    ctx.textAlign="center";
    ctx.fillText(v+"°",x(i),Math.max(11,y(v)-8));
  });

  ["00","06","12","18","24"].forEach((v,i)=>{
    const xx=pad.left+i*(width-pad.left-pad.right)/4;
    ctx.fillStyle="#9aa5b3";
    ctx.font="10px sans-serif";
    ctx.textAlign="center";
    ctx.fillText(v,xx,height-3);
  });
}

// ======================================================
// 10. 城市新增、編輯、刪除
// ======================================================

function openCityEditor(id=null){
  editingCityId=id;
  const city=id?cities.find(c=>c.id===id):null;

  document.getElementById("modalTitle").textContent=city?"編輯城市":"新增城市";
  document.getElementById("cityName").value=city?.name||"";
  document.getElementById("cityRegion").value=city?.region||"";
  document.getElementById("cityUrl").value=city?.url||"";
  document.getElementById("deleteCityBtn").style.display=city?"block":"none";
  document.getElementById("cityModal").classList.add("show");
}

function closeCityEditor(){
  document.getElementById("cityModal").classList.remove("show");
}

function saveCity(){
  const name=document.getElementById("cityName").value.trim();
  const region=document.getElementById("cityRegion").value.trim();
  const url=document.getElementById("cityUrl").value.trim();

  if(!name){
    alert("請輸入城市名稱。");
    return;
  }

  if(url){
    try{
      const parsed=new URL(url);
      if(!["http:","https:"].includes(parsed.protocol))throw 0;
    }catch(e){
      alert("請輸入有效的網址。");
      return;
    }
  }

  if(editingCityId){
    const city=cities.find(c=>c.id===editingCityId);
    if(city){
      city.name=name;
      city.region=region;
      if(city.url!==url){
        city.url=url;
        delete weatherData[city.id];
        delete cache[city.id];
      }
    }
  }else{
    const id="city-"+Date.now()+"-"+Math.random().toString(36).slice(2,7);
    cities.push({id,name,region,url});
  }

  saveCities();
  saveCache();
  closeCityEditor();
  render();
  updateStatus();

  if(activeCityId){
    const city=cities.find(c=>c.id===activeCityId);
    if(city?.url&&!weatherData[city.id])loadCity(city);
  }
}

function deleteCity(){
  if(!editingCityId)return;
  const city=cities.find(c=>c.id===editingCityId);
  if(!confirm(`確定刪除「${city.name}」？`))return;

  cities=cities.filter(c=>c.id!==editingCityId);
  delete weatherData[editingCityId];
  delete cache[editingCityId];
  saveCities();
  saveCache();
  closeCityEditor();

  if(activeCityId===editingCityId)activeCityId=null;
  render();
  updateStatus();
}

// ======================================================
// 11. 城市管理清單
// ======================================================

function openManager(){
  renderManager();
  document.getElementById("managerModal").classList.add("show");
}

function renderManager(){
  const list=document.getElementById("managerList");
  list.innerHTML=cities.map(city=>`
    <div class="manager-item">
      <div>
        <strong>${escapeHTML(city.name)}</strong>
        <small>${escapeHTML(city.region||"未設定地區")} · ${city.url?"已設定網址":"尚未設定網址"}</small>
      </div>
      <div class="manager-actions">
        <button class="mini-btn" data-edit="${escapeHTML(city.id)}">編輯</button>
      </div>
    </div>`).join("");

  list.querySelectorAll("[data-edit]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      document.getElementById("managerModal").classList.remove("show");
      openCityEditor(btn.dataset.edit);
    });
  });
}

// ======================================================
// 12. 狀態、事件、初始化
// ======================================================

function updateStatus(){
  const configured=cities.filter(c=>c.url).length;
  const loaded=cities.filter(c=>weatherData[c.id]?.length).length;
  document.getElementById("updateText").textContent=
    `${cities.length} 個城市 · ${configured} 個已設定網址 · ${loaded} 個已取得資料`+
    (lastUpdate?" · 更新時間 "+lastUpdate.toLocaleTimeString():"");
}

function openCity(id){
  activeCityId=id;
  render();

  const city=cities.find(c=>c.id===id);
  if(city?.url&&!weatherData[id]&&!loadingIds.has(id)){
    loadCity(city);
  }
}

document.getElementById("addBtn").addEventListener("click",()=>openCityEditor());
document.getElementById("saveCityBtn").addEventListener("click",saveCity);
document.getElementById("cancelModalBtn").addEventListener("click",closeCityEditor);
document.getElementById("deleteCityBtn").addEventListener("click",deleteCity);

document.getElementById("manageBtn").addEventListener("click",openManager);
document.getElementById("closeManagerBtn").addEventListener("click",()=>{
  document.getElementById("managerModal").classList.remove("show");
});
document.getElementById("managerAddBtn").addEventListener("click",()=>{
  document.getElementById("managerModal").classList.remove("show");
  openCityEditor();
});

document.getElementById("refreshBtn").addEventListener("click",()=>{
  loadAll(true);
});

document.getElementById("searchInput").addEventListener("input",render);

document.getElementById("cityModal").addEventListener("click",e=>{
  if(e.target.id==="cityModal")closeCityEditor();
});
document.getElementById("managerModal").addEventListener("click",e=>{
  if(e.target.id==="managerModal"){
    document.getElementById("managerModal").classList.remove("show");
  }
});

// 初始畫面：先顯示城市比較表，再非同步載入天氣
render();
updateStatus();
loadAll(false);

</script>
</body>
</html>
