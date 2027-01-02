const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pad=n=>('0'+n).slice(-2)
const projects=[
 ["Arabic RAG Studio", "Applied AI", "Python · FastAPI · Qwen · FAISS · BM25", "Finding answers in Arabic documents", "A question can use different words from the passage that answers it. The system combines keyword matches with passages that are similar in meaning.", "I contributed to the Arabic RAG platform, including its retrieval and generation workflow. The team built tools for exploring the knowledge base and evaluating answers.", "The platform supports local CPU inference and a remote GPU. This lets us compare the same workflow across two environments.", "المشروع بيجمع البحث بالكلمات والبحث بالمعنى عشان يلاقي فقرات مناسبة للسؤال. أحمد شارك في تطوير المنصة، وبتدعم التشغيل المحلي أو على GPU بعيد."],
 ["Engineering Agent Harness", "Agentic AI", "Python · Git · Agentic AI · REST APIs", "Keeping agent work reviewable", "When coding agents work at the same time, their edits can overlap. A reviewer also needs to see what changed before approving the next step.", "I built a workflow that gives each agent an isolated Git worktree, checks evidence and pauses for decisions that need approval.", "The public edition includes an offline command-line tool. The original also has a local dashboard and an API.", "أحمد بنى أداة بتنظّم شغل وكلاء البرمجة. كل وكيل بيشتغل في مساحة Git منفصلة، وفيه مراجعة للنتائج وموافقات قبل الخطوات اللي محتاجاها."],
 ["Smart Garden IoT", "Connected devices", "ESP32 · Laravel · C++ · REST APIs · Docker", "From sensor to dashboard", "Monitoring a garden remotely means getting device readings, alerts and configuration into one place.", "I worked on the web dashboard and telemetry APIs for an ESP32 monitoring project. The interface brings the device’s readings and settings together.", "The web tools support device management, alerts and remote configuration.", "أحمد شارك في Smart Garden واشتغل على الداشبورد والـAPIs اللي بتعرض قراءات جهاز ESP32 والتنبيهات وبتسمح بتغيير الإعدادات عن بُعد."],
 ["Crop Disease Detection System", "Computer vision", "Python · YOLOv8 · OpenCV · Streamlit", "Spotting signs of disease", "The project explores how a vision model can locate visible signs of crop disease in images.", "I prepared the dataset, trained and fine-tuned a YOLOv8 model, and evaluated its predictions.", "I built an interactive Streamlit interface for testing the model on images and viewing its predictions.", "أحمد جهّز البيانات ودرّب وقيّم نموذج YOLOv8 لاكتشاف علامات أمراض المحاصيل في الصور، وعمل واجهة لتجربة النموذج."],
 ["Educational Library System", "Web applications", "PHP · Laravel · MySQL · Blade", "Who can read, publish or manage a book?", "A library needs to distinguish browsing the catalogue from reading a file or publishing a new book.", "I built the catalogue, PDF uploads, search, filters and administration tools in Laravel. I separated author actions from administrator actions.", "Guests can browse titles. Registered readers have access to PDFs, authors can manage their own books, and administrators manage accounts and categories.", "مكتبة تعليمية لإدارة الكتب وملفات PDF، بصلاحيات مختلفة للزوار والقراء والمؤلفين والإدارة."],
 ["AI-Based Phishing URL Detection", "Security research", "Python · PyTorch · Neural networks", "Can the address itself flag a suspicious link?", "I explored what a classifier can learn from a URL string without opening the destination.", "I extracted structural and lexical features and compared two neural network training configurations on a held-out split.", "The experiment compares model behaviour on a labelled dataset. An individual prediction cannot establish whether a site is safe.", "تجربة بتقارن نموذجين لتصنيف الروابط من خصائص العنوان نفسه باستخدام بايثون وPyTorch."],
 ["Network Intrusion Detection", "Security research", "Python · TensorFlow · Keras", "Classifying patterns in recorded traffic", "A single score can hide which traffic categories a classifier confuses. I wanted to compare individual classes as well as overall performance.", "I worked with recorded CIC-IDS 2017 flows and compared two training runs of a multilayer perceptron using Adam and SGD.", "The offline experiment covers one benign category and fourteen attack categories. The confusion matrix shows where the classifier mixes them up.", "تجربة على بيانات حركة شبكة مسجلة، بتقارن أداء التدريب وبتحلل أخطاء التصنيف في ١٥ فئة."],
 ["Teacher Management Center", "Live platform", "PHP · Laravel · MySQL · REST APIs · Git · Linux", "Running a teaching operation from one system", "Teachers and their assistants need attendance, schedules, grades and payments in one place, along with a clear view of each student.", "I founded TMC and built it for two private teaching operations serving about 5,500–6,000 students. I handle requirements, design, development, testing, deployment and maintenance.", "It covers QR attendance, scheduling, grades, payments and progress reports.", "أحمد أسّس TMC وبناه لإدارة الحضور بالـQR والمواعيد والدرجات والمدفوعات ومتابعة الطلاب."]
]
const summaries=[
 "Find relevant passages in Arabic documents and use them to answer questions.",
 "A workspace for coding agents, with isolated tasks and human approval.",
 "An ESP32 sends sensor readings to a dashboard for remote monitoring.",
 "A computer vision model locates signs of disease in crop images.",
 "A searchable PDF library with separate tools for readers, authors and administrators.",
 "Comparing two neural network configurations using features extracted from URL text.",
 "An offline comparison of how two training methods classify recorded network traffic.",
 "A live system for QR attendance, scheduling, grades, payments and student progress."
]
const titles=[
 "Arabic<em>RAG Studio</em>",
 "Engineering<em>Agent Harness</em>",
 "Smart<em>Garden IoT</em>",
 "Crop Disease<em>Detection System</em>",
 "Educational<em>Library System</em>",
 "AI-Based Phishing<em>URL Detection</em>",
 "Network Intrusion<em>Detection</em>",
 "Teacher<em>Management Center</em>"
]
const flows=[
 [["Search", "BM25 looks for matching terms while FAISS retrieves passages with similar meanings."], ["Combine", "Reciprocal rank fusion combines both lists. The top five passages go to Qwen with the question."], ["Answer", "The model receives the selected context alongside the original question and generates a response."]],
 [["Isolate", "Each coding agent gets a separate Git worktree. Agents can edit files in parallel without overwriting another working directory."], ["Review", "The workflow checks evidence for the task so the reviewer can see what changed and how it was verified."], ["Approve", "Work pauses at a review point. A human checks the evidence and decides whether to proceed."]],
 [["Sense", "The ESP32 captures readings from the garden."], ["Transmit", "The device sends its readings to a telemetry API."], ["Monitor", "The dashboard presents readings and alerts and lets the user change device settings remotely."]],
 [["Prepare", "Labeled examples are prepared for training and evaluation."], ["Train", "A YOLOv8 model learns to localise visible signs of crop disease. Its predictions are evaluated and the model is fine-tuned."], ["Inspect", "The Streamlit interface accepts an image and displays the model’s predictions."]],
 [["Discover", "Browse by category or search for a title."], ["Read", "Reader permissions determine access to the PDF."], ["Publish", "Authors manage their own uploads and administrators handle author requests."]],
 [["Prepare", "Start with labelled URL strings."], ["Represent", "Convert text and structural characteristics into numerical features."], ["Evaluate", "Compare the two classifiers on held-out examples."]],
 [["Prepare", "Preprocess labelled network traffic from CIC-IDS 2017."], ["Compare", "Train with Adam and SGD on the same classification task."], ["Evaluate", "Review per-class performance using the confusion matrix."]],
 [["Check in", "Assistants scan a student’s QR code to record attendance."], ["Record", "Schedules, grades and payments are kept in the same system."], ["Follow up", "Reports bring those records together so teachers can follow each student’s progress."]]
]
const marks=[
 ["Retrieval", "Answer"],
 ["Isolated worktrees", "Human approval"],
 ["Sensors", "Dashboard"],
 ["Detection", "Results"],
 ["Book catalogue", "Reader access"],
 ["URL features", "Classification"],
 ["Network flows", "Evaluation"],
 ["QR check-in", "Student progress"]
]
const ids=[
 "arabic-rag",
 "agent-harness",
 "smart-garden",
 "crop-detection",
 "library",
 "phishing",
 "network-security",
 "tmc"
]
const repos=[
 "arabic-rag-studio",
 "engineering-agent-harness",
 "smart-garden-iot",
 "crop-disease-detection",
 "educational-library",
 "phishing-url-detection",
 "network-intrusion-detection",
 ""
]
const roles=[
 "Team contributor",
 "Developer",
 "Dashboard & API contributor",
 "Model development",
 "Developer",
 "ML research",
 "ML research",
 "Founder & Software Engineer"
]
const categories=[
 "AI",
 "AI",
 "IoT",
 "AI",
 "Software",
 "Security",
 "Security",
 "Software"
]
const insight=[
 "In a team evaluation of 200 questions over 3,500 passages, hybrid search returned the target passage in the top five for 78.5% of questions. Dense search alone reached 36.5%. This measures retrieval, not the accuracy of generated answers.",
 "The public version uses simulated roles and synthetic Git projects. You can rehearse a review without connecting agent accounts or sharing a real repository.",
 "A device can buffer readings while offline. When it reconnects, client reading IDs help the server recognise duplicates.",
 "The command line and Streamlit interface support image inference. Running a trained model requires its weights and an input image.",
 "A guest can discover a book without receiving the same file permissions as a signed-in reader.",
 "The project treats the dataset’s “bad” label as the positive class. A new dataset needs the same label convention before its results can be compared.",
 "The repository includes the experiment code. Reproducing the runs requires the CIC-IDS 2017 data separately.",
 "Teachers and assistants use TMC in daily work. Role-based access separates what each person can do, and database transactions help keep related records consistent."
]
const results={
 5:{head:["Test metric","LR 0.001","LR 0.01"],rows:[["F1","0.880","0.868"],["Precision","0.882","0.940"],["Recall","0.879","0.806"],["ROC-AUC","0.972","0.967"]],note:"The lower learning rate caught more phishing links. The higher one raised fewer false alarms. These figures come from one random split, so performance on new domains is untested."},
 6:{head:["Test metric","Adam","SGD"],rows:[["Accuracy","95.1%","93.2%"],["Weighted F1","0.961","0.946"]],note:"Adam scored higher overall, but its macro F1 is about 0.55. Common traffic is classified well, while several rare attack types are not."}
}
const featured=[7,1,0], artCells=[2,1,3,5,6,7,8,0], sceneIds=[1,2,3,5,6,7,8,0]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let selected=featured[0],detail=-1,progress=0,mobile=false
let requestPaint=()=>{}
const stage=$('#stage'),project=$('#case'),ui=$('#workUI'),face=$('#face')
const clamp=t=>Math.min(1,Math.max(0,t)),smooth=t=>clamp(t)**2*(3-2*clamp(t))
function showWork(i){
 selected=i;$('#short').textContent=summaries[i]
 $$('.node').forEach((n,j)=>n.classList.toggle('on',featured[j]===i))
 requestPaint()
}
function navigate(hash){
 if(location.hash!==hash)history.pushState(null,'',hash)
 route(true)
}
function openProject(i){navigate('#project/'+ids[i])}
featured.forEach((i,j)=>{
 let e=document.createElement('button');e.className='node';e.innerHTML='<span>'+projects[i][0]+'</span>';e.style.setProperty('--c',['#12ceff','#b857ff','#d3deff'][j]);e.onpointerenter=()=>showWork(i);e.onfocus=()=>showWork(i);e.onclick=()=>openProject(i);$('#nodes').append(e)
})
const order=[7,0,1,2,3,4,5,6]
const external=i=>repos[i]?'<a class="repo" href="https://github.com/elgiar22/'+repos[i]+'" target="_blank" rel="noopener" aria-label="View '+projects[i][0]+' on GitHub">GitHub</a>':''
const imageFor=i=>{let n=artCells[i];return '<div class="artwork" aria-hidden="true"><div style="background-position:'+(n%3)*50+'% '+Math.floor(n/3)*50+'%"></div></div>'}
const chips=['All','AI','Software','IoT','Security']
let lastCard=null,oldY=0
function filter(name){
 $$('#filters button').forEach(el=>el.setAttribute('aria-pressed',el.textContent===name))
 $$('#works article').forEach(el=>el.hidden=name!=='All'&&name!==el.dataset.kind)
}
for(const name of chips){
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>filter(name);$('#filters').append(b)
}
for(const i of order){
 const p=projects[i],card=document.createElement('article')
 card.dataset.kind=categories[i]
 card.innerHTML='<a class="piece" href="#project/'+ids[i]+'">'+imageFor(i)+'<div class="medium">'+p[1]+'</div><h3>'+p[0]+'</h3><p>'+summaries[i]+'</p></a><div class="pair"><a href="#project/'+ids[i]+'">Case study</a>'+external(i)+'</div>'
 $('#works').append(card)
}
filter('All')
// The gallery and venture thumbnail share one sprite. Fetch it only when needed.
function loadArtwork(){
 document.body.classList.add('art-ready')
}
if('IntersectionObserver' in window){
 const artObserver=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){
   loadArtwork()
   artObserver.disconnect()
  }
 },{rootMargin:'400px 0px'})
 for(const section of $$('#works,.ventureArt'))artObserver.observe(section)
}else loadArtwork()

