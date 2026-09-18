import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { OfficialX, OpinionForm } from '@/components/embeds';

const career = [
  ['1988', '埼玉県幸手市に生まれる', '幸手東小、幸手中で学び、野球に打ち込む。小学校3〜5年生の時期は静岡市で過ごしました。'],
  ['2007', '青山学院大学 法学部へ', '法律を学びながら、ジャズオーケストラ部でギターを担当。社会の仕組みと、人が力を合わせる面白さを知りました。'],
  ['2011', '教育の現場へ', '大学受験予備校で10年以上、生徒・保護者と向き合いました。校舎長として、成績向上全校1位を3年連続で受賞。'],
  ['2016', '全国の若者の挑戦を支える', '文部科学省「トビタテ！留学JAPAN」プロジェクトチームに参画。全国各地で、高校生・大学生に海外留学の機会を届けました。'],
  ['2019', '一人ひとりの仕事と人生に向き合う', 'パーソルキャリア株式会社でキャリアアドバイザーを担当しました。'],
  ['2020', '地域の教育格差に挑む', '教育系ベンチャーを共同創業。現在は株式会社コエルワ執行役員として、全国の小規模自治体で子どもの学びと居場所づくりに取り組んでいます。'],
  ['現在', '家族と幸手で暮らす', '妻と二人の娘との4人暮らし。育ててもらったこのまちで、今度は自分が次の世代に責任を果たしたいと考えています。'],
];

const policies = [
  { number: '01', title: '幸せを守る', lead: '安心して暮らし続けられる幸手へ。', text: '水害をはじめとする災害への備え、交通安全、高齢者福祉、移動支援。いざという時だけでなく、日々の暮らしを支える仕組みを整えます。' },
  { number: '02', title: '幸せを育てる', lead: '子どもと家庭の選択肢が広がる幸手へ。', text: '子育て支援、教育環境、放課後の学び。住む場所や家庭環境に左右されず、子どもが挑戦できる機会を増やします。' },
  { number: '03', title: '幸せを創る', lead: 'これからも選ばれる幸手へ。', text: '地域の魅力を磨き、移住・定住につなげます。住民、事業者、行政が一緒に動ける土台をつくり、まちの新しい活力を生み出します。' },
];

export default function Home() {
  return <main id="main">
    <section className="hero" aria-labelledby="hero-title">
      <figure className="hero-photo">
        <div className="portrait-field"><img src="/images/portrait.webp" alt="香田ひかる" width="1100" height="1650" fetchPriority="high" /></div>
      </figure>
      <div className="hero-copy">
        <p className="hero-role">幸手市で活動する、一人の市民として。</p>
        <h1 id="hero-title"><span>愛する故郷で、</span><span>ともに暮らす。</span><span>ともに変える。</span></h1>
        <p className="hero-lead">子育て世代、働き盛り世代の声を市政に届けます。</p>
        <div className="hero-identity">
          <p><small>こうだ　ひかる</small><strong>香田ひかる</strong></p>
          <a className="hero-button" href="#profile">プロフィールを読む <ArrowDown size={18}/></a>
        </div>
        <p className="hero-signature">幸手に、<b>新しい光</b>を。</p>
      </div>
    </section>

    <section id="reason" className="reason section-shell">
      <div className="section-index"><span>01</span><p>なぜ政治活動をするのか</p></div>
      <div className="reason-body">
        <p className="statement">大好きな人たちが暮らすまちを、<br />次の世代にも残したい。</p>
        <div className="prose-columns">
          <div><p>社会人になって幸手を離れ、帰省するたびに、馴染みの店がなくなり、公園の景色が変わっていく寂しさを感じました。離れてみて初めて、「私の故郷は幸手なのだ」と気づきました。</p><p>結婚し、子どもが生まれ、家族と幸手に戻りました。今はこのまちで、二人の娘を育てています。</p></div>
          <div><p>教育、留学支援、キャリア支援、地域づくり。これまでの仕事では、いつも目の前の人の声から出発してきました。同時に、個人の努力だけでは越えられない課題があることも学びました。</p><p>声を聞き、仕組みを変え、結果を確かめる。その役割を幸手で担うために、政治活動を始めました。</p></div>
        </div>
        <figure className="reason-photo"><img src="/images/school-days.webp" alt="幸手市立幸手東小学校の入学式での香田ひかる" width="1200" height="800" loading="lazy"/><figcaption>幸手市立幸手東小学校 入学式</figcaption></figure>
      </div>
    </section>

    <section id="vision" className="agenda section-shell">
      <div className="section-index light"><span>02</span><p>これからの幸手へ</p></div>
      <div className="agenda-body">
        <div className="agenda-intro"><h2>守る。育てる。創る。</h2><p>暮らしの安心を土台に、子どもの未来と、まちの活力をつくる。幸手の課題を三つの視点で捉え、具体策へ落とし込みます。</p></div>
        <div className="policy-list">{policies.map((policy) => <article key={policy.number} className="policy-row"><span className="policy-number">{policy.number}</span><div><h3>{policy.title}</h3><p className="policy-lead">{policy.lead}</p></div><p className="policy-text">{policy.text}</p></article>)}</div>
      </div>
    </section>

    <section id="profile" className="profile section-shell">
      <div className="section-index"><span>03</span><p>これまでの歩み</p></div>
      <div className="profile-body">
        <div className="profile-intro"><div><p className="name-reading">こうだ ひかる</p><h2>香田ひかる</h2><p>1988年5月生まれ。幸手市在住。妻、長女、次女の4人家族。趣味は野球、スポーツ観戦、音楽、バーベキュー。</p></div><figure><img src="/images/baseball-days.webp" alt="幸手中学校野球部時代の香田ひかる" width="1200" height="800" loading="lazy"/><figcaption>幸手中学校 野球部時代</figcaption></figure></div>
        <ol className="career-list">{career.map(([year,title,text]) => <li key={year+title}><time>{year}</time><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </div>
    </section>

    <section className="work-photo"><figure><img src="/images/education.webp" alt="教育現場で子どもたちに話す香田ひかる" width="1400" height="934" loading="lazy"/><figcaption>教育現場での一場面</figcaption></figure><blockquote>「住む場所にかかわらず、<br />子どもが未来を選べる社会をつくる。」</blockquote></section>

    <section id="journal" className="journal section-shell">
      <div className="section-index"><span>04</span><p>日々の活動</p></div>
      <div className="journal-body"><div className="journal-copy"><h2>現場で見たこと、<br />聞いたことを伝えます。</h2><p>地域を歩き、話を聞き、考えたこと。活動の様子は公式Xで発信しています。</p><a className="text-link" href="https://x.com/H_Koda88" target="_blank" rel="noopener noreferrer">公式Xを開く <ArrowUpRight size={18}/></a></div><OfficialX/></div>
    </section>

    <section id="contact" className="contact section-shell">
      <div className="section-index light"><span>05</span><p>ご意見をお聞かせください</p></div>
      <div className="contact-body"><div className="contact-copy"><h2>あなたが感じている、<br />幸手のこと。</h2><p>身近なお困りごと、変えてほしいこと、残したい風景。まとまった意見でなくても構いません。いただいた声を、これからの活動に生かします。</p><details id="privacy" className="privacy-disclosure"><summary>個人情報の取り扱い</summary><p>ご意見はGoogleフォームを通じて管理者へ送信されます。回答内容は、追加のご連絡および政治活動の参考にする目的で取り扱います。外部サービスの利用条件と個人情報保護方針も適用されます。</p></details></div><OpinionForm/></div>
    </section>
  </main>;
}
