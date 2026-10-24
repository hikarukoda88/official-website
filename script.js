const chapters=[...document.querySelectorAll(".chapter")],dots=[...document.querySelectorAll(".dot")];
    const current=document.getElementById("current"),meter=document.getElementById("meter");
    const select=i=>{current.textContent=String(i+1).padStart(2,"0");meter.style.setProperty("--progress",((i+1)/chapters.length*100)+"%");dots.forEach((d,n)=>d.classList.toggle("active",n===i));};
    document.getElementById("total").textContent=String(chapters.length).padStart(2,"0");
    select(0);
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)select(chapters.indexOf(e.target));}),{rootMargin:"-28% 0px -55% 0px",threshold:0});
    chapters.forEach(p=>io.observe(p));dots.forEach(d=>d.addEventListener("click",()=>document.getElementById(d.dataset.target).scrollIntoView({behavior:"smooth"})));
    document.addEventListener("keydown",e=>{if(document.body.classList.contains("modal-open")||e.composedPath().some(n=>n.id==="policy-gallery"))return;if(!["ArrowDown","PageDown","ArrowUp","PageUp"].includes(e.key))return;const active=dots.findIndex(d=>d.classList.contains("active"));const next=e.key.includes("Down")?Math.min(active+1,chapters.length-1):Math.max(active-1,0);if(next!==active){e.preventDefault();chapters[next].scrollIntoView({behavior:"smooth"});}});

// Use a light header while it is over the bright first chapter.
const heroSection=document.getElementById('top');
const siteHeader=document.querySelector('.site-head');
let headerFrame=0;
const updateHeroHeader=()=>{headerFrame=0;document.body.classList.toggle('hero-visible',heroSection.getBoundingClientRect().bottom>siteHeader.getBoundingClientRect().bottom);};
const scheduleHeroHeader=()=>{if(!headerFrame)headerFrame=requestAnimationFrame(updateHeroHeader);};
window.addEventListener('scroll',scheduleHeroHeader,{passive:true});
window.addEventListener('resize',scheduleHeroHeader);
window.addEventListener('pageshow',scheduleHeroHeader);
updateHeroHeader();