function resultsFor(i){
 const r=results[i];if(!r)return ''
 return '<div class="results"><h4>Results</h4><table><thead><tr>'+r.head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+r.rows.map(([k,...v])=>'<tr><th scope="row">'+k+'</th>'+v.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table><p>'+r.note+'</p></div>'
}
function renderStudy(i){
 const p=projects[i]
 $('#study').innerHTML='<div class="studyLead">'+imageFor(i)+'<div><div class="medium">'+roles[i]+'</div><h3>'+p[3]+'</h3><p>'+p[4]+'</p><p>'+p[5]+'</p>'+external(i)+'</div></div><h3>How it works</h3><div class="phases">'+flows[i].map(([k,v])=>'<div><h4>'+k+'</h4><p>'+v+'</p></div>').join('')+'</div><div class="takeaway"><h4>In practice</h4><p>'+insight[i]+'</p></div>'+resultsFor(i)+'<div class="socials"><a class="cta" href="#projects">All projects</a><a class="ghost" href="#contact">Discuss a project</a></div>'
}
function brief(){
 const g=$('#goal')
 if(!g.value.trim()){$('#notice').textContent='Add a few words about the project first.';g.focus();return ''}
 return 'Hi Ahmed, I’d like to discuss '+$('#kind').value+'.\n\n'+g.value.trim()
}
$('#mail').onclick=()=>{
 const msg=brief();if(!msg)return
 location.href='mailto:ahmedwaelgiar@gmail.com?subject='+encodeURIComponent('Project: '+$('#kind').value)+'&body='+encodeURIComponent(msg)
 $('#notice').textContent='If your email app didn’t open, use Copy brief instead.'
}
$('#copy').onclick=async()=>{
 const n=$('#notice'),msg=brief();if(!msg)return
 try{await navigator.clipboard.writeText(msg);n.textContent='Copied. Paste it into an email, LinkedIn or Facebook message.'}
 catch{const t=document.createElement('textarea');t.readOnly=true;t.value=msg;n.replaceChildren('Copy the draft below.',t);t.focus();t.select()}
}
$('#goal').oninput=$('#kind').onchange=()=>$('#notice').textContent='Nothing is sent automatically.'

showWork(selected)
const modals=$$('dialog')
modals.forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}})
$('#all').onclick=()=>navigate('#projects')
$('#explore').onclick=()=>openProject(selected)
$('#back').onclick=()=>navigate('#projects')
function setCase(i){
 $('.casecopy h2').innerHTML=titles[i]
 $('.casecopy p').textContent=i===1?'Coding agents work in separate Git worktrees. You review the evidence and approve the next step.':summaries[i]
 $('#stack').textContent=projects[i][2]
 $('#caseLabels').innerHTML=marks[i].map((m,k)=>'<div class="callout '+(k?'end':'')+'"><span>'+m+'</span></div>').join('')
 renderStudy(i);project.scrollTop=0
}
$('#workflow').onclick=()=>project.scrollTo({top:$('#study').offsetTop,behavior:reduced.matches?'instant':'smooth'})
const competencies=[
 ['Programming languages','Python · PHP · JavaScript · SQL · C · C++ · Java · Bash',1],
 ['Software engineering','Laravel · FastAPI · Blade · MySQL · REST APIs · MVC · OOP · System design · HTML · CSS · Bootstrap',4],
 ['AI & machine learning','PyTorch · YOLOv8 · OpenCV · Roboflow · Streamlit · Deep learning · Neural networks · Computer vision · Model training & evaluation',3],
 ['Generative & agentic AI','LLMs · RAG · FAISS · BM25 · Agent orchestration · AI engineering workflows',0],
 ['Cybersecurity','Web penetration testing · OWASP Top 10 · API security · Business logic testing · Vulnerability assessment',-1],
 ['Security tools','Burp Suite · SQLmap · FFUF · Nuclei · Nmap · Wireshark · Metasploit · Frida · Objection · JADX · Ghidra · Apktool',-1],
 ['Infrastructure & deployment','Linux · Docker · Nginx · VPS hosting · SSH · Git · GitHub · Production deployment',-2],
 ['IoT & embedded systems','ESP32 · Arduino · PlatformIO · Sensor integration · IoT monitoring',2]
]
$('#skillsPanel').innerHTML=competencies.map(([title,tags,id])=>{
 const [url,label]=id===-1?['#training','Security Meter Academy']:id===-2?['#project/tmc','Teacher Management Center']:['#project/'+ids[id],projects[id][0]]
 return '<article><h3>'+title+'</h3><p>'+tags+'</p><a href="'+url+'">'+label+'</a></article>'
}).join('')
function showArea(hash){
 let slug=['#training','#skills'].includes(hash)?hash:'#experience'
 for (let key of ['#career','#trainingPanel','#skillsPanel'])$(key).hidden=key!==(slug==='#experience'?'#career':slug+'Panel')
 $$('.areas a').forEach(a=>a.setAttribute('aria-current',a.hash===slug?'page':'false'))
}
const menu=$('#menu')
function toggleMenu(on){menu.setAttribute('aria-expanded',on?'true':'false');$('header').classList.toggle('open',on);menu.textContent=on?'Close':'Menu'}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))toggleMenu(false)})

