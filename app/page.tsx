import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { OfficialX, OpinionForm } from '@/components/embeds';

const career = [
  ['1988', '埼玉県浦和市（現：さいたま市）に生まれる', '浦和市、蓮田市、春日部市と転居し、小学校入学前に幸手市に引っ越してきました。幸手東小（現：さくら小）、幸手中で学び、部活動では野球に打ち込みました。転勤族の父の仕事の都合で小学校３〜５年生は静岡県静岡市で過ごしました。中学３年の夏、友人と一緒に参加したオープンキャンパスで一目ぼれし、春日部高校に入るために猛勉強。無事に合格し、楽しい男子校生活を送りました。'],
  ['2007', '青山学院大学 法学部へ', '高校生時代に見た大河ドラマ『新選組！』の影響から、国や社会のためになる仕事に就きたいという想いを持ち、弁護士を目指すために大学の法学部を目指して受験勉強をしました。残念ながら第一志望校には不合格となりましたが、青山学院大学法学部に進学。大学では法律を学びながら、友人の影響で始めたジャズオーケストラ部でギターを担当。社会の仕組みと、人が力を合わせる面白さを知りました。同時にお世話になった大学受験予備校でのアルバイトに精を出していました。'],
  ['2011', '教育の現場へ', '弁護士に向けた学習と並行して精を出していた大学受験予備校のアルバイトを通じて教育・人材育成の大切さ、可能性を感じ、大学卒業後は教育の世界に飛び込むことに決めました。その後、株式会社ナガセに就職し、東進ハイスクール各校で講師・塾長等として10年以上、生徒・保護者・地域と向き合ってきました。千葉県柏市での校舎長時代には、生徒やアルバイトスタッフにも恵まれ、系列校内で成績向上第1位を3年連続で受賞することができました。チームで成果を出すことの難しさ、楽しさを学びました。'],
  ['2016', '文部科学省で日本全国の若者の挑戦を支える', 'ご縁をいただき、文部科学省「トビタテ！留学JAPAN」プロジェクトチームに出向・参画。海外留学を志す日本全国の高校生、大学生を奨学金で支援するための事務局業務を担当。より多くの日本の若者に海外留学へ挑戦してもらうため、全国各地で講演会も行いました。また、霞が関勤務の機会を生かし、複数の政治塾に所属して国政、地方政治を学びました。'],
  ['2019', '一人ひとりの人生と仕事に向き合う', '出向終了とともに結婚。家族との時間を考え、パーソルキャリア株式会社へ転職し、キャリアアドバイザーとしてIT業界のエンジニアを中心に転職・就職のサポートを行いました。求職者一人ひとりの想い、企業の想いを聞きながら、社会の構造や仕組みを学びました。'],
  ['2020', '地域の教育格差に挑む', 'ご縁でつながった友人らとともに、日本の地方部・田舎で発生している教育機会格差の解消を目指す教育系ベンチャー企業「株式会社あしたの寺子屋（現：株式会社コエルワ）」を創業。主に人口5,000人未満の塾や予備校がない地域の子どもたちへ、講師・事業責任者・執行役員として学びの機会を届けています。'],
  ['現在', '"故郷"幸手での挑戦', '大手企業、ベンチャー企業での社会経験、北海道での挑戦を踏まえ、今度は故郷であり、愛するふたりの娘が暮らすこの幸手市で、次の世代に向けた責任を果たしたいと考えています。'],
];

const policies = [
  { number: '01', title: '幸せを守る', lead: '安心して暮らし続けられる幸手へ。', text: '水害をはじめとする災害への備え、交通安全、高齢者福祉、移動支援。いざという時だけでなく、日々の暮らしを支える仕組みを整えます。' },
  { number: '02', title: '幸せを育てる', lead: '子どもと家庭の選択肢が広がる幸手へ。', text: '子育て支援、教育環境、放課後の学び。「人づくりは国造り」を信条に、子どもたちがその可能性を最大限に広げられる環境を作ります。' },
  { number: '03', title: '幸せを創る', lead: '選ばれる幸手へ。', text: '地域の魅力を磨き、移住・定住につなげます。住民、事業者、行政が一緒に動ける土台をつくり、まちの新しい活力を生み出します。' },
];

export default function Home() {
  return <main id="main">
    <section className="hero" aria-labelledby="hero-title">
      <figure className="hero-photo">
        <div className="portrait-field"><img src="/images/portrait.webp" alt="香田ひかる" width="1100" height="1650" fetchPriority="high" /></div>
      </figure>
      <div className="hero-copy">
        <p className="hero-role">幸手市で育ち、育てる一人の市民として。</p>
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
        <p className="statement">大好きな"故郷"幸手を、<br />次の世代にも残したい。</p>
        <div className="prose-columns">
          <div><p>社会人になって幸手を離れ、帰省するたびに、馴染みの店がなくなり、公園の景色が変わっていく寂しさを感じました。離れてみて初めて、「私の故郷は幸手なのだ」と気づきました。</p><p>結婚し、子どもが生まれ、家族と幸手に戻りました。今はこのまちで、二人の娘を育てています。</p></div>
          <div><p>教育、留学支援、キャリア支援、地域づくり。これまでの仕事では、いつも目の前の人の声から出発してきました。同時に、個人の努力だけでは越えられない課題があることも学びました。</p><p>声を聞き、仕組みを変え、結果を確かめる。その役割を幸手で担うために、政治活動を始めました。</p></div>
        </div>
        <figure className="reason-photo"><img src="/images/school-days.webp" alt="幸手市立幸手東小学校の入学式での香田ひかる" width="1200" height="800" loading="lazy"/><figcaption>幸手東小学校 入学式</figcaption></figure>
      </div>
    </section>

    <section id="vision" className="agenda section-shell">
      <div className="section-index light"><span>02</span><p>これからの幸手のために</p></div>
      <div className="agenda-body">
        <div className="agenda-intro"><h2>幸せを守る。育てる。創る。</h2><p>暮らしの安心を土台に、子どもの未来と、まちの活力をつくる。幸手の課題を三つの視点で捉え、具体策へ落とし込みます。</p></div>
        <div className="policy-list">{policies.map((policy) => <article key={policy.number} className="policy-row"><span className="policy-number">{policy.number}</span><div><h3>{policy.title}</h3><p className="policy-lead">{policy.lead}</p></div><p className="policy-text">{policy.text}</p></article>)}</div>
      </div>
    </section>

    <section id="profile" className="profile section-shell">
      <div className="section-index"><span>03</span><p>プロフィール</p></div>
      <div className="profile-body">
        <div className="profile-intro"><div><p className="name-reading">こうだ ひかる</p><h2>香田ひかる</h2><p>1988年5月生まれ。幸手市在住。妻、長女、次女の4人家族。趣味は野球、サウナ、ジャズ、ジョイフル本田を活用したDIY。</p></div><figure><img src="/images/baseball-days.webp" alt="幸手中学校野球部時代の香田ひかる" width="1200" height="800" loading="lazy"/><figcaption>幸手中学校 野球部時代</figcaption></figure></div>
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
