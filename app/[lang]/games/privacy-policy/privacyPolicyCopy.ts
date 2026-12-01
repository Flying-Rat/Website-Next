import type { Language } from '../../../i18n';
import { tieShortWordsDeep } from '../../../utils/czechTypography';

export type PolicyBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'details'; rows: { label: string; value: string; href?: string }[] }
  | { type: 'links'; items: { label: string; href: string }[] };

export type PolicySection = {
  id: string;
  title: string;
  /** Short label for the page header; sections without one only appear in the contents list. */
  nav?: string;
  blocks: PolicyBlock[];
};

export type PolicyCopy = {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  published: string;
  contentsLabel: string;
  sections: PolicySection[];
};

const PRIVACY_EMAIL = 'marty+privacy@flying-rat.studio';
const PRIVACY_MAILTO = `mailto:${PRIVACY_EMAIL}`;
const WEBSITE_URL = 'https://www.flying-rat.studio';
const AUTHORITY_URL = 'https://uoou.gov.cz';

const platformPolicies = {
  steam: 'https://store.steampowered.com/privacy_agreement/',
  playstation: 'https://www.playstation.com/en-us/legal/privacy-policy/',
  xbox: 'https://privacy.microsoft.com/',
  nintendo: 'https://www.nintendo.com/us/privacy-policy/',
};

