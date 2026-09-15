import { ArrowUpRight } from 'lucide-react';
export function Eyebrow({children}:{children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
export function ArrowLink({href,children,light=false}:{href:string;children:React.ReactNode;light?:boolean}){return <a className={'round-link'+(light?' light-link':'')} href={href}>{children}<span><ArrowUpRight size={21}/></span></a>}
export function DraftNote({children}:{children:React.ReactNode}){return <div className="draft-note"><span className="draft-label">仮テキスト</span><p>{children}</p></div>}
export function PageIntro({number,en,title,children}:{number:string;en:string;title:React.ReactNode;children:React.ReactNode}){return <section className="page-intro"><div className="page-intro-content"><Eyebrow>{en}</Eyebrow><h1>{title}</h1><div className="page-lead">{children}</div></div><span className="page-number" aria-hidden="true">{number}</span></section>}
export function ContactBand(){return <section className="contact-band"><div data-reveal><Eyebrow>ご意見をお聞かせください</Eyebrow><h2>ご意見・地域の声を<br/>お聞かせください。</h2></div><ArrowLink href="#contact">ご意見・お問い合わせ</ArrowLink><span className="contact-sun" aria-hidden="true">✳</span></section>}

