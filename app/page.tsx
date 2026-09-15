import Slogan from '@/components/slogan';
import { ArrowDown } from 'lucide-react';
import { ArrowLink, Eyebrow } from '@/components/content';
import StoryText from '@/components/lp-story';
import ProfileHistory from '@/components/profile-history';
import VisionText from '@/components/lp-vision';
import { OfficialX, OpinionForm } from '@/components/embeds';
export default function Home(){return <main id="main">
<section className="hero"><div className="hero-word"><Eyebrow>香田ひかる</Eyebrow><h1><Slogan/></h1><p className="hero-intro">幸手で育ち、幸手で子育てをする<br/>一人の市民として。</p><ArrowLink href="#message">私の想いを読む</ArrowLink></div><div className="hero-visual"><div className="sun-disc"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="hero-star" aria-hidden="true">✳</span><img className="hero-portrait" src="/official-website/images/portrait.webp" alt="香田ひかるのポートレート" width="1100" height="1650" fetchPriority="high"/></div><div className="hero-bottom"><span>香田ひかる オフィシャルウェブサイト</span><a href="#message">下へ進む<ArrowDown size={15}/></a></div></section>
<section id="message" className="lp-story section-space">
  <div className="lp-section-heading"><Eyebrow>政治活動への想い</Eyebrow><h2>なぜ、政治活動をするのか。</h2><p>歩んできた道と、幸手への想い。</p></div>
  <div className="lp-story-layout"><aside className="lp-story-aside"><div className="lp-story-slogan"><Slogan/></div><p>幸手で育ち、幸手で子育てをする<br/>一人の市民として。</p><img src="/official-website/images/education.webp" alt="教育現場で話す香田ひかる" width="1400" height="934" loading="lazy"/><ArrowLink href="#profile">プロフィールへ</ArrowLink></aside><StoryText/></div>
</section>
<section id="profile" className="lp-profile section-space">
  <div className="lp-section-heading"><Eyebrow>プロフィール</Eyebrow><h2>香田ひかるの歩み。</h2></div>
  <div className="lp-bio"><div className="bio-portrait"><div className="bio-circle"/><img src="/official-website/images/portrait.webp" alt="香田ひかる" width="1100" height="1650" loading="lazy"/></div><div className="bio-info"><p className="name-kana">こうだ ひかる</p><h3>香田ひかる</h3><p>幸手で育ち、幸手で子育てをしています。</p><dl><div><dt>生まれ</dt><dd>1988年5月</dd></div><div><dt>暮らし</dt><dd>幸手市在住。妻・長女・次女の4人家族。</dd></div><div><dt>仕事</dt><dd>株式会社コエルワ 執行役員</dd></div><div><dt>趣味</dt><dd>野球、スポーツ観戦、音楽、バーベキュー</dd></div></dl></div></div>
  <p className="accordion-help">時代ごとの見出しを押すと、詳しいエピソードが開きます。</p>
  <ProfileHistory/>
</section>
<VisionText/>
<section id="journal" className="lp-journal section-space"><div className="lp-journal-intro"><Eyebrow>日々の活動</Eyebrow><h2>地域での活動を、<br/>お届けします。</h2><p>地域での対話や、日々の活動について。<br/>公式Xから発信していきます。</p><img src="/official-website/images/education.webp" alt="教育現場での活動の様子" width="1400" height="934" loading="lazy"/></div><OfficialX/></section>
<section id="contact" className="lp-contact section-space"><div className="lp-section-heading"><Eyebrow>ご意見をお聞かせください</Eyebrow><h2>幸手の暮らしの声を、<br/>お寄せください。</h2><p>身近なお困りごとや、これからの幸手への想い。<br/>地域の声を聞くことを、大切にしています。</p></div>
<details id="privacy" className="privacy-disclosure"><summary>個人情報の取り扱いについて</summary><div><p>ご意見は、以下のGoogleフォームからお送りいただけます。回答内容はGoogleフォームを通じてフォーム管理者へ送信されます。送信前に、フォーム内の案内をご確認ください。</p><p>Xの投稿とGoogleフォームは、外部サービスの埋め込み機能を利用して表示しています。それぞれのサービスの利用条件と個人情報の取り扱いが適用されます。</p></div></details>
<OpinionForm/>
</section></main>}