function route(animate=false){
 toggleMenu(false)
 let hash=location.hash||'#home'
 let i=hash.startsWith('#project/')?ids.indexOf(hash.slice(9)):-1
 const wasOpen=detail!==-1
 if(i>=0&&!wasOpen){
   lastCard=scrollY>=$('#projects').offsetTop-100&&scrollY<$('#ventures').offsetTop
   oldY=scrollY
 }
 detail=i;project.hidden=i<0;document.body.classList.toggle('showing',i>=0);$('main').inert=i>=0
 if(i>=0){
 loadArtwork();setCase(i);if(featured.includes(i))showWork(i)
 if(!reduced.matches&&animate)project.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'scale(1)'}],{duration:620,easing:'cubic-bezier(.16,.68,.23,1)'})
 $('#back').focus({preventScroll:true})
 }else{
 if(['#skills','#training','#experience'].includes(hash)){showArea(hash);hash='#experience'}
 const dest=['#home','#work','#contact','#about','#projects','#ventures','#experience','#services'].includes(hash)?$(hash):$('#home')
 window.scrollTo({top:wasOpen&&lastCard&&hash==='#projects'?oldY:dest.getBoundingClientRect().top+scrollY,behavior:animate&&!reduced.matches&&!wasOpen?'smooth':'instant'})
 }
 layout();lastProgress=-1;lastSection=null;scrollState()
}
const portraitImage=face.querySelector('img')
function loadPortrait(){
 if(portraitImage.hasAttribute('src'))return
 portraitImage.src=portraitImage.dataset.src
 face.classList.add('loaded')
}
const introLayers=$$('.intro,#role,#scroll'),intro=$('.intro'),scrollLink=$('#scroll'),depth=$('#depth')
const navLinks=$$('nav a'),sections=['contact','services','about','experience','ventures','projects'].map(id=>$('#'+id))
let lastProgress=-1,lastSection,scrollFrame=0,lastUpdate=0
function queueScroll(){
 if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll)
}
function scrollState(){
 if(scrollFrame)cancelAnimationFrame(scrollFrame)
 scrollFrame=0
 updateScroll(performance.now(),true)
}
function updateScroll(now,snap=false){
 scrollFrame=0
 const y=scrollY,H=stage.offsetHeight,target=clamp(y/H)
 // Only the visual transition eases. Scrolling, focus and anchor navigation stay native.
 let t=target
 if(!snap&&!reduced.matches&&lastProgress>=0&&y<1.15*H&&Math.abs(target-lastProgress)<.55){
  const dt=Math.min(32,Math.max(1,now-lastUpdate))
  t=lastProgress+(target-lastProgress)*(1-Math.exp(-dt/38))
  if(Math.abs(target-t)<.001)t=target
  else queueScroll()
 }
 lastUpdate=now
 const section=detail<0&&y>=H?sections.find(el=>y>el.offsetTop-H*.45):null
 const active=detail>=0?'#work':section?'#'+section.id:t>.54?'#work':'#home'
 if(detail<0&&y<H*1.5)loadPortrait()
 if(active!==lastSection){
  lastSection=active
  document.body.classList.toggle('reading',!!section||detail>=0)
  navLinks.forEach(a=>a.classList.toggle('active',a.hash===active))
 }
 if(lastProgress===t)return
 lastProgress=t
 progress=reduced.matches?(t>.48?1:0):smooth(t)
 const op=1-smooth(t*2.6),work=smooth((t-.56)/.36)
 for(const el of introLayers)el.style.opacity=op
 if(intro.inert!==(t>.3))scrollLink.inert=intro.inert=t>.3
 ui.style.opacity=work
 if(ui.inert!==(work<.48))ui.inert=work<.48
 face.style.opacity=1-smooth(t*1.65)
 depth.style.opacity=smooth(t*1.42)
 requestPaint()
}
function layout(){
 mobile=(innerWidth<=760||innerWidth/innerHeight<=.834)&&!(innerHeight<=560&&innerWidth>innerHeight)
 $$('.node').forEach((e,i)=>place(e,centres()[i]))
 $$('.callout').forEach((e,i)=>place(e,cubes()[i?3:1]))
}
function place(e,p){e.style.left=p[0]*100+'%';e.style.top=p[1]*100+'%'}
function centres(){return mobile?[[.39,.32],[.797,.21],[.67,.42]]:[[.58,.52],[.83,.28],[.77,.765]]}
function cubes(){return mobile?[[.62,.402],[.42,.312],[.65,.24],[.89,.207]]:[[.705,.64],[.628,.447],[.767,.292],[.931,.267]]}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();navigate(a.hash)}})
window.addEventListener('scroll',queueScroll,{passive:true})
window.addEventListener('resize',()=>{layout();lastProgress=-1;scrollState()})
window.addEventListener('popstate',()=>{modals.forEach(d=>d.close());route(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&detail>=0&&!document.querySelector('dialog[open]'))navigate('#work')})
history.scrollRestoration='manual'
function go(n){if(typeof n==='string')navigate(n);else navigate(({24:'#training',25:'#skills',17:'#contact',16:'#services',3:'#about',4:'#experience'})[n]||'#projects')}
const dialog=$('#assistant'),input=$('input'),chat=$('#chat')
$('#ask').onclick=()=>{dialog.showModal();if(!mobile)input.focus()}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
function say(t,cls=''){const p=document.createElement('p');p.dir='auto';p.className=cls;p.textContent=t;chat.append(p)}
function tidy(s){return s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^a-z0-9\u0621-\u064a]+/g,' ').trim()}
const keys=[
 /\brag\b|arabic|faiss|bm25|qwen|documents?|retrieval|gpu|ملفات|مستند|عربي|الراج|بحث/,
 /agents?|harness|worktree|وكلاء|وكيل|ايجنت|اجنت|هارنس/,
 /garden|iot|esp32|sensor|حديق|حساس|اردوينو|انترنت الاشياء/,
 /crop|disease|plant|yolo|opencv|vision|leaf|امراض|مرض|محصول|نبات|محاصيل|رؤيه/,
 /library|pdf|مكتبه|الكتب/,
 /phishing|url|تصيد|روابط/,
 /intrusion|network traffic|مرور الشبكه|تسلل/
]
function answer(q){
 const ar=/[\u0600-\u06ff]/.test(q),s=tidy(q),choose=(a,b)=>ar?a:b
 const jumpTo=(n,name)=>{const btn=document.createElement('button');btn.textContent=choose('عرض ','View ')+name;btn.onclick=()=>{dialog.close();go(n)};chat.append(btn)}
 const tell=(n,t,name)=>{say(t);go(n);jumpTo(n,name)}
 const list=matchesList=>{const title=choose('دي المشاريع الأقرب لسؤالك. اختار مشروع عشان تشوف تفاصيله.','Here are the closest matches. Pick a project to read more.');say(title);go(1);matchesList.forEach(i=>jumpTo('#project/'+ids[i],projects[i][0]))}
 let matches=keys.map((k,i)=>k.test(s)?i:-1).filter(i=>i>=0)
 if(/\bcv\b|resume|résumé|سيره ذاتيه|سي في/.test(s)){
  say(choose('دي السيرة الذاتية لأحمد بصيغة PDF.','Here’s Ahmed’s two-page CV.'))
  const link=document.createElement('a');link.href='Ahmed_Wael_El-Giar_CV.pdf';link.download='';link.textContent=choose('تحميل السيرة الذاتية','Download CV');chat.append(link)
 }
 else if(/ml ?ops|ام ال اوبس|current (role|job)|where does .*work|بيشتغل فين/.test(s))tell(4,choose('أحمد شغال مهندس برمجيات في MLOps MENA.','Ahmed is a Software Engineer at MLOps MENA.'),choose('الخبرات','experience'))
 else if(/tmc|matboo|ventures?|founder|entrepreneur|students?|teacher|attendance|مدرس|طلاب|حضور|مطبوع|رياده/.test(s))tell('#ventures',choose('أحمد أسّس TMC لإدارة شغل المدرسين، وبيطوّر Matboo3 لخدمات الطباعة، وده لسه في مرحلة ما قبل الإطلاق.','Ahmed founded TMC for two teaching operations serving about 5,500–6,000 students. Matboo3, his printing marketplace, is in development.'),choose('ريادة الأعمال','ventures')),jumpTo('#project/tmc','TMC')
 else if(/ieee|icpc|mentor|workshop|قياد|تدريس|ورش/.test(s))tell('#experience',choose('أحمد بيقدم ورش أمن سيبراني في IEEE BUA، وكان Webmaster هناك وMentor في ICPC BUA.','Ahmed teaches cybersecurity workshops at IEEE BUA. He also served as webmaster and mentored students at ICPC BUA.'),choose('الخبرات','experience'))
 else if(/price|cost|\brate\b|budget|سعر|تكلف|بكام|اسعار|فلوس|مده/.test(s))tell(17,choose('مفيش تسعير أو مدة ثابتة في البورتفوليو. ابعت تفاصيل المطلوب لأحمد بالإيميل أو على لينكدإن.','The portfolio has no fixed rates or delivery times. Share your scope with Ahmed by email or on LinkedIn.'),choose('التواصل','contact'))
 else if(/contact|reach|e ?mail|facebook|فيس|linkedin|github|hire|اتواصل|تواصل|اكلم|لينكد|جي[تث] ?هاب|ايميل/.test(s))tell(17,choose('تقدر تبعت لأحمد إيميل أو رسالة على Facebook أو LinkedIn وتشوف شغله على GitHub.','Email Ahmed, message him on Facebook or LinkedIn, or explore his work on GitHub.'),choose('التواصل','contact'))
 else if(matches.length>1)list(matches)
 else if(matches.length){let i=matches[0],p=projects[i];tell('#project/'+ids[i],ar?p[7]+'\n'+p[2]:p[5]+' '+p[6]+' '+p[2],p[0])}
 else if(/ai\b|machine learning|ذكاء|الذكاء|ذكاء اصطناعي|تعلم الي/.test(s))list([0,1,3])
 else if(/secur|pentest|اختراق|امان|الامن|سيبراني/.test(s))tell(16,choose('أحمد اتدرّب على اختبار اختراق تطبيقات الويب في Security Meter Academy، وبيقدّم تقييمات أمنية بتصريح ونطاق متفق عليه.','Ahmed trained in web application penetration testing at Security Meter Academy and offers authorised web assessments within an agreed scope.'),choose('الخدمات','services'))
 else if(/service|offer|build|business|automat|خدم|شرك|اعمل مشروع|ابدا|سيستم|اتمت/.test(s))tell(16,choose('أحمد بيقدم أنظمة مخصصة، أتمتة وذكاء اصطناعي، تقييم أمان تطبيقات الويب ولوحات متابعة للأجهزة.','Ahmed offers custom software, AI automation, web application security assessments and IoT dashboards.'),choose('الخدمات','services'))
 else if(/training|diploma|certificat|تدريب|دبلوم|شهاد/.test(s))tell(24,choose('أحمد اتدرّب في Security Meter Academy لأكتر من ٨٠ ساعة، ودرس تطوير الباك إند في Route وتعلم الآلة في مبادرة EME التابعة لـITIDA.','Ahmed completed 80+ hours of practical training with Security Meter Academy, a backend diploma at Route Academy and machine learning training with EME at ITIDA.'),choose('التدريبات','training'))
 else if(/skills|مهار/.test(s))tell(25,choose('مهارات أحمد تشمل الذكاء الاصطناعي والبرمجة الخلفية وأمن التطبيقات وإنترنت الأشياء. هتلاقي مثال لكل مجال.','Ahmed works with AI agents, retrieval, backend systems, security, vision and IoT. Each skill links to a relevant example.'),choose('المهارات','skills'))
 else if(/experience|internship|خبر/.test(s))tell(4,choose('أحمد مهندس برمجيات في MLOps MENA ومؤسس TMC. اتدرّب في Huma-volve وSecurity Meter Academy.','Ahmed is a Software Engineer at MLOps MENA and founded TMC. He completed internships at Huma-volve and Security Meter Academy.'),choose('الخبرات','experience'))
 else if(/about|who|profile|education|احمد|مين|جامع|دراس/.test(s))tell(3,choose('أحمد الجيار مهندس برمجيات في MLOps MENA ومطوّر ذكاء اصطناعي ومختبر اختراق. بيدرس الذكاء الاصطناعي وإدارة البيانات في جامعة بدر بأسيوط، وأسّس TMC.','Ahmed El-Giar is a software engineer at MLOps MENA, AI developer, penetration tester and founder of TMC. He studies AI and Data Management at Badr University in Assiut.'),choose('الملف الشخصي','profile'))
 else if(/project|index|work|book|مشاريع|مشروع|فهرس|شغل|اعمال/.test(s))tell(1,choose('هتلاقي التمن مشاريع في معرض المشاريع. اختار اسم المشروع لفتح تفاصيله.','Browse eight projects and filter by field in the project gallery.'),choose('المشاريع','projects'))
 else {say(choose('مش لاقي إجابة واضحة في البورتفوليو. جرّب اسم مشروع أو اسأل عن الخدمات أو التواصل.','I couldn’t match that to this portfolio. Try a project name, services or contact details.'));jumpTo(1,choose('المشاريع','projects'))}
}
function submit(q){if(!q.trim())return;say(q.trim(),'mine');input.value='';answer(q);chat.scrollTop=chat.scrollHeight}
$('form').onsubmit=e=>{e.preventDefault();submit(input.value)}
$$('#ideas button').forEach(b=>b.onclick=()=>submit(b.textContent))
showArea(location.hash)
route()
