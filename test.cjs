const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),url=require('node:url')
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'usefirst-'))
const file=path.join(tmp,'check.html')
// Exercise real on-time actions even when the suite runs before scoring launches.
const app=fs.readFileSync(path.join(__dirname,'UseFirst.html'),'utf8').replace('<script>',`<script>
window.Date=class extends Date{
 constructor(...args){super(...(args.length?args:[2028,0,10,12]))}
}
`)
const tests=`
;(async()=>{
function check(ok,label){if(!ok)throw Error(label)}
try{
 window.confirm=()=>true
 if(!sessionStorage.phase){
 check(pending.length===5,'sample')
 // Regular Chrome clamps the outer window width. Measure a real mobile viewport inside it.
 const frame=document.createElement('iframe')
 frame.style.border='0'
 frame.width='360'
 frame.height='1600'
 document.body.appendChild(frame)
 const mobile=frame.contentWindow,doc=frame.contentDocument
 const mainStorage=JSON.stringify(localStorage)
 doc.open()
 // about:blank inherits the parent origin. Give the mobile app a private store before its script runs.
 const isolated=Object.create(null)
 Object.defineProperty(mobile,'localStorage',{value:Object.assign(isolated,{
  getItem(k){return this[k]??null},setItem(k,v){this[k]=String(v)},removeItem(k){delete this[k]}
 })})
 doc.write(decodeURIComponent('${encodeURIComponent(app).replaceAll("'","%27")}'))
 doc.close()
 check(mobile.innerWidth===360,'viewport width '+mobile.innerWidth)
 for(const tab of ['History','All']){
  mobile.show(tab)
  check(doc.documentElement.scrollWidth<=mobile.innerWidth,tab+' viewport overflow')
  if(tab==='History'){
   const card=doc.querySelector('main > .score:first-child')
   check(card&&card.querySelector('dd').textContent==='0','empty history score')
   check(card.getBoundingClientRect().right<=360&&card.scrollWidth<=card.clientWidth,'score fits at 360px')
   check(card.innerText.includes("Discards never affect your score, so log them honestly."),'score guidance')
   check(card.textContent.includes('Points count from 11 Jan 2027.'),'score start note')
   mobile.partial(0,.5)
   check(doc.querySelector('.score dd').textContent==='5','half batch at 360px')
   mobile.undo()
   check(doc.querySelector('.score dd').textContent==='0','mobile score undo')
  }
  if(tab==='History'){
   // Render the actual score card without constructing 10,052 grocery cards.
   const history=Array.from({length:10052},(_,id)=>{
    const done=mobile.date(id<52?-1-7*id:0)
    return {id,done,day:done,status:'Used'}
   })
   doc.querySelector('main').innerHTML=mobile.scoreCard(history)
   const card=doc.querySelector('.score'),cells=Array.from(card.querySelectorAll('dl div'))
   check(Array.from(card.querySelectorAll('dd'),el=>el.textContent).join('|')==='100520|100000|52 weeks','large score fixture')
   check(doc.documentElement.scrollWidth<=360&&card.scrollWidth<=card.clientWidth,'large score overflow')
   const bounds=card.getBoundingClientRect()
   for(const el of card.querySelectorAll('h3,dt,dd,small')){
    const r=el.getBoundingClientRect()
    check(r.left>=bounds.left&&r.right<=bounds.right&&r.bottom<=bounds.bottom&&el.scrollWidth<=el.clientWidth,'score content bounds')
   }
   cells.forEach((cell,i)=>{
    const r=cell.getBoundingClientRect()
    check(!i||cells[i-1].getBoundingClientRect().right<=r.left,'score columns overlap')
    check(cell.firstElementChild.getBoundingClientRect().bottom<=cell.lastElementChild.getBoundingClientRect().top,'score label overlap')
    check(r.top>=card.querySelector('h3').getBoundingClientRect().bottom&&r.bottom<=card.querySelector('small').getBoundingClientRect().top,'score guidance overlap')
   })
  }
  const h=doc.querySelector('#heading'),rect=h.getBoundingClientRect()
  check(Math.abs(rect.height-parseFloat(mobile.getComputedStyle(h).lineHeight))<1,tab+' heading wraps')
  check(rect.bottom<=doc.querySelector('nav button').getBoundingClientRect().top,tab+' filters beside heading')
 }
 Object.defineProperty(mobile.navigator,'onLine',{value:true,configurable:true})
 const mealButton=()=>doc.querySelector('#summary button')
 const initial=mobile.matches(mobile.demoRows()).length
 for(const [name,qty,cost,days] of [['Carrot','1 kg',60,6],['Cheese','150 g',150,10]]){
  mobile.edit()
  const form=doc.querySelector('form')
  Object.assign(form.elements.food,{value:name})
  form.elements.qty.value=qty
  form.elements.cost.value=cost
  form.elements.day.value=mobile.date(days)
  form.requestSubmit()
  check(mealButton().textContent.includes('('+(initial+(name==='Carrot'?1:3))+')'),name+' meal count')
 }
 check(doc.querySelectorAll('main article').length===7,'seven groceries')
 check(doc.querySelector('main article:last-child .icon').textContent==='🧀','cheese icon')
 mealButton().click()
 for(const dish of ['Gajar ka halwa','Cheese toast','Carrot and cheese patties']){
  check(doc.querySelector('dialog').innerText.includes(dish),dish)
 }
 const videos=doc.querySelectorAll('dialog a.video')
 check(videos.length===initial+3,'one primary link per recipe')
 check(Array.from(videos).every(a=>a.target==='_blank'&&a.href.startsWith('https://www.youtube.com/')),'video destinations')
 check(doc.querySelector('dialog details p').textContent.length>0,'offline steps')
 check(doc.querySelector('dialog').scrollWidth<=doc.querySelector('dialog').clientWidth,'recipe overflow')
 check(doc.querySelectorAll('dialog a.search').length===videos.length-1,'secondary search links')
 check(doc.querySelector('dialog a.video[href*="results?"]').textContent==='Search YouTube for Carrot and cheese patties','patties search')
 doc.querySelector('dialog').close()
 Object.defineProperty(mobile.navigator,'onLine',{value:false})
 mealButton().click()
 check(doc.querySelectorAll('dialog details[open]').length===videos.length,'offline instructions expanded')
 check(!doc.querySelector('dialog a[href]')&&doc.querySelector('dialog').innerText.includes('Needs internet'),'offline links disabled')
 check(JSON.parse(isolated.ufSample).length===7,'mobile writes to isolated store')
 frame.remove()
 check(JSON.stringify(localStorage)===mainStorage,'mobile changed parent storage')
 check(gap('2027-01-01','2026-12-31')===1,'year')
 check(gap('2024-03-01','2024-02-28')===2,'leap')
 ideas();check(box.innerText.includes('Palak paneer'),'recipe');box.close()
 rows[0].qty='2 kg'
 const original=JSON.stringify(rows)
 ideas();$('#body button').click()
 const shares=document.querySelectorAll('[data-share]')
 check(shares.length===2&&shares[0].value==='0.5'&&shares[1].value==='1','cook defaults')
 check(JSON.stringify(rows)===original,'premature cook')
 shares[1].value='0.25'
 $('#confirmCook').click()
 check(rows[0].qty==='1 kg'&&rows[1].qty==='150 g','mixed portions')
 $('#toast button').click()
 check(JSON.stringify(rows)===original,'recipe undo')
 $('#mode').click();check(!rows.length,'isolation')
 check(document.querySelectorAll('#summary button').length===1&&$('#summary button').textContent==='Add groceries','empty kitchen action')
 $('#summary button').click()
 check(box.open&&!!$('form'),'add groceries opens form')
 const f=$('form')
 f.elements.food.value='Amul paneer'
 f.elements.food.oninput()
 check(f.elements.day.value===date(3),'multi-word suggestion')
 f.elements.food.value='aloo'
 f.elements.food.oninput()
 check(f.elements.day.value===date(14),'suggested date')
 f.elements.day.value=date(3)
 f.elements.day.oninput()
 f.elements.food.value='Rice'
 f.elements.food.oninput()
 check(f.elements.day.value===date(3),'manual date')
 f.elements.food.value='Rice'
 f.elements.qty.value='1 kg'
 f.elements.cost.value='80'
 f.requestSubmit()
 check(pending.length===1,'add')
 check($('#summary button').textContent==='Meal ideas','single item label')
 $('#summary button').click()
 check(box.innerText.includes('No pair matched'),'unmatched hint')
 box.close()
 edit()
 const second=$('form')
 second.elements.food.value='Chawal'
 second.elements.qty.value='2 kg'
 second.elements.cost.value='120'
 let warning=''
 window.confirm=message=>{warning=message;return false}
 second.requestSubmit()
 check(warning.includes('Rice (1 kg, use by')&&rows.length===1,'duplicate')
 box.close()
 window.confirm=()=>true
 sessionStorage.phase='reload'
 location.reload()
 }else{
 check(!demo&&rows[0].name==='Rice','reload')

 $('main .actions button:nth-child(3)').click()
 $('[data-part="0.5"]').click()
 check(rows.length===2&&pending[0].cost===40&&pending[0].qty==='0.5 kg','partial')
 $('#toast button').click()
 check(rows.length===1&&rows[0].cost===80,'undo')
 $('main .actions button:last-child').click()
 $('[data-reason="0"]').click()
 check(rows[0].reason==='Spoiled','reason')
 let exported
 download=json=>{exported=JSON.parse(json);return true}
 exportBackup()
 check(validBackup(exported)&&exported.ufOwn[0].reason==='Spoiled'&&exported.ufSample.length===5,'backup')
 show('History')
 check(totals(rows,'Discarded')===80&&$('main').innerText.includes('80'),'discard')
 mark(0);check(totals(rows,'Discarded')===0&&pending.length===1,'restore')
 mark(0,1);check(totals(rows,'Used')===80,'used')
 const fileStub={text:async()=>JSON.stringify(exported)}
 window.confirm=()=>false
 await importBackup(fileStub)
 check(rows[0].status==='Used','cancel import')
 window.confirm=()=>true
 await importBackup(fileStub)
 check(rows[0].reason==='Spoiled'&&rows[0].status==='Discarded','import')
 await importBackup({text:async()=>JSON.stringify({version:1,ufSample:[],ufOwn:[{name:'Rice',qty:'1 kg',cost:80,status:'Used',day:'2027-01-10',done:'2027-01-10'}]})})
 show('History')
 check($('.score dd').textContent==='0'&&$('article').innerText.includes('Rice'),'pilot history retained without points')
 const legacy={version:1,ufSample:[],ufOwn:[{name:'Rice',day:date(),done:date(),status:'Used',qty:'1 kg',cost:80}]}
 await importBackup({text:async()=>JSON.stringify(legacy)})
 show('History')
 check($('.score dd').textContent==='10'&&rows[0].portion===1,'old backup score')
 $('article button').click()
 check($('.score dd').textContent==='0','restore recalculates score')
 show('All')
 $('article button').click()
 check($('#hint').textContent==='Bought more? Use Add item instead.','edit guidance')
 $('#remove').click()
 show('History')
 check(!rows.length&&$('.score dd').textContent==='0','delete after restore')
 await importBackup({text:async()=>JSON.stringify(legacy)})
 mark(0)
 partial(0,.25)
 mark(0,1)
 const roundTrip=backupJSON()
 await importBackup({text:async()=>roundTrip})
 show('History')
 check(rows.length===2&&rows.every(x=>x.batchId===rows[0].id)&&$('.score dd').textContent==='10','batch identity after import')
 document.body.innerHTML='<output>PASS</output>'
 }
}catch(e){document.body.innerHTML='<output>'+e.message+'</output>'}
})()
`
fs.writeFileSync(file,app.replace('</script>',()=>tests+'</script>'))
// Prefer the standalone Chrome Headless Shell when installed on Windows.
const cache=path.join(process.env.LOCALAPPDATA||os.homedir(),'ms-playwright')
const shell=fs.existsSync(cache)&&fs.readdirSync(cache).filter(n=>n.startsWith('chromium_headless_shell-'))
 .sort().reverse().map(n=>path.join(cache,n,'chrome-headless-shell-win64','chrome-headless-shell.exe')).find(p=>fs.existsSync(p))
const browser=process.env.CHROME || (process.platform==='win32'
 ? shell || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
 : 'google-chrome')
const run=cp.spawnSync(browser,['--headless','--window-size=900,900',...(/headless[-_]shell/i.test(browser)?['--single-process']:[]),'--dump-dom','--disable-gpu-compositing','--enable-logging=stderr','--no-default-browser-check','--disable-gpu','--no-proxy-server','--in-process-gpu','--disable-extensions','--disable-background-networking','--no-first-run','--user-data-dir='+tmp,url.pathToFileURL(file).href],{encoding:'utf8',timeout:15000,windowsHide:true})
const result=run.stdout?.match(/<output>([^<]+)<\/output>/)?.[1]
console.log(result||run.error?.message||run.stdout?.slice(-400)||run.stderr?.slice(-800))
if(run.status!==0||result!=='PASS')process.exitCode=1
fs.rmSync(tmp,{recursive:true,force:true,maxRetries:3})
