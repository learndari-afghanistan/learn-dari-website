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
 setText("#calendarMonth",now.toLocaleDateString("en",{month:"long",year:"numeric"}));
 const first=new Date(year,month,1),start=(first.getDay()+6)%7,total=new Date(year,month+1,0).getDate(),prevTotal=new Date(year,month,0).getDate();
 const days=[];
 for(let i=0;i<start;i++)days.push({n:prevTotal-start+i+1,other:true});
 for(let n=1;n<=total;n++)days.push({n,other:false,today:n===now.getDate()});
 while(days.length%7)days.push({n:days.length-start-total+1,other:true});
 $("#calendarDays").innerHTML=days.map(d=>'<span class="'+(d.other?"other-month ":"")+(d.today?"today":"")+'" '+(d.today?'aria-current="date"':'')+'>'+d.n+'</span>').join("");
}
function activity(){
 const labels=["M","T","W","T","F","S","S"];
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
  setText("#courseTotal",rows.filter(r=>!r.hidden).length+" courses");
 }));
}
function profile(){
 const input=$("#learnerName"),saved=localStorage.getItem(NAME_KEY)||"Mustafa Mehri";
 input.value=saved;setText("#welcomeName",saved==="Mustafa Mehri"?"!":", "+saved+"!");
 setText("#profileRole",saved==="Mustafa Mehri"?"Owner · Free Plan":"Learner · Free Plan");
 input.addEventListener("change",()=>{const name=input.value.trim()||"Learner";input.value=name;try{localStorage.setItem(NAME_KEY,name)}catch{}setText("#welcomeName",", "+name+"!");setText("#profileRole",name==="Mustafa Mehri"?"Owner · Free Plan":"Learner · Free Plan")});
}
function mobileMenu(){
 const sidebar=$("#sidebar"),scrim=$("#mobileScrim"),button=$("#mobileMenu");
 const close=()=>{sidebar.classList.remove("open");scrim.classList.remove("show");button.setAttribute("aria-expanded","false")};
 button.addEventListener("click",()=>{const open=!sidebar.classList.contains("open");sidebar.classList.toggle("open",open);scrim.classList.toggle("show",open);button.setAttribute("aria-expanded",String(open))});
 scrim.addEventListener("click",close);
 sidebar.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
}
function language(){
 $("#languageSelect").addEventListener("change",e=>{
  document.documentElement.lang=e.target.value==="fa"?"fa":"en";
  document.body.classList.toggle("dari-ui",e.target.value==="fa");
 });
}
function init(){
 progress();updateContinueLinks();calendar();activity();starredWords();taskSetup();courses();filters();profile();mobileMenu();language();
 $("#starredToggle").addEventListener("click",()=>{$("#starredEditor").hidden=!$("#starredEditor").hidden});
 $("#closeStarred").addEventListener("click",()=>{$("#starredEditor").hidden=true});
 $("#studyStarred").addEventListener("click",event=>{const selected=safeRead(STAR_KEY,[]);if(!selected.length){event.preventDefault();$("#starredEditor").hidden=false;$("#starredEditor").scrollIntoView({behavior:"smooth",block:"nearest"});}});
 $("#restartFlashcards").addEventListener("click",()=>{location.href="book-1-a1.html?unit=1&stage=0&restart=1"});
}
document.addEventListener("DOMContentLoaded",init);
})();