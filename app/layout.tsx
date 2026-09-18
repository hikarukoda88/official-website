import type { Metadata } from 'next';
import SiteChrome from '@/components/site-chrome';
import './globals.css';
export const metadata:Metadata={title:{default:'香田ひかる｜幸手に、新しい光を',template:'%s｜香田ひかる'},description:'幸手市で育ち、家族と暮らす香田ひかるの政治活動オフィシャルサイト。これまでの歩み、政治活動への想い、幸手の未来に向けた考えをお伝えします。',robots:{index:true,follow:true},icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ja"><body id="top"><SiteChrome>{children}</SiteChrome></body></html>}