export const privacyPolicyCopy: Record<Language, PolicyCopy> = {
  en: {
    eyebrow: 'Flying Rat Studio',
    title: 'Privacy Policy',
    description:
      'How Flying Rat Studio handles information when you play our games on PC and consoles.',
    updated: 'Last updated November 2026',
    published: 'First published March 2025',
    contentsLabel: 'Contents',
    sections: [
      {
        id: 'who-we-are',
        title: 'Who we are',
        nav: 'Who we are',
        blocks: [
          {
            type: 'p',
            text: 'Flying Rat Studio ("we", "us", "our") is an independent video game developer and publisher. This policy explains what information we collect when you play our games on PC and console platforms, why we collect it, and what rights you have.',
          },
          {
            type: 'p',
            text: 'It applies to the games we publish ourselves. Games we work on for other studios and publishers are covered by those companies’ own privacy policies.',
          },
          {
            type: 'p',
            text: 'Flying Rat Studio is operated by the company below, which is the data controller for the processing described in this policy.',
          },
          {
            type: 'details',
            rows: [
              { label: 'Controller', value: 'GADEN ALPHA s.r.o.' },
              { label: 'Company ID (IČO)', value: '09949194' },
              {
                label: 'Registered office',
                value: 'Polní 21, 252 64 Velké Přílepy, Czech Republic',
              },
              {
                label: 'Registration',
                value: 'Commercial Register kept by the Municipal Court in Prague, file C 345227',
              },
              { label: 'Privacy contact', value: PRIVACY_EMAIL, href: PRIVACY_MAILTO },
            ],
          },
        ],
      },
      {
        id: 'data-we-collect',
        title: 'What we collect',
        nav: 'Data',
        blocks: [
          {
            type: 'p',
            text: 'We collect a limited amount of data to improve our games and understand how they are played. We do not collect payment information, and our games do not require you to register an account with us.',
          },
          { type: 'h3', text: 'Analytics and telemetry' },
          { type: 'p', text: 'When you play our games, we may automatically collect:' },
          {
            type: 'list',
            items: [
              'Gameplay statistics, such as levels completed, session duration, and in-game actions',
              'Game performance metrics, such as frame rate, crash reports, and error logs',
              'Device and platform information, such as operating system version and hardware specifications',
              'Game version and build information',
              'Aggregated play patterns and feature usage',
            ],
          },
          {
            type: 'p',
            text: 'This data is anonymized at the point of collection. We do not assign or store user identifiers, device identifiers, or any other data that could be used to identify you as an individual, and we work only with aggregated data.',
          },
          {
            type: 'p',
            text: 'Sending this data over the internet necessarily involves your IP address reaching the server that receives it. We do not store your IP address with the telemetry or use it to identify you.',
          },
          { type: 'h3', text: 'Data from platforms' },
          {
            type: 'p',
            text: 'If you play through Steam or a console platform such as PlayStation, Xbox, or Nintendo, the platform collects data under its own privacy policy and is responsible for that data. We may receive limited, aggregated information from these platforms, such as achievement statistics or crash reports, as their developer agreements allow. Their policies are here:',
          },
          {
            type: 'links',
            items: [
              { label: 'Steam Privacy Policy', href: platformPolicies.steam },
              { label: 'PlayStation Privacy Policy', href: platformPolicies.playstation },
              { label: 'Xbox Privacy Policy', href: platformPolicies.xbox },
              { label: 'Nintendo Privacy Policy', href: platformPolicies.nintendo },
            ],
          },
        ],
      },
      {
        id: 'how-we-use-data',
        title: 'How we use it',
        nav: 'Use',
        blocks: [
          { type: 'p', text: 'We use the analytics and telemetry data to:' },
          {
            type: 'list',
            items: [
              'Identify and fix bugs, crashes, and performance issues',
              'Understand which features and content players engage with most',
              'Balance gameplay and improve overall game quality',
              'Plan future updates, patches, and new content',
              'Produce aggregated, anonymized reports about how our games are used',
            ],
          },
          {
            type: 'p',
            text: 'We do not sell, rent, or trade your data to third parties for marketing or advertising purposes. We do not use it to make automated decisions about you or to build a profile of you.',
          },
        ],
      },
      {
        id: 'legal-basis',
        title: 'Legal basis',
        blocks: [
          {
            type: 'p',
            text: 'Because the analytics and telemetry data described above is anonymous, we do not treat it as personal data. To the extent that any of it counts as personal data under the General Data Protection Regulation (GDPR) or the UK GDPR, we process it on the basis of our legitimate interests (Article 6(1)(f) GDPR). Those interests are keeping our games stable and improving their quality.',
          },
          {
            type: 'p',
            text: 'Where the law requires your consent before analytics data is collected, we will ask for it first. If you give consent, you can withdraw it at any time. Withdrawing it does not affect processing that took place before.',
          },
        ],
      },
      {
        id: 'data-sharing',
        title: 'Who we share it with',
        blocks: [
          {
            type: 'p',
            text: 'We may share limited data with service providers who help us operate our games and analyze their performance, such as crash-reporting and analytics tools. They act on our instructions and are bound by contract to keep the data confidential and to use it only on our behalf.',
          },
          {
            type: 'p',
            text: 'Beyond that, we do not share personal data with third parties unless the law requires us to.',
          },
        ],
      },
      {
        id: 'international-transfers',
        title: 'Transfers outside the EEA',
        blocks: [
          {
            type: 'p',
            text: 'Some of our service providers may process data on servers outside the European Economic Area. Where that involves personal data, we make sure the transfer is covered by a safeguard recognized by the GDPR: an adequacy decision of the European Commission or the Commission’s standard contractual clauses. You can ask us for details.',
          },
        ],
      },
      {
        id: 'data-retention',
        title: 'How long we keep it',
        blocks: [
          {
            type: 'p',
            text: 'We keep analytics and telemetry data only for as long as necessary for the purposes described in this policy. Aggregated and anonymized data may be kept indefinitely, as it can no longer be linked to any individual. When data is no longer needed, we delete or anonymize it.',
          },
        ],
      },
      {
        id: 'your-rights',
        title: 'Your rights',
        nav: 'Your rights',
        blocks: [
          { type: 'p', text: 'If the GDPR or the UK GDPR applies to you, you have the right to:' },
          {
            type: 'list',
            items: [
              'Ask whether we hold personal data about you and receive a copy of it (access)',
              'Have inaccurate data corrected (rectification)',
              'Have your data deleted (erasure)',
              'Have its processing restricted',
              'Receive your data in a portable format, where that right applies',
              'Withdraw your consent at any time, where we rely on consent',
            ],
          },
          { type: 'h3', text: 'Right to object' },
          {
            type: 'p',
            text: 'You have the right to object at any time, on grounds relating to your particular situation, to processing that we base on our legitimate interests. If you object, we will stop unless we have compelling legitimate grounds to continue.',
          },
          { type: 'h3', text: 'How to use your rights' },
          {
            type: 'p',
            text: 'Email us at the address in the Contact section. We will reply within one month, free of charge. Because we do not store identifiers with our telemetry, we will usually be unable to tell which data, if any, relates to you. If that is the case, we will tell you so.',
          },
          { type: 'h3', text: 'Complaints' },
          {
            type: 'p',
            text: 'You can lodge a complaint with a data protection authority, in particular in the country where you live or work. In the Czech Republic, where we are established, that authority is:',
          },
          {
            type: 'details',
            rows: [
              {
                label: 'Authority',
                value: 'Office for Personal Data Protection (Úřad pro ochranu osobních údajů)',
              },
              { label: 'Address', value: 'Pplk. Sochora 27, 170 00 Praha 7, Czech Republic' },
              { label: 'Website', value: 'uoou.gov.cz', href: AUTHORITY_URL },
            ],
          },
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        blocks: [
          {
            type: 'p',
            text: 'We may update this policy to reflect changes in our practices or in the law. When we do, we will change the "Last updated" date at the top of this page. If a change materially affects how we handle your data, we will point it out clearly on this page.',
          },
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        nav: 'Contact',
        blocks: [
          {
            type: 'p',
            text: 'For any question or request about this policy or your data, contact us:',
          },
          {
            type: 'details',
            rows: [
              { label: 'Company', value: 'GADEN ALPHA s.r.o. (Flying Rat Studio)' },
              { label: 'Email', value: PRIVACY_EMAIL, href: PRIVACY_MAILTO },
              { label: 'Post', value: 'Polní 21, 252 64 Velké Přílepy, Czech Republic' },
              { label: 'Website', value: 'www.flying-rat.studio', href: WEBSITE_URL },
            ],
          },
        ],
      },
    ],
  },
  cs: tieShortWordsDeep<PolicyCopy>({
    eyebrow: 'Flying Rat Studio',
    title: 'Zásady ochrany soukromí',
    description:
      'Jak Flying Rat Studio nakládá s informacemi, když hrajete naše hry na PC a konzolích.',
    updated: 'Naposledy aktualizováno: listopad 2026',
    published: 'Poprvé zveřejněno: březen 2025',
    contentsLabel: 'Obsah',
    sections: [
      {
        id: 'who-we-are',
        title: 'Kdo jsme',
        nav: 'Kdo jsme',
        blocks: [
          {
            type: 'p',
            text: 'Flying Rat Studio („my“, „nás“, „naše“) je nezávislý vývojář a vydavatel videoher. Tyto zásady vysvětlují, jaké informace shromažďujeme, když hrajete naše hry na PC a konzolových platformách, proč je shromažďujeme a jaká máte práva.',
          },
          {
            type: 'p',
            text: 'Vztahují se na hry, které sami vydáváme. Na hry, na kterých pracujeme pro jiná studia a vydavatele, se vztahují zásady ochrany soukromí těchto společností.',
          },
          {
            type: 'p',
            text: 'Flying Rat Studio provozuje níže uvedená společnost, která je správcem údajů pro zpracování popsané v těchto zásadách.',
          },
          {
            type: 'details',
            rows: [
              { label: 'Správce', value: 'GADEN ALPHA s.r.o.' },
              { label: 'IČO', value: '09949194' },
              { label: 'Sídlo', value: 'Polní 21, 252 64 Velké Přílepy' },
              {
                label: 'Zápis',
                value: 'Obchodní rejstřík vedený Městským soudem v Praze, sp. zn. C 345227',
              },
              { label: 'Kontakt pro ochranu soukromí', value: PRIVACY_EMAIL, href: PRIVACY_MAILTO },
            ],
          },
        ],
      },
      {
        id: 'data-we-collect',
        title: 'Jaká data shromažďujeme',
        nav: 'Data',
        blocks: [
          {
            type: 'p',
            text: 'Shromažďujeme omezené množství dat, abychom mohli naše hry zlepšovat a lépe rozuměli tomu, jak se hrají. Neshromažďujeme platební údaje a naše hry nevyžadují registraci účtu přímo u nás.',
          },
          { type: 'h3', text: 'Analytická a telemetrická data' },
          { type: 'p', text: 'Při hraní našich her můžeme automaticky shromažďovat:' },
          {
            type: 'list',
            items: [
              'Herní statistiky, například dokončené úrovně, délku relace a akce ve hře',
              'Metriky výkonu hry, například snímkovou frekvenci, hlášení pádů a chybové logy',
              'Informace o zařízení a platformě, například verzi operačního systému a hardwarové specifikace',
              'Informace o verzi hry a buildu',
              'Agregované vzorce hraní a využívání funkcí',
            ],
          },
          {
            type: 'p',
            text: 'Tato data jsou anonymizována již při sběru. Nepřiřazujeme ani neukládáme žádné uživatelské identifikátory, identifikátory zařízení ani jiná data, podle kterých by vás bylo možné identifikovat, a pracujeme výhradně s agregovanými daty.',
          },
          {
            type: 'p',
            text: 'Odeslání těchto dat přes internet nutně znamená, že se k serveru, který je přijímá, dostane vaše IP adresa. S telemetrickými daty ji neukládáme a nepoužíváme ji k vaší identifikaci.',
          },
          { type: 'h3', text: 'Data od platforem' },
          {
            type: 'p',
            text: 'Pokud hrajete prostřednictvím služby Steam nebo konzolové platformy, jako je PlayStation, Xbox nebo Nintendo, shromažďuje platforma data podle vlastních zásad ochrany soukromí a sama za ně odpovídá. Od těchto platforem můžeme získat omezené agregované informace, například statistiky achievementů nebo hlášení pádů, v rozsahu, který umožňují jejich vývojářské smlouvy. Jejich zásady najdete zde:',
          },
          {
            type: 'links',
            items: [
              { label: 'Zásady ochrany soukromí služby Steam', href: platformPolicies.steam },
              { label: 'Zásady ochrany soukromí PlayStation', href: platformPolicies.playstation },
              { label: 'Zásady ochrany soukromí Xbox', href: platformPolicies.xbox },
              { label: 'Zásady ochrany soukromí Nintendo', href: platformPolicies.nintendo },
            ],
          },
        ],
      },
      {
        id: 'how-we-use-data',
        title: 'Jak data používáme',
        nav: 'Použití',
        blocks: [
          { type: 'p', text: 'Analytická a telemetrická data používáme k tomu, abychom:' },
          {
            type: 'list',
            items: [
              'Nacházeli a opravovali chyby, pády a problémy s výkonem',
              'Pochopili, které funkce a obsah hráči využívají nejvíce',
              'Vyvažovali hratelnost a zlepšovali celkovou kvalitu her',
              'Plánovali budoucí aktualizace, patche a nový obsah',
              'Vytvářeli agregované a anonymizované přehledy o tom, jak se naše hry používají',
            ],
          },
          {
            type: 'p',
            text: 'Vaše data neprodáváme, nepronajímáme ani neposkytujeme třetím stranám pro marketingové nebo reklamní účely. Nepoužíváme je k automatizovanému rozhodování o vás ani k vytváření vašeho profilu.',
          },
        ],
      },
      {
        id: 'legal-basis',
        title: 'Právní základ',
        blocks: [
          {
            type: 'p',
            text: 'Protože jsou výše popsaná analytická a telemetrická data anonymní, nepovažujeme je za osobní údaje. Pokud by některá z nich byla podle obecného nařízení o ochraně osobních údajů (GDPR) nebo britského GDPR osobními údaji, zpracováváme je na základě našeho oprávněného zájmu (čl. 6 odst. 1 písm. f) GDPR). Tímto zájmem je stabilita našich her a zlepšování jejich kvality.',
          },
          {
            type: 'p',
            text: 'Pokud zákon vyžaduje, abychom před sběrem analytických dat získali váš souhlas, nejprve vás o něj požádáme. Udělený souhlas můžete kdykoli odvolat. Odvoláním není dotčena zákonnost zpracování, které proběhlo před ním.',
          },
        ],
      },
      {
        id: 'data-sharing',
        title: 'S kým data sdílíme',
        blocks: [
          {
            type: 'p',
            text: 'Omezené množství dat můžeme sdílet s poskytovateli služeb, kteří nám pomáhají provozovat naše hry a analyzovat jejich výkon, například s nástroji pro analytiku a hlášení pádů. Jednají podle našich pokynů a jsou smluvně zavázáni zachovávat důvěrnost dat a používat je pouze pro naše účely.',
          },
          {
            type: 'p',
            text: 'Nad tento rámec osobní údaje s třetími stranami nesdílíme, ledaže nám to ukládá zákon.',
          },
        ],
      },
      {
        id: 'international-transfers',
        title: 'Předávání mimo EHP',
        blocks: [
          {
            type: 'p',
            text: 'Někteří naši poskytovatelé služeb mohou data zpracovávat na serverech mimo Evropský hospodářský prostor. Pokud se to týká osobních údajů, zajistíme, aby se na předání vztahovala záruka uznaná GDPR: rozhodnutí Evropské komise o odpovídající ochraně nebo standardní smluvní doložky vydané Komisí. Podrobnosti vám na požádání sdělíme.',
          },
        ],
      },
      {
        id: 'data-retention',
        title: 'Jak dlouho data uchováváme',
        blocks: [
          {
            type: 'p',
            text: 'Analytická a telemetrická data uchováváme pouze po dobu nezbytnou k naplnění účelů popsaných v těchto zásadách. Agregovaná a anonymizovaná data mohou být uchovávána neomezeně dlouho, protože je již nelze spojit s žádnou konkrétní osobou. Jakmile data nejsou potřeba, smažeme je nebo anonymizujeme.',
          },
        ],
      },
      {
        id: 'your-rights',
        title: 'Vaše práva',
        nav: 'Vaše práva',
        blocks: [
          {
            type: 'p',
            text: 'Pokud se na vás vztahuje GDPR nebo britské GDPR, máte právo:',
          },
          {
            type: 'list',
            items: [
              'Zjistit, zda o vás zpracováváme osobní údaje, a získat jejich kopii (právo na přístup)',
              'Nechat opravit nepřesné údaje (právo na opravu)',
              'Nechat své údaje vymazat (právo na výmaz)',
              'Požadovat omezení jejich zpracování',
              'Získat své údaje v přenositelném formátu, pokud se toto právo uplatní',
              'Kdykoli odvolat souhlas, pokud zpracování probíhá na jeho základě',
            ],
          },
          { type: 'h3', text: 'Právo vznést námitku' },
          {
            type: 'p',
            text: 'Máte právo kdykoli vznést z důvodů týkajících se vaší konkrétní situace námitku proti zpracování, které opíráme o náš oprávněný zájem. Pokud námitku vznesete, zpracování ukončíme, ledaže pro jeho pokračování máme závažné oprávněné důvody.',
          },
          { type: 'h3', text: 'Jak práva uplatnit' },
          {
            type: 'p',
            text: 'Napište nám na e-mail uvedený v části Kontakt. Odpovíme do jednoho měsíce a nic si za to neúčtujeme. Protože s telemetrií neukládáme žádné identifikátory, obvykle nedokážeme určit, která data se vás týkají a zda vůbec nějaká. Pokud to tak bude, sdělíme vám to.',
          },
          { type: 'h3', text: 'Stížnosti' },
          {
            type: 'p',
            text: 'Můžete podat stížnost u dozorového úřadu, zejména v zemi, kde žijete nebo pracujete. V České republice, kde sídlíme, je jím:',
          },
          {
            type: 'details',
            rows: [
              { label: 'Úřad', value: 'Úřad pro ochranu osobních údajů' },
              { label: 'Adresa', value: 'Pplk. Sochora 27, 170 00 Praha 7' },
              { label: 'Web', value: 'uoou.gov.cz', href: AUTHORITY_URL },
            ],
          },
        ],
      },
      {
        id: 'changes',
        title: 'Změny těchto zásad',
        blocks: [
          {
            type: 'p',
            text: 'Tyto zásady můžeme aktualizovat, aby odpovídaly změnám v našich postupech nebo v právních předpisech. V takovém případě změníme datum „Naposledy aktualizováno“ v horní části stránky. Pokud se změna podstatně dotkne toho, jak s vašimi daty nakládáme, na této stránce na ni zřetelně upozorníme.',
          },
        ],
      },
      {
        id: 'contact',
        title: 'Kontakt',
        nav: 'Kontakt',
        blocks: [
          {
            type: 'p',
            text: 'S jakýmkoli dotazem nebo žádostí ohledně těchto zásad nebo vašich dat se na nás obraťte:',
          },
          {
            type: 'details',
            rows: [
              { label: 'Společnost', value: 'GADEN ALPHA s.r.o. (Flying Rat Studio)' },
              { label: 'E-mail', value: PRIVACY_EMAIL, href: PRIVACY_MAILTO },
              { label: 'Adresa', value: 'Polní 21, 252 64 Velké Přílepy' },
              { label: 'Web', value: 'www.flying-rat.studio', href: WEBSITE_URL },
            ],
          },
        ],
      },
    ],
  }),
  ja: {
    eyebrow: 'Flying Rat Studio',
    title: 'プライバシーポリシー',
    description:
      'PCやコンソールで当社のゲームをプレイする際に、Flying Rat Studioが情報をどのように取り扱うかについて。',
    updated: '最終更新：2026年11月',
    published: '初版公開：2025年3月',
    contentsLabel: '目次',
    sections: [
      {
        id: 'who-we-are',
        title: '当社について',
        nav: '当社について',
        blocks: [
          {
            type: 'p',
            text: 'Flying Rat Studio（以下「当社」）は、独立系のビデオゲーム開発会社であり、パブリッシャーです。本ポリシーでは、PCおよびコンソールプラットフォームで当社のゲームをプレイする際に、当社がどのような情報を収集するのか、なぜ収集するのか、そしてお客様にどのような権利があるのかを説明します。',
          },
          {
            type: 'p',
            text: '本ポリシーは、当社が自らパブリッシングするゲームに適用されます。他のスタジオやパブリッシャーのために当社が開発に携わるゲームには、それぞれの会社のプライバシーポリシーが適用されます。',
          },
          {
            type: 'p',
            text: 'Flying Rat Studioは下記の会社が運営しており、同社が本ポリシーに記載する処理についての管理者です。',
          },
          {
            type: 'details',
            rows: [
              { label: '管理者', value: 'GADEN ALPHA s.r.o.' },
              { label: '会社識別番号（IČO）', value: '09949194' },
              {
                label: '登記上の所在地',
                value: 'Polní 21, 252 64 Velké Přílepy, Czech Republic',
              },
              {
                label: '登記',
                value: 'プラハ市裁判所が管理する商業登記簿、ファイル番号 C 345227',
              },
              { label: 'プライバシーに関する連絡先', value: PRIVACY_EMAIL, href: PRIVACY_MAILTO },
            ],
          },
          {
            type: 'p',
            text: '本ページは、英語版のプライバシーポリシーを日本語に翻訳したものです。',
          },
        ],
      },
      {
        id: 'data-we-collect',
        title: '収集する情報',
        nav: 'データ',
        blocks: [
          {
            type: 'p',
            text: '当社は、ゲームを改善し、どのようにプレイされているかを理解するために、限られた量のデータを収集します。支払い情報は収集しません。また、当社のゲームでは、当社へのアカウント登録は必要ありません。',
          },
          { type: 'h3', text: '分析とテレメトリ' },
          {
            type: 'p',
            text: '当社のゲームをプレイする際に、以下の情報を自動的に収集することがあります。',
          },
          {
            type: 'list',
            items: [
              'ゲームプレイの統計情報（クリアしたレベル、セッションの長さ、ゲーム内での操作など）',
              'ゲームのパフォーマンス指標（フレームレート、クラッシュレポート、エラーログなど）',
              'デバイスとプラットフォームの情報（オペレーティングシステムのバージョン、ハードウェアの仕様など）',
              'ゲームのバージョンとビルドの情報',
              '集計されたプレイ傾向と機能の利用状況',
            ],
          },
          {
            type: 'p',
            text: 'このデータは、収集の時点で匿名化されます。当社は、ユーザー識別子、デバイス識別子、その他お客様個人を特定できるデータを割り当てることも保存することもなく、集計されたデータのみを扱います。',
          },
          {
            type: 'p',
            text: 'このデータをインターネット経由で送信する際には、必然的に、お客様のIPアドレスが受信側のサーバーに届きます。当社は、IPアドレスをテレメトリと一緒に保存することも、お客様の特定に使用することもありません。',
          },
          { type: 'h3', text: 'プラットフォームからのデータ' },
          {
            type: 'p',
            text: 'Steam、またはPlayStation、Xbox、Nintendoなどのコンソールプラットフォームを通じてプレイする場合、プラットフォームは自らのプライバシーポリシーに基づいてデータを収集し、そのデータについて責任を負います。当社は、各プラットフォームの開発者契約が認める範囲で、実績の統計やクラッシュレポートなど、限定的な集計情報を受け取ることがあります。各社のポリシーはこちらです。',
          },
          {
            type: 'links',
            items: [
              { label: 'Steamのプライバシーポリシー', href: platformPolicies.steam },
              { label: 'PlayStationのプライバシーポリシー', href: platformPolicies.playstation },
              { label: 'Xboxのプライバシーポリシー', href: platformPolicies.xbox },
              { label: 'Nintendoのプライバシーポリシー', href: platformPolicies.nintendo },
            ],
          },
        ],
      },
      {
        id: 'how-we-use-data',
        title: '利用目的',
        nav: '利用',
        blocks: [
          { type: 'p', text: '当社は、分析およびテレメトリのデータを以下の目的で利用します。' },
          {
            type: 'list',
            items: [
              'バグ、クラッシュ、パフォーマンスの問題を特定し、修正するため',
              'プレイヤーがどの機能やコンテンツを最もよく利用しているかを理解するため',
              'ゲームプレイのバランスを調整し、ゲーム全体の品質を高めるため',
              '今後のアップデート、パッチ、新しいコンテンツを計画するため',
              '当社のゲームの利用状況について、集計・匿名化されたレポートを作成するため',
            ],
          },
          {
            type: 'p',
            text: '当社は、マーケティングや広告を目的として、お客様のデータを第三者に販売、貸与、交換することはありません。また、お客様についての自動化された意思決定や、プロファイルの作成に利用することもありません。',
          },
        ],
      },
      {
        id: 'legal-basis',
        title: '法的根拠',
        blocks: [
          {
            type: 'p',
            text: '上記の分析およびテレメトリのデータは匿名であるため、当社はこれを個人データとして扱っていません。その一部がEU一般データ保護規則（GDPR）または英国GDPRのもとで個人データに該当する場合には、当社の正当な利益（GDPR第6条第1項(f)）に基づいて処理します。その利益とは、当社のゲームを安定させ、品質を向上させることです。',
          },
          {
            type: 'p',
            text: '分析データの収集前にお客様の同意が法律上必要な場合は、まず同意をお願いします。同意された場合も、いつでも撤回できます。撤回は、それ以前に行われた処理には影響しません。',
          },
        ],
      },
      {
        id: 'data-sharing',
        title: 'データの共有先',
        blocks: [
          {
            type: 'p',
            text: '当社は、クラッシュレポートや分析のツールなど、ゲームの運営とパフォーマンスの分析を支援するサービス提供者と、限定的なデータを共有することがあります。これらの提供者は当社の指示に従って行動し、データの機密を保持し、当社のためにのみ使用する契約上の義務を負っています。',
          },
          {
            type: 'p',
            text: 'それ以外には、法律で求められる場合を除き、個人データを第三者と共有することはありません。',
          },
        ],
      },
      {
        id: 'international-transfers',
        title: 'EEA域外への移転',
        blocks: [
          {
            type: 'p',
            text: '当社のサービス提供者の一部は、欧州経済領域（EEA）の外にあるサーバーでデータを処理することがあります。それが個人データを含む場合、当社は、GDPRが認める保護措置、すなわち欧州委員会の十分性認定、または同委員会の標準契約条項によって移転が保護されるようにします。詳細は当社までお問い合わせください。',
          },
        ],
      },
      {
        id: 'data-retention',
        title: '保存期間',
        blocks: [
          {
            type: 'p',
            text: '当社は、分析およびテレメトリのデータを、本ポリシーに記載する目的に必要な期間に限って保存します。集計・匿名化されたデータは、もはや個人と結びつけることができないため、無期限に保存することがあります。データが不要になった場合は、削除または匿名化します。',
          },
        ],
      },
      {
        id: 'your-rights',
        title: 'お客様の権利',
        nav: '権利',
        blocks: [
          {
            type: 'p',
            text: 'GDPRまたは英国GDPRがお客様に適用される場合、お客様には以下の権利があります。',
          },
          {
            type: 'list',
            items: [
              '当社がお客様の個人データを保有しているかどうかを確認し、その写しを受け取ること（アクセス）',
              '不正確なデータを訂正させること（訂正）',
              'ご自身のデータを削除させること（消去）',
              '処理を制限させること',
              '該当する場合に、持ち運び可能な形式でデータを受け取ること',
              '当社が同意に基づいて処理している場合に、いつでも同意を撤回すること',
            ],
          },
          { type: 'h3', text: '異議を述べる権利' },
          {
            type: 'p',
            text: 'お客様には、ご自身の特別な状況に関する理由に基づき、当社が正当な利益を根拠として行う処理に対して、いつでも異議を述べる権利があります。異議が述べられた場合、当社は、継続するためのやむを得ない正当な根拠がない限り、処理を停止します。',
          },
          { type: 'h3', text: '権利の行使方法' },
          {
            type: 'p',
            text: '「お問い合わせ」セクションに記載のアドレスまでメールでご連絡ください。1か月以内に、無料で回答します。当社はテレメトリに識別子を保存していないため、通常は、どのデータがお客様に関するものか（そもそも該当するデータがあるか）を特定できません。その場合は、その旨をお伝えします。',
          },
          { type: 'h3', text: '苦情の申し立て' },
          {
            type: 'p',
            text: 'お客様は、データ保護機関、特にお住まいの国または勤務先の国の機関に、苦情を申し立てることができます。当社が拠点を置くチェコ共和国では、以下の機関がこれにあたります。',
          },
          {
            type: 'details',
            rows: [
              {
                label: '機関',
                value: 'チェコ個人データ保護局（Úřad pro ochranu osobních údajů）',
              },
              { label: '住所', value: 'Pplk. Sochora 27, 170 00 Praha 7, Czech Republic' },
              { label: 'ウェブサイト', value: 'uoou.gov.cz', href: AUTHORITY_URL },
            ],
          },
        ],
      },
      {
        id: 'changes',
        title: '本ポリシーの変更',
        blocks: [
          {
            type: 'p',
            text: '当社は、当社の取り扱いや法律の変更を反映するため、本ポリシーを更新することがあります。その際は、このページ上部の「最終更新」の日付を変更します。変更がお客様のデータの取り扱いに重大な影響を与える場合は、このページでわかりやすくお知らせします。',
          },
        ],
      },
      {
        id: 'contact',
        title: 'お問い合わせ',
        nav: 'お問い合わせ',
        blocks: [
          {
            type: 'p',
            text: '本ポリシーやお客様のデータに関するご質問やご請求は、以下までご連絡ください。',
          },
          {
            type: 'details',
            rows: [
              { label: '会社名', value: 'GADEN ALPHA s.r.o.（Flying Rat Studio）' },
              { label: 'メール', value: PRIVACY_EMAIL, href: PRIVACY_MAILTO },
              { label: '郵送', value: 'Polní 21, 252 64 Velké Přílepy, Czech Republic' },
              { label: 'ウェブサイト', value: 'www.flying-rat.studio', href: WEBSITE_URL },
            ],
          },
        ],
      },
    ],
  },
};
