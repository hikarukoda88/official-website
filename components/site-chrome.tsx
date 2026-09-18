'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetClose } from '@/components/ui/sheet';

const nav = [['/#reason','想い'],['/#vision','政策'],['/#profile','プロフィール'],['/#journal','活動']];

export default function SiteChrome({children}:{children:React.ReactNode}) {
  const [open,setOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      const total=document.documentElement.scrollHeight-window.innerHeight;
      document.documentElement.style.setProperty('--reading-progress',String(total>0?Math.min(window.scrollY/total,1):0));
    };
    update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    return () => { window.removeEventListener('scroll',update); window.removeEventListener('resize',update); };
  },[]);
  return <>
    <a className="skip-link" href="#main">本文へ移動</a>
    <div className="reading-progress" aria-hidden="true" />
    <header className="site-header">
      <a className="brand" href="/#top" aria-label="香田ひかる トップページ"><strong>香田ひかる</strong><small>HIKARU KODA</small></a>
      <nav className="desktop-nav" aria-label="メインナビゲーション">{nav.map(([href,label])=><a key={href} href={href}>{label}</a>)}<a className="header-contact" href="/#contact">ご意見を届ける <ArrowUpRight size={15}/></a></nav>
      <Sheet open={open} onOpenChange={setOpen}><SheetTrigger className="menu-trigger" aria-label="メニューを開く"><span>MENU</span><Menu size={23}/></SheetTrigger><SheetContent className="mobile-sheet" showCloseButton={false}><div className="sheet-head"><SheetTitle>MENU</SheetTitle><SheetClose className="menu-close" aria-label="メニューを閉じる"><X size={22}/></SheetClose></div><nav className="mobile-nav" aria-label="モバイルナビゲーション">{nav.map(([href,label],i)=><a key={href} href={href} onClick={()=>setOpen(false)}><span>0{i+1}</span>{label}</a>)}<a href="/#contact" onClick={()=>setOpen(false)}><span>05</span>ご意見を届ける</a></nav><p className="sheet-sign">幸手に、<b>新しい光</b>を。</p></SheetContent></Sheet>
    </header>
    {children}
    <footer className="site-footer"><div><a className="footer-brand" href="/#top">香田ひかる<small>HIKARU KODA OFFICIAL WEBSITE</small></a><p>幸手に、<b>新しい光</b>を。</p></div><nav>{nav.map(([href,label])=><a key={href} href={href}>{label}</a>)}<a href="/#contact">ご意見を届ける</a></nav><div className="footer-meta"><span>© 2026 香田ひかる</span><span>政治活動に関する情報発信 ／ 討議資料</span><a href="/#privacy">個人情報の取り扱い</a></div></footer>
  </>;
}
