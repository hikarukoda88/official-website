'use client';
import { useEffect, useState } from 'react';
import Slogan from '@/components/slogan';
import Opening from '@/components/opening';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from '@/components/ui/sheet';
const nav=[['#message','政治活動への想い'],['#profile','プロフィール'],['#vision','大切にしたいこと'],['#journal','活動の記録']];
function Motion(){
 const pathname='/';
 useEffect(()=>{
  const root=document.documentElement, reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const nodes=Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  let observer:IntersectionObserver|undefined, frame=0;
  const setup=()=>{observer?.disconnect();root.dataset.motion=reduce.matches?'reduced':'ready';if(reduce.matches){nodes.forEach(n=>n.classList.add('is-visible'));return;}observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer?.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -20px 0px'});nodes.forEach(n=>observer?.observe(n));};
  const update=()=>{frame=0;const top=window.scrollY, total=root.scrollHeight-window.innerHeight;root.style.setProperty('--reading-progress',String(total>0?Math.min(top/total,1):0));root.style.setProperty('--hero-drift','0px');};
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
  setup();update();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);reduce.addEventListener('change',setup);
  return()=>{observer?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll);reduce.removeEventListener('change',setup);};
 },[pathname]);return <div className="reading-progress" aria-hidden="true"/>;
}
export default function SiteChrome({children}:{children:React.ReactNode}){
 const [open,setOpen]=useState(false);const path='/';
 useEffect(()=>setOpen(false),[path]);
 useEffect(()=>{const revealTarget=()=>{const target=document.getElementById(window.location.hash.slice(1));if(target instanceof HTMLDetailsElement){target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}};revealTarget();window.addEventListener('hashchange',revealTarget);return()=>window.removeEventListener('hashchange',revealTarget);},[]);
 return <><Opening/><a className="skip-link" href="#main">本文へ移動</a><div className="preview-note">制作プレビュー <span>一部に仮テキストを含みます</span></div><header className="site-header"><a className="brand" href="#top" aria-label="香田ひかる トップページ"><span className="brand-mark" aria-hidden="true">✳</span><span>香田ひかる<small>オフィシャルウェブサイト</small></span></a><nav aria-label="メインナビゲーション" className="desktop-nav">{nav.map(([href,label])=><a key={href} href={href} >{label}</a>)}<a className="nav-contact" href="#contact">ご意見を届ける<ArrowUpRight size={16}/></a></nav><Sheet open={open} onOpenChange={setOpen}><SheetTrigger className="menu-trigger" aria-label="メニューを開く"><span>メニュー</span><Menu size={24}/></SheetTrigger><SheetContent className="mobile-sheet" showCloseButton={false}><div className="sheet-top"><span className="brand-mark" aria-hidden="true">✳</span><SheetClose className="menu-close" aria-label="メニューを閉じる"><X/></SheetClose></div><SheetTitle className="sheet-title">香田ひかる</SheetTitle><SheetDescription className="sheet-subtitle"><Slogan/></SheetDescription><nav className="mobile-nav" aria-label="モバイルナビゲーション">{[['#top','トップページ'],...nav,['#contact','ご意見・お問い合わせ']].map(([href,label],i)=><a key={href} href={href} onClick={()=>setOpen(false)} ><span className="nav-number">0{i+1}</span>{label}<ArrowUpRight size={20}/></a>)}</nav><p className="sheet-footer"><Slogan/><br/><small>オフィシャルウェブサイト</small></p></SheetContent></Sheet></header><Motion/>{children}<footer className="site-footer"><div className="footer-main"><a href="#top" className="footer-brand">香田ひかる<small>オフィシャルウェブサイト</small></a><p><Slogan/></p><nav aria-label="フッターナビゲーション">{[...nav,['#contact','ご意見・お問い合わせ']].map(([href,label])=><a key={href} href={href}>{label}<ArrowUpRight size={14}/></a>)}</nav></div><div className="footer-bottom"><span>© 2026 香田ひかる</span><span>政治活動に関する情報発信 ／ 討議資料</span><a href="#privacy">個人情報の取り扱い</a><a href="/official-website/handwriting-license.txt">文字素材のクレジット</a><a href="#top" aria-label="ページの先頭へ">↑ ページの先頭へ</a></div></footer></>;
}
