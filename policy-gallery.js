(() => {
const host=document.getElementById('policy-gallery');
const root=host.attachShadow({mode:'open'});
root.append(document.getElementById('policy-template').content.cloneNode(true));
const POLICIES=[
  {
    "id": 1,
    "title": "人口減少と、若い世代が住み続けられるまち",
    "group": "創る",
    "lead": "若い世代が、住み続けたいまちへ。",
    "problem": "幸手市では、人口の減少と高齢化が進んでいます。2025年1月時点で、65歳以上の人の割合は幸手市35.9％、埼玉県27.0％、全国29.4％。幸手市は県内40市で最も高い割合です。年齢を重ねても安心して暮らせる環境を整えるとともに、若い世代が住み続けたいと思える仕事や住まい、子育ての環境づくりが必要です。",
    "stance": "住まい、仕事、子育てをひとつながりで考え、20〜30代が暮らし続けやすいまちを目指します。若い世代の声を聞き、市に転入・転出する人の数や、住み続けている人の割合を確かめながら、取組を改善していきたいと考えます。",
    "keyword": "若者・定住",
    "symbol": "✳",
    "sources": [
      {
        "label": "幸手市「第3期まち・ひと・しごと創生総合戦略」（2026年2月）人口ビジョン編",
        "url": "https://www.city.satte.lg.jp/material/files/group/37/SatteCity_3rd_citystrategy.pdf"
      }
    ]
  },
  {
    "id": 2,
    "title": "子どもを望む人への支援",
    "group": "育てる",
    "lead": "安心して、出産や子育てを考えられるまちへ。",
    "problem": "2024年に幸手市で生まれた子どもは173人でした。出産や子育てをどう考えるかは、一人ひとりの選択です。一方で、お金や仕事、住まい、家事・育児の負担から、希望をかなえにくい人もいます。子どもを望む人が安心して将来を考えられるよう、暮らし全体を支えることが必要です。",
    "stance": "一人ひとりの考え方を尊重し、子どもを望む人の経済的な不安や時間の負担を小さくしていきたいと考えます。支援を利用した人の声を聞き、必要な人に届いているか、実際に役立っているかを確かめます。",
    "keyword": "子育て・人口",
    "symbol": "◌",
    "sources": [
      {
        "label": "幸手市「第3期まち・ひと・しごと創生総合戦略」（2026年2月）",
        "url": "https://www.city.satte.lg.jp/material/files/group/37/SatteCity_3rd_citystrategy.pdf"
      },
      {
        "label": "埼玉県「2025年度版 地域別健康情報・幸手市」母子保健の状況（2024年）",
        "url": "https://www.pref.saitama.lg.jp/documents/21062/24satte7.pdf"
      }
    ]
  },
  {
    "id": 3,
    "title": "住まいと空き家",
    "group": "守る",
    "lead": "空き家を、次の暮らしの入口に。",
    "problem": "2023年の調査では、住宅全体に占める空き家の割合は、幸手市12.4％、埼玉県9.3％、全国13.8％でした。幸手市は全国より低いものの、県全体より高く、およそ8戸に1戸が空き家です。周囲に危険を及ぼす空き家への対応と、まだ使える住宅を次の住まい手につなぐ取組を、両方進める必要があります。",
    "stance": "危険な空き家への対応とあわせて、修繕して使える住宅を若い世帯などにつなぐ仕組みを考えます。住みたい人が探しやすい情報を整え、紹介できる住宅の数や、実際に売買・賃貸につながった件数を毎年確かめます。",
    "keyword": "住まい・移住",
    "symbol": "▤",
    "sources": [
      {
        "label": "幸手市「空家等実態調査報告書」（2025年3月）41・52・79ページ／住宅・土地統計調査（2023年）",
        "url": "https://www.city.satte.lg.jp/material/files/group/39/7-1-1.pdf"
      },
      {
        "label": "総務省「2023年住宅・土地統計調査」埼玉県分の概要（全国・県・市の空き家率）",
        "url": "https://www.pref.saitama.lg.jp/documents/240159/jyutyo_saitamakenbun.pdf"
      }
    ]
  },
  {
    "id": 4,
    "title": "使いやすい保育・子育て支援",
    "group": "育てる",
    "lead": "「制度がある」から「使いやすい」へ。",
    "problem": "幸手市の保育所・幼稚園などの利用者は、2019年の1,236人から2024年の925人に減っています（各年4月1日）。保育や子育ての支援は、制度があるだけでは十分ではありません。待機児童がいないことと、希望する園や時間で預けられることも同じではありません。送迎、預かり時間、申請手続きなど、家庭が日々感じる負担に目を向ける必要があります。",
    "stance": "現役の子育て世代として、支援の使いやすさを大切にします。希望する時間に預けられるか、送迎や手続きが負担になっていないかを保護者に聞き、仕事と家庭を両立しやすい環境を目指します。",
    "keyword": "保育・共働き",
    "symbol": "☀",
    "sources": [
      {
        "label": "幸手市「こども計画」（2025年3月）16ページ",
        "url": "https://www.city.satte.lg.jp/material/files/group/40/sattesikodomokeikaku.pdf"
      },
      {
        "label": "幸手市「第3期まち・ひと・しごと創生総合戦略」（2026年2月）",
        "url": "https://www.city.satte.lg.jp/material/files/group/37/SatteCity_3rd_citystrategy.pdf"
      }
    ]
  },
  {
    "id": 5,
    "title": "放課後の居場所",
    "group": "育てる",
    "lead": "学校のあとにも、安心して過ごせる場所を。",
    "problem": "幸手市の学童保育の利用者は404人です（2024年4月1日）。放課後を安心して過ごせる場所は、子どもにも保護者にも大切です。学童保育に加え、地域で遊び、学び、人と関われる場所も必要です。住む地区や学年によって選択肢が限られていないか、参加しにくい理由は何かを確かめることが大切です。",
    "stance": "学校の統合後も、地区ごとに必要な人数を受け入れられるか、通いやすいかを確かめます。学校や地域の人たちと協力し、学年が上がっても、自分に合った居場所を選べるまちを目指します。",
    "keyword": "放課後・地域",
    "symbol": "◎",
    "sources": [
      {
        "label": "幸手市「こども計画」（2025年3月）18〜19・88ページ",
        "url": "https://www.city.satte.lg.jp/material/files/group/40/sattesikodomokeikaku.pdf"
      }
    ]
  },
  {
    "id": 6,
    "title": "学校の統合と、子どもたちの学び",
    "group": "育てる",
    "lead": "統合の先に、よりよい学びを。",
    "problem": "2027年4月には、権現堂川・吉田・八代の各小学校と東中学校を統合した「東小中学校」の開校と、さかえ小学校の上高野小学校への統合が予定されています。学校の統合は、建物や学区を変えて終わりではありません。学びの環境、友人関係、通学の負担がどう変わるかを見届ける必要があります。",
    "stance": "統合の前後で、子どもたちが安心して学べているか、通学の負担が増えていないかを確かめます。子ども、保護者、先生の声と、通学時間などの数字の両方を見て、必要な改善を考えます。",
    "keyword": "学校・教育",
    "symbol": "▣",
    "sources": [
      {
        "label": "幸手市「こども計画」（2025年3月）18ページ",
        "url": "https://www.city.satte.lg.jp/material/files/group/40/sattesikodomokeikaku.pdf"
      },
      {
        "label": "幸手市「令和7年度施政方針」学校再編に向けた整備",
        "url": "https://www.city.satte.lg.jp/material/files/group/1/202504hp.pdf"
      },
      {
        "label": "幸手市「令和7年度子ども議会」学校再編の説明",
        "url": "https://www.city.satte.lg.jp/soshiki/hisyo/kodomogikai/15249.html"
      }
    ]
  },
  {
    "id": 7,
    "title": "不登校の子どもと家庭への支援",
    "group": "育てる",
    "lead": "学びの道は、一つではない。",
    "problem": "2024年度、不登校の小・中学生の割合は、児童生徒1,000人当たりで埼玉県32.4人、全国38.6人でした。割合にすると、埼玉県は約3.2％、全国は約3.9％です。これは県と全国の数字であり、幸手市の状況をそのまま示すものではありません。幸手でも、学校に通えているかだけでなく、子どもが安心して過ごし、学びを続けられているかを確かめることが大切です。家庭が悩みを抱え込まない相談先も必要です。",
    "stance": "登校だけを目標にせず、本人の安心や学び、人とのつながりを大切にします。個人が特定されないよう配慮しながら、市の状況と支援の利用状況を共有し、学校の中でも外でも、自分に合う学び方を選べる環境を考えます。",
    "keyword": "学び・安心",
    "symbol": "◯",
    "sources": [
      {
        "label": "文部科学省「令和6年度 児童生徒の問題行動・不登校等生徒指導上の諸課題に関する調査」",
        "url": "https://www.mext.go.jp/a_menu/shotou/seitoshidou/1422178_00006.htm"
      },
      {
        "label": "文部科学省「2024年度調査・不登校関係抜粋」11ページ（県・全国の比較）",
        "url": "https://www.mext.go.jp/content/20251106-mxt_jidou01-000045738_3.pdf"
      }
    ]
  },
  {
    "id": 8,
    "title": "通院・買い物を支える交通",
    "group": "創る",
    "lead": "行きたい場所へ、出かけられるまちに。",
    "problem": "2027年1月から、予約に応じて乗り合う交通サービス「ハピハピ号」が始まります。事前登録が必要で、大人の通常運賃は1乗車500円です。循環バスの東西コースは2026年12月末で終了し、中央コースは右回り・左回りの運行になります。変更後に不便になる人がいないか、予約しやすく、行きたい場所に行けるかを確かめる必要があります。",
    "stance": "予約のしやすさ、待ち時間、目的地までの行きやすさを、利用する人の立場で確かめます。利用人数や運営にかかる費用も公表し、地区ごとの困りごとを聞きながら改善する仕組みを重視します。",
    "keyword": "交通・生活",
    "symbol": "⇄",
    "sources": [
      {
        "label": "幸手市「広報さって2026年11月号」2〜3ページ",
        "url": "https://www.city.satte.lg.jp/material/files/group/1/20261102-03.pdf"
      }
    ]
  },
  {
    "id": 9,
    "title": "高齢者の暮らしを支える",
    "group": "守る",
    "lead": "年齢を重ねても、安心して暮らせるまちへ。",
    "problem": "2025年1月時点で、65歳以上の人の割合は幸手市35.9％。埼玉県27.0％、全国29.4％と比べても高く、市民のおよそ3人に1人が65歳以上です。医療や介護に加え、買い物や通院の移動手段、人と交流できる場所も、日々の暮らしを支えます。一人暮らしの人や、家族の助けを受けにくい人にも支援が届く仕組みが必要です。",
    "stance": "地区ごとに、日々の暮らしで何に困っているかを確かめます。免許を返納した後も通院や買い物ができ、必要なときに助けを求められるよう、移動手段と見守りを利用しやすい形で整えることを重視します。",
    "keyword": "福祉・移動",
    "symbol": "♧",
    "sources": [
      {
        "label": "幸手市「第3期まち・ひと・しごと創生総合戦略」（2026年2月）人口ビジョン編",
        "url": "https://www.city.satte.lg.jp/material/files/group/37/SatteCity_3rd_citystrategy.pdf"
      }
    ]
  },
  {
    "id": 10,
    "title": "災害・水害への備え",
    "group": "守る",
    "lead": "いざというとき、誰もが避難できるように。",
    "problem": "市の避難場所・避難所一覧にある35か所のうち、洪水時に緊急避難できる場所は18か所です（2025年4月1日更新）。いずれも2階以上や3階以上などの条件があります。また、一時的に身を守る場所と、被災後に生活する場所は役割が異なります。いつ、誰と、どうやって避難するかまで、普段から確かめておく必要があります。",
    "stance": "支援が必要な人や家庭も、実際に避難できる手段を事前に確かめます。学校の統合で閉校する施設についても、安全に避難できる場所をどう確保するかを見直し、地域に分かりやすく伝えることを重視します。",
    "keyword": "防災・命",
    "symbol": "≋",
    "sources": [
      {
        "label": "幸手市「市内の避難場所・避難所一覧」（2025年4月1日更新）",
        "url": "https://www.city.satte.lg.jp/kurashi_tetsuduki/anzen_anshin/1/1/12861.html"
      }
    ]
  },
  {
    "id": 11,
    "title": "新しい市役所と、将来の負担",
    "group": "守る",
    "lead": "安全で使いやすく、費用も分かる市役所に。",
    "problem": "市役所本庁舎は1967年に完成し、建物の老朽化や災害時の対応が課題となっています。2025年8月には、現在の市役所の敷地に整備することが決まりました。安全性や使いやすさに加えて、建てる費用と、その後の維持にかかる費用を分かりやすく示すことが必要です。",
    "stance": "将来の世代への負担も考え、建設費と維持費の総額、財源を明らかにする議論を重視します。建物の大きさや必要な機能を比べ、学校や道路など、ほかの事業との優先順位も市民が考えられるようにします。",
    "keyword": "庁舎・投資",
    "symbol": "▦",
    "sources": [
      {
        "label": "幸手市「庁舎整備基本構想」（2024年12月）概要版",
        "url": "https://www.city.satte.lg.jp/material/files/group/37/tyosyaseibi_gaiyouban.pdf"
      },
      {
        "label": "幸手市「庁舎整備敷地を現庁舎敷地とすることが決定しました」",
        "url": "https://www.city.satte.lg.jp/soshiki/seisaku/tyosyaseibi/14907.html"
      }
    ]
  },
  {
    "id": 12,
    "title": "公共施設のこれから",
    "group": "創る",
    "lead": "必要なサービスを、利用しやすい場所に。",
    "problem": "市の公共施設計画に掲載された比較では、市民1人当たりの公共施設の床面積は、幸手市2.50㎡、県内の人口規模が近い18市の平均2.43㎡でした。幸手市は、比較対象の市とほぼ同じ水準です。ただし、これは2014年度の施設面積と2016年1月の人口を使った比較です。今後の判断には、現在の利用状況や修繕費も確かめる必要があります。施設の数や広さだけで判断せず、必要なサービスを利用しやすい場所に残していくことが大切です。",
    "stance": "一つの建物で複数のサービスを利用できるようにすることや、閉校する学校の活用も考えます。建物を減らすこと自体を目標にせず、利用する場所までの距離や負担も見て、必要なサービスが届くことを重視します。",
    "keyword": "公共施設・地域",
    "symbol": "▥",
    "sources": [
      {
        "label": "幸手市「公共施設等総合管理計画」（2022年3月改訂）5ページ（施設面積2014年度・人口2016年1月）",
        "url": "https://www.city.satte.lg.jp/material/files/group/42/satte_am_plan_r4_3m_kaitei.pdf"
      }
    ]
  },
  {
    "id": 13,
    "title": "幸手駅西口のまちづくり",
    "group": "創る",
    "lead": "費用と見通しが分かる、駅前整備へ。",
    "problem": "2026年7月の説明会資料では、駅西口の整備について、現在の計画は総事業費約80.5億円、完了予定日は2036年3月31日とされています。これに対し、約109.8億円、2059年3月31日とする変更案が示されました。費用は約29.3億円増え、期間は23年延びる案です。変更案と決まった内容を区別し、費用や工事の見通しを分かりやすく共有する必要があります。",
    "stance": "これまで使ったお金、これから必要なお金、残っている工事を、一枚で見渡せる形で示すことを重視します。整備を終えるまでの見通しだけでなく、完成後にどのような人の流れや暮らしをつくるかも考えます。",
    "keyword": "駅・まちづくり",
    "symbol": "↗",
    "sources": [
      {
        "label": "幸手市「事業計画変更（案）権利者説明会資料」（2026年7月）13〜14ページ",
        "url": "https://www.city.satte.lg.jp/material/files/group/20/kenrishasetumeikaisiryou.pdf"
      }
    ]
  },
  {
    "id": 14,
    "title": "地元の仕事と、お店・会社への支援",
    "group": "創る",
    "lead": "地元で働く選択肢を、もっと豊かに。",
    "problem": "市商工会の計画によると、市内のお店や会社などの事業所は、2012年の2,194か所から2021年の1,871か所へ、約15％減りました。地元で暮らし続けるためには、働く場所や仕事の選択肢が欠かせません。お店や会社の経営を支えることに加え、後継者への引継ぎや、新しく事業を始める人への支援も必要です。若い世代が望む働き方と、地元企業が求める人材をつなぐことが大切です。",
    "stance": "地元のお店や会社の挑戦を応援します。働く人の数だけでなく、仕事の内容や働きやすさにも目を向けます。事業の引継ぎや創業への支援が、地域の仕事を守り、増やすことにつながっているかを確かめます。",
    "keyword": "仕事・産業",
    "symbol": "✦",
    "sources": [
      {
        "label": "幸手市商工会「経営発達支援計画」経済センサスに基づく事業所数の推移（関東経済産業局掲載）",
        "url": "https://www.kanto.meti.go.jp/seisaku/shokibo/ninteikeikaku/data/saitama/11-049.pdf"
      }
    ]
  },
  {
    "id": 15,
    "title": "市のお金の使い方を分かりやすく",
    "group": "守る",
    "lead": "市のお金を、みんなで考えられるように。",
    "problem": "2025年度の「経常収支比率」は、幸手市93.9％、県内市町村平均94.5％でした（県平均は速報値）。毎年入る税金などの収入が、人件費や福祉、借金の返済など、毎年必要な支出にどれだけ使われているかを示す数字です。一般に、この数字が低いほど、新たな取組にお金を回しやすくなります。幸手市は県平均をわずかに下回りますが、この数字だけで将来の安心までは判断できません。市役所や学校、道路などに今後必要となる費用も含め、お金の使い道を考える必要があります。",
    "stance": "今後10年に必要となる大きな事業の費用と財源、市の貯金や借金の見通しを、一枚で分かる形にすることを重視します。市民が情報を共有し、何に優先してお金を使うかを考えられるようにします。",
    "keyword": "財政・公開",
    "symbol": "≡",
    "sources": [
      {
        "label": "幸手市「令和7年度決算概況報告・係数表」一般会計決算状況係数表・財政指標",
        "url": "https://www.city.satte.lg.jp/material/files/group/6/2025seika-ippan01.pdf"
      },
      {
        "label": "埼玉県「県内市町村の2025年度普通会計決算概要（速報）」",
        "url": "https://www.pref.saitama.lg.jp/a0107/news/page/news2026092902.html"
      }
    ]
  }
];

const ICONS={"1":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 25 32 5 59 25V59H5Z\"/><circle cx=\"24\" cy=\"35\" r=\"7\"/><path d=\"M12 59v-5a12 12 0 0 1 24 0v5\"/><circle cx=\"46\" cy=\"42\" r=\"5\"/><path d=\"M38 59v-4a8 8 0 0 1 16 0v4\"/></svg>","2":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M32 5C16 5 12 27 12 39c0 12 8 20 20 20s20-8 20-20C52 27 48 5 32 5Z\"/><path d=\"M29 11c-6 1-10 5-11 11-5 0-5 6 0 7 2 7 8 10 14 10s12-3 14-10c5-1 5-7 0-7-1-6-4-9-10-10M30 10c-4 5-1 10 4 8M14 30l27 15M13 51l38-17\"/></svg>","3":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 29 32 7 60 29M10 25v33h15V41h14v17h15V25\"/></svg>","4":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 29h37a18 18 0 0 1-36 0L13 17H6M36 9a18 18 0 0 1 18 20H36Z\"/><circle cx=\"23\" cy=\"54\" r=\"4\"/><circle cx=\"47\" cy=\"54\" r=\"4\"/></svg>","5":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 38h48v9H8ZM14 47v11m36-11v11M13 27h38v11H13Z\"/><circle cx=\"32\" cy=\"12\" r=\"5\"/><path d=\"M32 2v2M18 12h3m22 0h3M22 3l2 2m16-2-2 2\"/></svg>","6":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M32 23c-8-7-18-8-26-6v34c10-2 18-1 26 5 8-6 16-7 26-5V17c-8-2-18-1-26 6Zm0 0v33M13 28c4 0 8 1 12 3M13 37c4 0 8 1 12 3M39 31c4-2 8-3 12-3M39 40c4-2 8-3 12-3\"/></svg>","7":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 55h48M15 55V15l22-6v46M37 15h12v40\"/><circle cx=\"29\" cy=\"34\" r=\"1\"/><path d=\"M5 31h14m-5-5 5 5-5 5\"/></svg>","8":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 29 16 13q2-5 7-5h18q5 0 7 5l6 16q5 2 5 8v9q0 7-7 7H12q-7 0-7-7v-9q0-6 5-8Z\"/><path d=\"m22 16-5 14h30l-5-14ZM12 53v5q0 3 3 3h3q3 0 3-3v-5M43 53v5q0 3 3 3h3q3 0 3-3v-5\"/><circle cx=\"17\" cy=\"42\" r=\"3.5\"/><circle cx=\"47\" cy=\"42\" r=\"3.5\"/></svg>","9":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"17\" cy=\"29\" r=\"9\"/><path d=\"M5 23q-3 3-3 7M29 23q3 3 3 7M4 55v-4a13 13 0 0 1 26 0v4\"/><circle cx=\"47\" cy=\"29\" r=\"9\"/><path d=\"M43 21a5 5 0 1 1 8 0M34 55v-4a13 13 0 0 1 26 0v4\"/></svg>","10":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M32 5 51 13v14c0 12-9 20-19 25-10-5-19-13-19-25V13ZM32 16v13\"/><circle cx=\"32\" cy=\"36\" r=\"1\"/><path d=\"M5 56q7-5 14 0t14 0 14 0 12 0\"/></svg>","11":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 24 32 10l24 14ZM12 54h40M7 59h50M17 29v20m10-20v20m10-20v20m10-20v20M32 10V3h13v7H32\"/></svg>","12":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"18\" width=\"20\" height=\"22\" rx=\"2\"/><rect x=\"39\" y=\"18\" width=\"20\" height=\"22\" rx=\"2\"/><path d=\"M11 25h3m5 0h0m-8 7h3m31-7h3m5 0h0m-8 7h3M18 48l8 8m-8 0h8v-8M46 48l-8 8m0-8v8h8\"/></svg>","13":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"21\" y=\"7\" width=\"33\" height=\"39\" rx=\"7\"/><path d=\"M21 27h33M29 14h17M27 46l-5 12m25-12 5 12M25 53h24M16 33H3m6-6-6 6 6 6\"/><circle cx=\"30\" cy=\"37\" r=\"2\"/><circle cx=\"45\" cy=\"37\" r=\"2\"/></svg>","14":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"7\" y=\"21\" width=\"50\" height=\"34\" rx=\"4\"/><path d=\"M23 21v-8h18v8M7 34q25 12 50 0M27 37v7h10v-7\"/></svg>","15":"<svg class=\"policy-icon\" viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M35 57H10V7h29l10 10v13M38 7v12h11M18 24h13M18 43v-8m8 8V30m8 7V26\"/><circle cx=\"44\" cy=\"44\" r=\"10\"/><path d=\"m51 51 8 8\"/></svg>"};
const $=id=>root.getElementById(id);let active=0,filter='すべて',lastFocus=null;
function makeTiles(){const filtered=POLICIES.filter(p=>filter==='すべて'||p.group===filter);$('tiles').innerHTML=filtered.map((p,i)=>`<button class="tile ${(filter==='すべて'&&[0,5,9,13].includes(p.id-1))?'feature':''}" data-id="${p.id}" data-group="${p.group}" aria-label="${p.title}の詳細を開く"><span class="upper"><span class="id">${String(p.id).padStart(2,'0')} / 15</span><span class="circ">↗</span></span><span class="tile-content"><span class="symbol" aria-hidden="true">${ICONS[p.id]}</span><h2 class="tile-title">${p.title}</h2><p class="tile-summary">${p.lead}</p></span><span class="tile-bottom"><span class="tag">${p.group}</span><span>READ MORE →</span></span></button>`).join('');$('tiles').querySelectorAll('.tile').forEach(b=>b.addEventListener('click',()=>openPolicy(+b.dataset.id-1)));}
function fill(p){$('sGroup').textContent='幸せを'+p.group+' / '+p.keyword;$('sNumber').textContent=String(p.id).padStart(2,'0');$('sTitle').textContent=p.title;$('sLead').textContent=p.lead;$('sProblem').textContent=p.problem;$('sStance').textContent=p.stance;const sources=$('sSources');sources.replaceChildren();p.sources.forEach(source=>{const li=document.createElement('li');const link=document.createElement('a');link.href=source.url;link.textContent=source.label;link.target='_blank';link.rel='noopener noreferrer';li.append(link);sources.append(li);});$('prev').disabled=active===0;$('next').disabled=active===14;}
function openPolicy(i){lastFocus=(root.activeElement || document.activeElement);$('policyDialog').showModal();active=i;fill(POLICIES[i]);$('overlay').classList.add('show');$('sheet').classList.add('show');$('sheet').setAttribute('aria-hidden','false');document.body.classList.add('modal-open');$('sheet').scrollTop=0;$('close').focus();}
function closePolicy(){$('overlay').classList.remove('show');$('sheet').classList.remove('show');$('sheet').setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');$('policyDialog').close();lastFocus?.focus();}
$('filterChips').addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b)return;filter=b.dataset.filter;root.querySelectorAll('.chip').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});makeTiles()});$('close').addEventListener('click',closePolicy);$('overlay').addEventListener('click',closePolicy);$('prev').addEventListener('click',()=>{if(active>0){active--;fill(POLICIES[active]);$('sheet').scrollTop=0;}});$('next').addEventListener('click',()=>{if(active<14){active++;fill(POLICIES[active]);$('sheet').scrollTop=0;}});root.addEventListener('keydown',e=>{if(!$('sheet').classList.contains('show'))return;if(e.key==='Escape'){e.preventDefault();closePolicy();return;}if(e.key==='ArrowLeft'&&active>0){active--;fill(POLICIES[active])}if(e.key==='ArrowRight'&&active<14){active++;fill(POLICIES[active])}if(e.key==='Tab'){let buttons=[...$('sheet').querySelectorAll('button:not(:disabled), a[href]')];let first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&(root.activeElement || document.activeElement)===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&(root.activeElement || document.activeElement)===last){e.preventDefault();first.focus()}}});makeTiles();

$('policyDialog').addEventListener('cancel',e=>{e.preventDefault();closePolicy();});

})();
