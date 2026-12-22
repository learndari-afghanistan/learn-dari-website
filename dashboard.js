/* Learn Dari Dashboard — Designed, developed, and completed by Mustafa Mehri (مصطفی مهری) */
(() => {
"use strict";
const $=s=>document.querySelector(s);
const WORDS=[["خانه","House"],["کتاب","Book"],["قلم","Pen"],["آب","Water"],["نان","Bread"],["غذا","Food"],["چای","Tea"],["دوست","Friend"],["مادر","Mother"],["پدر","Father"],["برادر","Brother"],["خواهر","Sister"],["استاد","Teacher"],["شاگرد","Student"],["مکتب","School"],["شهر","City"],["روز","Day"],["شب","Night"],["خوب","Good"],["کلان","Big"]];
const STAGE_KEY="learndari_book1_stage_v1",STAR_KEY="learndari_starred_words_v1",TASK_KEY="learndari_dashboard_tasks_v1",NAME_KEY="learndari_profile_name";
const safeRead=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key));return v??fallback}catch{return fallback}};
const safeWrite=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(e){console.warn("Dashboard storage unavailable",e)}};
const stageData=safeRead(STAGE_KEY,{});
const unit=stageData&&stageData[0]&&typeof stageData[0]==="object"?stageData[0]:{current:0,done:[],wordIndex:0,itemIndex:0,examPassed:false};
const done=Array.isArray(unit.done)?unit.done.filter(n=>Number.isInteger(n)&&n>=0&&n<=8):[];
const current=Number.isInteger(unit.current)&&unit.current>=0&&unit.current<=8?unit.current:0;
const wordsDone=done.includes(0)?20:Math.max(0,Math.min(20,Number(unit.wordIndex)||0));
const starred=safeRead(STAR_KEY,[]);
const tasks=safeRead(TASK_KEY,{});
const setText=(selector,value)=>{const el=$(selector);if(el)el.textContent=value};
function progress(){
 const pct=Math.round(done.length/9*100);
 $("#progressRing").style.setProperty("--progress",String(pct));
 setText("#progressPercent",pct+"%");
 setText("#completedTerms",String(wordsDone));
 setText("#remainingTerms",String(20-wordsDone));
 setText("#starredCount",String(Array.isArray(starred)?starred.length:0));
 setText("#recentProgress",done.length+" / 9 sections");
 $("#recentProgressBar").style.width=pct+"%";
 $("#book1Bar").style.width=pct+"%";
 setText("#book1Progress",done.length+" / 9 sections");
 setText("#book1Status",unit.examPassed?"Completed":done.length?"In progress":"Start learning");
 $("#book1Status").className="status-badge "+(unit.examPassed?"complete-status":"current-status");
}
function updateContinueLinks(){
 const url="book-1-a1.html?unit=1&continue=1";
 $("#continueStudy").href=url;
 document.querySelectorAll('a[href^="book-1-a1.html"]').forEach(a=>{if(a.id!=="continueStudy"&&!a.classList.contains("classic-book-link")&&!a.classList.contains("book-test-link")&&!a.href.includes("stage=7"))a.href=url});
}
function calendar(){
 const now=new Date(),year=now.getFullYear(),month=now.getMonth();
 setText("#calendarMonth",now.toLocaleDateString(activeLanguage==="fa"?"fa-AF":"en",{month:"long",year:"numeric"}));
 const first=new Date(year,month,1),start=(first.getDay()+6)%7,total=new Date(year,month+1,0).getDate(),prevTotal=new Date(year,month,0).getDate();
 const days=[];
 for(let i=0;i<start;i++)days.push({n:prevTotal-start+i+1,other:true});
 for(let n=1;n<=total;n++)days.push({n,other:false,today:n===now.getDate()});
 while(days.length%7)days.push({n:days.length-start-total+1,other:true});
 $("#calendarDays").innerHTML=days.map(d=>'<span class="'+(d.other?"other-month ":"")+(d.today?"today":"")+'" '+(d.today?'aria-current="date"':'')+'>'+d.n+'</span>').join("");
}
function activity(){
 const labels=activeLanguage==="fa"?["د","س","چ","پ","ج","ش","ی"]:["M","T","W","T","F","S","S"];
 const vals=Array.from({length:7},(_,i)=>({w:[24,38,30,55,42,70,62][i],r:[12,20,16,30,24,44,35][i],p:[8,14,10,19,16,28,22][i]}));
 if(done.length){const today=new Date().getDay(),slot=(today+6)%7;vals[slot]={w:Math.min(100,30+done.filter(x=>x===0||x===1).length*12),r:Math.min(100,20+done.filter(x=>x===2).length*20),p:Math.min(100,15+done.filter(x=>x>=3).length*12)}}
 $("#activityChart").innerHTML=vals.map((v,i)=>'<div class="day-bars" aria-label="'+labels[i]+' activity"><i style="height:'+v.w+'%"></i><i style="height:'+v.r+'%"></i><i style="height:'+v.p+'%"></i><small>'+labels[i]+'</small></div>').join("");
}
function starredWords(){
 const list=$("#starredList");
 list.innerHTML=WORDS.map(([dari,en])=>'<label class="starred-word"><input type="checkbox" value="'+dari+'" '+(starred.includes(dari)?"checked":"")+'><span lang="fa" dir="rtl">'+dari+'</span><small>'+en+'</small></label>').join("");
 list.querySelectorAll("input").forEach(input=>input.addEventListener("change",()=>{
  const selected=[...list.querySelectorAll("input:checked")].map(x=>x.value);
  safeWrite(STAR_KEY,selected);setText("#starredCount",String(selected.length));
 }));
}
function taskSetup(){
 document.querySelectorAll("[data-task]").forEach(box=>{box.checked=!!tasks[box.dataset.task];box.addEventListener("change",()=>{
  tasks[box.dataset.task]=box.checked;safeWrite(TASK_KEY,tasks);taskCount();
 })});
 taskCount();
}
function taskCount(){const boxes=[...document.querySelectorAll("[data-task]")];setText("#taskCount",boxes.filter(x=>x.checked).length+"/"+boxes.length)}
function courses(){
 const sampleIds=["prep-1","alpha-1","letter-1"];
 const book0Done=sampleIds.filter(id=>{const val=safeRead("learndari-progress-"+id,[]);return Array.isArray(val)&&val.includes(8)}).length;
 const pct=Math.round(book0Done/sampleIds.length*100);
 $("#book0Bar").style.width=pct+"%";setText("#book0Progress",book0Done+" / "+sampleIds.length+" sample lessons");
 setText("#book0Status",book0Done===sampleIds.length?"Completed":book0Done?"In progress":"Start learning");
}
function filters(){
 const tabs=[...document.querySelectorAll(".filter-tab")],rows=[...document.querySelectorAll("[data-course]")];
 tabs.forEach(tab=>tab.addEventListener("click",()=>{
  tabs.forEach(t=>t.classList.toggle("active",t===tab));
  const f=tab.dataset.filter;
  rows.forEach(row=>{
   const completed=row.dataset.course==="book1"?!!unit.examPassed:false;
   row.hidden=f==="completed"?!completed:f==="current"?completed:false;
  });
  setText("#courseTotal",activeLanguage==="fa"?rows.filter(r=>!r.hidden).length.toLocaleString("fa-AF")+" کتاب":rows.filter(r=>!r.hidden).length+" courses");
 }));
}
function profile(){
 const input=$("#learnerName"),saved=localStorage.getItem(NAME_KEY)||"Mustafa Mehri";
 input.value=saved;setText("#welcomeName",saved==="Mustafa Mehri"?"!":", "+saved+"!");
 setText("#profileRole",saved==="Mustafa Mehri"?"Owner · Free Plan":"Learner · Free Plan");
 input.addEventListener("change",()=>{const name=input.value.trim()||"Learner";input.value=name;try{localStorage.setItem(NAME_KEY,name)}catch{}setText("#welcomeName",", "+name+"!");setText("#profileRole",activeLanguage==="fa"?(name==="Mustafa Mehri"?"مالک · طرح رایگان":"زبان‌آموز · طرح رایگان"):(name==="Mustafa Mehri"?"Owner · Free Plan":"Learner · Free Plan"))});
}
function mobileMenu(){
 const sidebar=$("#sidebar"),scrim=$("#mobileScrim"),button=$("#mobileMenu");
 const close=()=>{sidebar.classList.remove("open");scrim.classList.remove("show");button.setAttribute("aria-expanded","false")};
 button.addEventListener("click",()=>{const open=!sidebar.classList.contains("open");sidebar.classList.toggle("open",open);scrim.classList.toggle("show",open);button.setAttribute("aria-expanded",String(open))});
 scrim.addEventListener("click",close);
 sidebar.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
}

