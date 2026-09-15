 'use client';
import {useEffect,useRef,useState} from 'react';
import {MessageSquare,PenLine,ArrowUpRight} from 'lucide-react';
import {siteSettings,getXEmbed,getGoogleForm} from '@/lib/site-settings';
type XWidgets={widgets:{load:(target:HTMLElement)=>void}};
declare global {interface Window {twttr?:XWidgets}}
export function OfficialX(){
 const ref=useRef<HTMLDivElement>(null);
 const [failed,setFailed]=useState(false);
 const config=getXEmbed(siteSettings.xUrl);
 useEffect(()=>{
  if(!getXEmbed(siteSettings.xUrl)||!ref.current)return;
  const root=ref.current;
  const load=()=>{window.twttr?.widgets?.load(root);};
  const error=()=>setFailed(true);
  let script=document.getElementById('official-x-widgets') as HTMLScriptElement|null;
  if(!script){script=document.createElement('script');script.id='official-x-widgets';script.src='https://platform.x.com/widgets.js';script.async=true;script.charset='utf-8';script.addEventListener('load',load);script.addEventListener('error',error);document.head.appendChild(script);}
  else {script.addEventListener('load',load);script.addEventListener('error',error);load();}
  return()=>{script?.removeEventListener('load',load);script?.removeEventListener('error',error);};
 },[]);
 if(!config)return <div className="embed-placeholder"><MessageSquare size={35} strokeWidth={1.4}/><h3>公式Xは準備中です</h3><p>開設後、こちらに日々の活動や投稿を掲載します。</p></div>;
 return <div className="x-embed-panel"><h3>公式Xの投稿</h3><div ref={ref}>{config.postId?<blockquote className="twitter-tweet" data-lang="ja"><a href={config.href}>香田ひかるの投稿を見る</a></blockquote>:<a className="twitter-timeline" href={config.href+'?ref_src=twsrc%5Etfw'} data-lang="ja" data-height="560" data-dnt="true">香田ひかるの投稿を見る</a>}</div>{failed&&<p role="status">投稿を読み込めませんでした。下のリンクからご覧ください。</p>}<a className="embed-fallback" href={config.href} target="_blank" rel="noopener noreferrer">Xで投稿を見る（別の画面で開きます）<ArrowUpRight size={20}/></a></div>;
}
export function OpinionForm(){const src=getGoogleForm(siteSettings.googleFormUrl);if(!src)return <div className="embed-placeholder form-placeholder"><PenLine size={36} strokeWidth={1.4}/><h3>ご意見フォームは準備中です</h3><p>受付開始まで、しばらくお待ちください。</p></div>;return <div className="google-form"><iframe src={src} title="香田ひかるへのご意見フォーム" width="100%" height={siteSettings.googleFormHeight} loading="lazy"/><p><a className="embed-fallback" href={siteSettings.googleFormUrl} target="_blank" rel="noopener noreferrer">フォームが表示されない場合はこちら（別の画面で開きます）<ArrowUpRight size={20}/></a></p></div>}
