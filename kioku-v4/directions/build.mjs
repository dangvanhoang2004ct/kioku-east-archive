import {cpSync,readFileSync,writeFileSync} from 'node:fs'
const html=readFileSync('dist/index.html','utf8')
const start=html.indexOf('<section class="hero')
const end=html.indexOf('<section class="kx-w',start)
if(start<0||end<0)throw Error('Check home template')
const dragon=html.slice(start,end)
const pieces=[
 ['luffy-gear-5','Luffy, Gear 5','One Piece','one-piece'],
 ['bakugo-lunge','Katsuki Bakugo','My Hero Academia','my-hero-academia'],
 ['ai-hoshino','Ai Hoshino','Oshi no Ko','oshi-no-ko'],
 ['yamato','Yamato','One Piece','one-piece'],
 ['kozuki-oden','Kozuki Oden','One Piece','one-piece']
]
const photo=(id,name)=>`<img src="./assets/img/v2i-photos/${id}.jpg" alt="${name}">`
const all='<a class="go" href="./pieces.html">View all 44 pieces <span>↗</span></a>'
const sea=`<div class="tide"><h1>Anime figure archive</h1>${all}</div>
<div class="shelf kx-w">${[0,3,4,2].map(i=>{const [id,name]=pieces[i];return `<a href="./piece-${id}.html">${photo(id,name)}${name}</a>`}).join('')}</div>`
const show=`<section class="show" aria-label="Figure spotlight">${[0,2,1].map((n,i)=>{
 const [id,name,series,slug]=pieces[n]
 return `<article ${i?'hidden':''}><div><a href="./anime-${slug}.html">${series}</a><h1>${name}</h1><a class="go" href="./piece-${id}.html">View figure <span>↗</span></a></div>${photo(id,name)}</article>`
}).join('')}<div class="switch"><button aria-label="Previous figure">←</button><output>01 / 03</output><button aria-label="Next figure">→</button></div></section>
<script>
const slides=[...document.querySelectorAll('.show article')]
let active=0
document.querySelectorAll('.switch button').forEach((button,i)=>button.onclick=()=>{
 slides[active].hidden=true
 active=(active+(i?1:2))%3
 slides[active].hidden=false
 document.querySelector('.switch output').textContent='0'+(active+1)+' / 03 — '+slides[active].querySelector('h1').textContent
})
</script>`
const gallery=`<section class="gallery kx-w"><div><h1>Figure index</h1>${all}</div><div class="panels">${[3,1,2].map(i=>{
 const [id,name,series,slug]=pieces[i]
 return `<a href="./anime-${slug}.html">${photo(id,name)}<strong>${series} ↗</strong></a>`
}).join('')}</div></section>`
for(const [key,content] of Object.entries({a:dragon+sea,b:show,c:gallery})){
 const dir='../previews/'+key
 cpSync('dist',dir,{recursive:true})
 cpSync('directions/home.css',dir+'/home.css')
 const page=(html.slice(0,start)+content+html.slice(end))
 .replace('</head>','<meta name="robots" content="noindex"><link rel="stylesheet" href="./home.css"></head>')
 .replace('class="home"',`class="home ${key}"`)
 .replace('<h1 id="home-intro-title">Browse by anime</h1>','<h2 id="home-intro-title">Browse by anime</h2>')
 .replace('</main>',(key==='a'?'':dragon)+'</main>')
 writeFileSync(dir+'/index.html',page)
}
writeFileSync('../previews/_headers',readFileSync('dist/_headers','utf8').trimEnd()+'\n  X-Robots-Tag: noindex\n')
writeFileSync('../previews/index.html',`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>KIOKU Preview</title><style>body{font:20px system-ui;background:#15182a;color:white;margin:10vw}a{display:block;color:#ced8ff;padding:24px 0;border-top:1px solid #ffffff40}</style><h1>KIOKU</h1><a href="./a/">A · Rồng 3D</a><a href="./b/">B · Tiêu điểm figure</a><a href="./c/">C · Chọn theo anime</a></html>`)