const LANGUAGE_KEY="learndari_dashboard_language_v1";
let activeLanguage="en";
const DARI={
"MENU":"فهرست","Dashboard":"داشبورد","Units / Library":"درس‌ها / کتابخانه","Books / Courses":"کتاب‌ها / درس‌ها","Book test":"امتحان کتاب","Main website":"صفحهٔ اصلی","Practice":"تمرین","SETTINGS":"تنظیمات","Settings":"تنظیمات","Help center":"مرکز راهنما",
"START FROM THE BEGINNING":"از آغاز شروع کنید","Book 0: Dari Literacy & Pre-A1":"کتاب صفر: سواد دری و پیش از A1","Learn the Dari alphabet, letter sounds and first reading skills step by step.":"الفبای دری، صداهای حروف و مهارت‌های نخست خواندن را گام‌به‌گام بیاموزید.","Open Book 0":"باز کردن کتاب صفر",
"Welcome back":"خوش آمدید","Continue learning Afghan Dari step by step":"یادگیری دری افغانستان را گام‌به‌گام ادامه دهید","Language":"زبان","Owner · Free Plan":"مالک · طرح رایگان","Learner · Free Plan":"زبان‌آموز · طرح رایگان",
"AFGHAN DARI · LANGUAGE & LITERACY":"دری افغانستان · زبان و سوادآموزی","Learn Dari. Connect with Afghanistan.":"دری بیاموزید؛ با افغانستان پیوند بگیرید.","A structured learning space for English-speaking beginners, Afghan learners and the diaspora. Study Dari script, pronunciation, vocabulary, reading, writing and culture step by step.":"یک فضای آموزشی منظم برای نوآموزان انگلیسی‌زبان، زبان‌آموزان افغان و افغان‌های دور از وطن. خط دری، تلفظ، واژگان، خواندن، نوشتن و فرهنگ را گام‌به‌گام بیاموزید.","Explore the books ↓":"کتاب‌ها را ببینید ↓","Open classic Book 1 page →":"باز کردن صفحهٔ اصلی کتاب اول →",
"PICK UP WHERE YOU LEFT OFF":"از همان‌جا که مانده‌اید ادامه دهید","Recently Studied":"اخیراً مطالعه‌شده","Unit 1 · A1":"یونیت ۱ · A1","Basic Vocabulary & Everyday Life · واژگان پایه و زندگی روزمره":"واژگان پایه و زندگی روزمره","Build your first everyday Dari vocabulary and practise simple sentences.":"نخستین واژگان روزمرهٔ دری را بیاموزید و جمله‌های ساده تمرین کنید.","Continue Study":"ادامهٔ مطالعه",
"KEEP YOUR MOMENTUM":"پیوستگی یادگیری را حفظ کنید","Let's Practise":"بیایید تمرین کنیم","progress":"پیشرفت","Completed":"تکمیل‌شده","Terms remaining":"واژه‌های باقی‌مانده","Study the starred terms":"واژه‌های نشان‌دار را مطالعه کنید","Focus on terms you starred.":"روی واژه‌هایی تمرکز کنید که نشان‌دار کرده‌اید.","Star Unit 1 words":"واژه‌های یونیت ۱ را نشان‌دار کنید","Study selected terms →":"مطالعهٔ واژه‌های انتخاب‌شده →","Restart Flashcards":"آغاز دوبارهٔ کارت‌های آموزشی","Study all 20 terms from the beginning.":"هر ۲۰ واژه را از آغاز مطالعه کنید.","Close starred words":"بستن واژه‌های نشان‌دار",
"YOUR STUDY SCHEDULE":"برنامهٔ مطالعهٔ شما","Calendar":"تقویم","Today":"امروز","YOUR CONSISTENCY":"پیوستگی شما","Activity":"فعالیت","Words":"واژه‌ها","Reading":"خواندن",
"YOUR NEXT STEPS":"گام‌های بعدی شما","Tasks":"وظایف","Complete Unit 1 Reading Text":"متن خواندنی یونیت ۱ را تکمیل کنید","Review 20 Unit 1 words":"۲۰ واژهٔ یونیت ۱ را مرور کنید","Take Lesson Exam":"در امتحان درس اشتراک کنید",
"YOUR LEARNING PATH":"مسیر یادگیری شما","My Courses":"کتاب‌ها / درس‌های من","Keep track of your books and learning progress.":"کتاب‌ها و پیشرفت آموزشی خود را دنبال کنید.","View Book 0":"دیدن کتاب صفر","All":"همه","Current":"جاری","Completed":"تکمیل‌شده","2 courses":"۲ کتاب",
"Course / Book name":"نام کورس / کتاب","Progress":"پیشرفت","Level":"سطح","Status":"وضعیت","Book 1: Dari A1":"کتاب اول: دری A1","Unit 1: Basic Vocabulary & Everyday Life · واژگان پایه و زندگی روزمره":"یونیت ۱: واژگان پایه و زندگی روزمره","Beginner · A1":"مبتدی · A1","In progress":"در حال یادگیری","Start learning":"شروع یادگیری","Grade 1 · 58 curriculum lessons · 3 sample lessons":"صنف اول · ۵۸ درس در نصاب · ۳ درس نمونه",
"Dari Book 1 (A1) & Book 0 (Pre-A1)":"کتاب اول دری (A1) و کتاب صفر (پیش از A1)","· Dari Book 1 (A1) & Book 0 (Pre-A1)":"· کتاب اول دری (A1) و کتاب صفر (پیش از A1)","Pre-A1":"پیش از A1","Book 1 lesson":"درس کتاب اول","This website was designed, built and completed by Mustafa Mehri.":"این وب‌سایت توسط مصطفی مهری طراحی، ساخته و تکمیل شده است.",
"Select language":"زبان را انتخاب کنید","Your profile name":"نام نمایشی شما","Open menu":"باز کردن فهرست","Weekly activity chart":"نمودار فعالیت هفتگی","Filter courses":"فلتر کردن کتاب‌ها",
"Mo":"د","Tu":"س","We":"چ","Th":"پ","Fr":"ج","Sa":"ش","Su":"ی"
};
const ENGLISH=Object.fromEntries(Object.entries(DARI).map(([english,dari])=>[dari,english]));
function applyLanguage(language,save=true){
 activeLanguage=language==="fa"?"fa":"en";
 const dari=activeLanguage==="fa";
 document.documentElement.lang=dari?"fa-AF":"en";
 document.documentElement.dir=dari?"rtl":"ltr";
 document.body.classList.toggle("dari-ui",dari);
 document.title=dari?"داشبورد — لرن دری":"Dashboard — Learn Dari by Mustafa Mehri";
 const selector=$("#languageSelect");
 if(selector)selector.value=activeLanguage;
 const languageLabel=document.querySelector("[data-language-label]");
 if(languageLabel)languageLabel.textContent=dari?"زبان":"Language";
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  const original=node.nodeValue,trimmed=original.trim();
  if(!trimmed)continue;
  const translated=dari?DARI[trimmed]:ENGLISH[trimmed];
  if(translated){
   const leading=(original.match(/^\s*/)||[""])[0];
   const trailing=(original.match(/\s*$/)||[""])[0];
   node.nodeValue=leading+(dari?translated:trimmed)+trailing;
  }
 }
 const aria={
 languageSelect:["Select language","زبان را انتخاب کنید"],
 learnerName:["Your profile name","نام نمایشی شما"],
 mobileMenu:["Open menu","باز کردن فهرست"],
 activityChart:["Weekly activity chart","نمودار فعالیت هفتگی"],
 closeStarred:["Close starred words","بستن واژه‌های نشان‌دار"]
 };
 Object.keys(aria).forEach(id=>{const el=document.getElementById(id);if(el)el.setAttribute("aria-label",aria[id][dari?1:0])});
 const now=new Date();
 setText("#calendarMonth",now.toLocaleDateString(dari?"fa-AF":"en",{month:"long",year:"numeric"}));
 const weekdays=dari?["د","س","چ","پ","ج","ش","ی"]:["Mo","Tu","We","Th","Fr","Sa","Su"];
 document.querySelectorAll(".calendar-weekdays span").forEach((el,i)=>el.textContent=weekdays[i]);
 const todayLabel=document.querySelector(".calendar-footer");
 if(todayLabel)todayLabel.lastChild.textContent=dari?" امروز":" Today";
 const chartLabels=dari?["د","س","چ","پ","ج","ش","ی"]:["M","T","W","T","F","S","S"];
 document.querySelectorAll(".day-bars small").forEach((el,i)=>el.textContent=chartLabels[i]);
 const sideNav=document.querySelector(".side-nav");if(sideNav)sideNav.setAttribute("aria-label",dari?"فهرست داشبورد":"Dashboard navigation");
 const overview=document.querySelector(".dashboard-grid");if(overview)overview.setAttribute("aria-label",dari?"نمای کلی یادگیری":"Learning overview");
 const filterGroup=document.querySelector(".filter-tabs");if(filterGroup)filterGroup.setAttribute("aria-label",dari?"فلتر کردن کتاب‌ها":"Filter courses");
 if(selector)selector.title=dari?"زبان را انتخاب کنید":"Select language";
 const chart=$("#activityChart");
 if(chart)chart.setAttribute("aria-label",dari?"نمودار فعالیت هفتگی":"Weekly activity chart");
 const progressLabel=document.querySelector(".progress-ring small");
 if(progressLabel)progressLabel.textContent=dari?"پیشرفت":"progress";
 const toAsciiDigits=value=>value.replace(/[۰-۹]/g,digit=>"۰۱۲۳۴۵۶۷۸۹".indexOf(digit));
 [["#recentProgress","sections","بخش"],["#book1Progress","sections","بخش"],["#book0Progress","sample lessons","درس نمونه"]].forEach(([selector,enLabel,faLabel])=>{const el=$(selector);if(!el)return;const match=toAsciiDigits(el.textContent).match(/(\d+)\s*\/\s*(\d+)/);if(match)el.textContent=dari?Number(match[1]).toLocaleString("fa-AF")+" / "+Number(match[2]).toLocaleString("fa-AF")+" "+faLabel:match[1]+" / "+match[2]+" "+enLabel;});
 const courseTotal=$("#courseTotal");
 if(courseTotal){const visibleCourses=[...document.querySelectorAll("[data-course]")].filter(row=>!row.hidden).length;courseTotal.textContent=dari?visibleCourses.toLocaleString("fa-AF")+" کتاب":visibleCourses+" courses";}
 const profileRole=$("#profileRole");
 if(profileRole){const name=$("#learnerName").value;profileRole.textContent=dari?(name==="Mustafa Mehri"?"مالک · طرح رایگان":"زبان‌آموز · طرح رایگان"):(name==="Mustafa Mehri"?"Owner · Free Plan":"Learner · Free Plan");}
 if(save){try{localStorage.setItem(LANGUAGE_KEY,activeLanguage)}catch(e){console.warn("Could not save dashboard language",e)}}
}
function language(){
 let saved="en";
 try{saved=localStorage.getItem(LANGUAGE_KEY)||"en"}catch(e){console.warn("Could not read dashboard language",e)}
 applyLanguage(saved,false);
 const selector=$("#languageSelect");
 if(selector)selector.addEventListener("change",event=>applyLanguage(event.target.value,true));
}

function init(){
 progress();updateContinueLinks();calendar();activity();starredWords();taskSetup();courses();filters();profile();mobileMenu();language();applyLanguage(activeLanguage,false);
 $("#starredToggle").addEventListener("click",()=>{$("#starredEditor").hidden=!$("#starredEditor").hidden});
 $("#closeStarred").addEventListener("click",()=>{$("#starredEditor").hidden=true});
 $("#studyStarred").addEventListener("click",event=>{const selected=safeRead(STAR_KEY,[]);if(!selected.length){event.preventDefault();$("#starredEditor").hidden=false;$("#starredEditor").scrollIntoView({behavior:"smooth",block:"nearest"});}});
 $("#restartFlashcards").addEventListener("click",()=>{location.href="book-1-a1.html?unit=1&stage=0&restart=1"});
}
document.addEventListener("DOMContentLoaded",init);
})();