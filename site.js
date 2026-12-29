// 최신 설치 파일을 찾아 단추에 걸고(못 찾으면 배포 페이지 그대로), 윈도가 아니면 주소 복사 단추를 보임
const R=document.documentElement,all=q=>document.querySelectorAll(q);R.classList.add('js');
if(!/Windows/i.test(navigator.userAgent))R.classList.add('no-win');
fetch('https://api.github.com/repos/GIMU-tech/gimu-messenger/releases/latest').then(r=>r.ok?r.json():Promise.reject()).then(d=>{const f=d.assets.find(a=>/-windows-setup\.exe$/.test(a.name));if(!f)return;for(const e of all('[data-get]'))e.href=f.browser_download_url;for(const e of all('[data-ver]'))e.textContent=d.tag_name.replace(/^v/,'')}).catch(()=>{});
const toast=document.querySelector('.toast');let t=0;
for(const b of all('[data-copy]'))b.onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0])}catch{return}toast.hidden=false;clearTimeout(t);t=setTimeout(()=>toast.hidden=true,1800)};
/* 짧은 이름은 사람마다 달라야 해서 숫자를 뽑음 */{const b=document.querySelector('[data-text^=mymsg]');b.dataset.text=b.previousElementSibling.textContent='mymsg'+(1000+Math.floor(Math.random()*9000))}
for(const b of all('[data-text]')){let n=0;b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.text)}catch{return}b.textContent='복사됨';clearTimeout(n);n=setTimeout(()=>b.textContent='복사',1500)}}
const top_=document.querySelector('.top'),edge=()=>top_.classList.toggle('on',scrollY>8);addEventListener('scroll',edge,{passive:true});edge();
const rise=all('.say,.see,.night h2,.trio,.more h2,.more dl>div,.safe h2,.safe li,.start ol>li,.fill,.last .wrap');
if('IntersectionObserver'in window){const o=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});for(const e of rise){e.classList.add('rise');o.observe(e)}}
