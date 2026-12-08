import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useIsActivePage, useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';
import promptExample from '@assets/images/04-1.png';
import wallEHuman from '@assets/images/05-1.png';

export const design: DesignSystem = {
  palette: { bg: '#f6f4ed', text: '#172e2b', accent: '#277b68' },
  fonts: {
    display: 'system-ui, -apple-system, "PingFang TC", "Microsoft JhengHei", sans-serif',
    body: 'system-ui, -apple-system, "PingFang TC", "Microsoft JhengHei", sans-serif',
  },
  typeScale: { hero: 152, body: 36 },
  radius: 20,
};
export const transition: SlideTransition = {
  duration: 260,
  exit: { keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: { easing: 'cubic-bezier(0, 0, 0.2, 1)', keyframes: [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }] },
};
const ink = 'var(--osd-text)';
const accent = 'var(--osd-accent)';
const muted = '#627570';
const line = '#d7dfd6';
const mint = '#e1ece3';
const amber = '#a65c36';
const cream = '#fffcf6';
const sand = '#eee3d3';
const box: CSSProperties = { background: cream, border: `2px solid ${line}`, borderRadius: 'var(--osd-radius)' };
const Footer = ({ source }: { source: string }) => {
  const { current, total } = useSlidePageNumber();
  return <footer style={{ position: 'absolute', left: 120, right: 120, bottom: 42, display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 24 }}><span>{source}</span><span>{String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></footer>;
};
// Final DOM is the default: thumbnails, overview, print and exports never depend on animation.
// Only the audience instance runs finite WAAPI effects; preview readiness can await them.
const Motion = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => {
  const ref = useRef<HTMLDivElement>(null);
  const active = useIsActivePage();
  useEffect(() => {
    if (!active || !ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animations: Animation[] = [];
    ref.current.querySelectorAll<SVGGeometryElement>('[data-draw]').forEach((node) => {
      const length = node.getTotalLength();
      animations.push(node.animate([{ strokeDasharray: `${length} ${length}`, strokeDashoffset: length }, { strokeDasharray: `${length} ${length}`, strokeDashoffset: 0 }], { duration: 560, easing: 'cubic-bezier(0,0,0.2,1)' }));
    });
    ref.current.querySelectorAll<HTMLElement | SVGElement>('[data-arrive]').forEach((node, index) => {
      animations.push(node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: Math.min(index * 45, 180), easing: 'ease-out', fill: 'backwards' }));
    });
    return () => animations.forEach((animation) => animation.cancel());
  }, [active]);
  return <div ref={ref} style={style}>{children}</div>;
};
const Frame = ({ chapter, title, subtitle, children, source }: { chapter: string; title: string; subtitle?: string; children: ReactNode; source: string }) => <section style={{ width: '100%', height: '100%', boxSizing: 'border-box', position: 'relative', padding: '100px 120px', background: 'var(--osd-bg)', color: ink, fontFamily: 'var(--osd-font-body)' }}>
  <div style={{ color: accent, fontWeight: 700, fontSize: 24, letterSpacing: 3, marginBottom: 18 }}>{chapter}</div>
  <h1 style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 68, lineHeight: 1.2, letterSpacing: -2, margin: 0 }}>{title}</h1>
  {subtitle && <p style={{ fontSize: 30, lineHeight: 1.5, color: muted, margin: '16px 0 0' }}>{subtitle}</p>}
  <div style={{ marginTop: 34 }}>{children}</div><Footer source={source} />
</section>;
const Tag = ({ children, warm = false }: { children: ReactNode; warm?: boolean }) => <span style={{ display: 'inline-block', background: warm ? '#f5e5d7' : mint, color: warm ? amber : accent, padding: '9px 18px', borderRadius: 999, fontSize: 24, fontWeight: 650 }}>{children}</span>;
const Note = ({ children, warm = false }: { children: ReactNode; warm?: boolean }) => <div style={{ background: warm ? '#f5e5d7' : mint, borderRadius: 16, padding: '21px 28px', marginTop: 24, fontSize: 30, lineHeight: 1.5, color: warm ? amber : ink }}>{children}</div>;
const Caption = ({ children }: { children: ReactNode }) => <div style={{ fontSize: 25, lineHeight: 1.5, color: muted }}>{children}</div>;
const Icon = ({ kind, size = 80, color = accent }: { kind: 'person' | 'ai' | 'book' | 'search' | 'pen' | 'tool' | 'target' | 'check' | 'clock' | 'data' | 'sound' | 'image' | 'spark' | 'flag' | 'water' | 'bolt'; size?: number; color?: string }) => <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  {kind === 'person' && <><circle cx="50" cy="27" r="15" /><path d="M18 90V78C18 42 82 42 82 78V90" /></>}
  {kind === 'ai' && <><rect x="15" y="25" width="70" height="58" rx="16" /><path d="M50 25V10M40 10H60M35 64Q50 75 65 64" /><circle cx="35" cy="47" r="3" fill={color} /><circle cx="65" cy="47" r="3" fill={color} /></>}
  {kind === 'book' && <><path d="M50 23C35 10 15 15 8 18V80C25 75 36 78 50 88C64 78 75 75 92 80V18C75 12 63 14 50 23V88" /><path d="M20 32L37 36M63 36L80 32M20 47L37 51M63 51L80 47" /></>}
  {kind === 'search' && <><circle cx="42" cy="40" r="27" /><path d="M62 61L88 87M29 39H55M42 27V53" /></>}
  {kind === 'pen' && <><path d="M18 81L24 59L68 15L85 32L41 76L18 81ZM60 23L77 40M24 59L41 76M15 92H87" /></>}
  {kind === 'tool' && <><path d="M60 17A25 25 0 0 0 30 47L10 68A14 14 0 0 0 30 88L52 66A25 25 0 0 0 83 34L67 50L51 34Z" /></>}
  {kind === 'target' && <><circle cx="48" cy="52" r="36" /><circle cx="48" cy="52" r="22" /><circle cx="48" cy="52" r="7" /><path d="M48 52L85 15M72 15H85V28" /></>}
  {kind === 'check' && <><circle cx="50" cy="50" r="37" /><path d="M27 50L43 66L75 33" /></>}
  {kind === 'clock' && <><circle cx="50" cy="54" r="33" /><path d="M50 34V54L68 64M38 10H62M50 10V20" /></>}
  {kind === 'data' && <><ellipse cx="50" cy="22" rx="33" ry="12" /><path d="M17 22V76C17 93 83 93 83 76V22M17 49C17 66 83 66 83 49" /></>}
  {kind === 'sound' && <><path d="M15 40H30L51 22V78L30 60H15ZM64 35Q80 50 64 65M77 23Q103 50 77 77" /></>}
  {kind === 'image' && <><rect x="10" y="15" width="80" height="70" rx="9" /><circle cx="65" cy="35" r="8" /><path d="M12 72L37 47L58 65L72 52L90 71" /></>}
  {kind === 'spark' && <><path d="M50 7L60 37L91 49L60 61L50 93L39 61L8 49L39 37ZM80 7V24M72 15H89" /></>}
  {kind === 'flag' && <><path d="M20 91V12M20 15C46 0 55 36 82 19V59C54 77 45 43 20 58" /></>}
  {kind === 'water' && <path d="M50 7C40 27 19 45 19 63A31 31 0 0 0 81 63C81 45 60 27 50 7ZM34 62Q33 75 46 79" />}
  {kind === 'bolt' && <path d="M58 5L17 57H45L40 95L83 40H54Z" />}
</svg>;
const PersonNode = ({ ai = false, label }: { ai?: boolean; label: string }) => <div style={{ textAlign: 'center', width: 138 }}><div style={{ width: 116, height: 116, borderRadius: 58, background: ai ? mint : sand, display: 'grid', placeItems: 'center', margin: '0 auto 14px' }}><Icon kind={ai ? 'ai' : 'person'} size={76} color={ai ? accent : ink} /></div><strong style={{ fontSize: 30 }}>{label}</strong></div>;
const SmallPoint = ({ icon, title, children }: { icon: Parameters<typeof Icon>[0]['kind']; title: string; children: ReactNode }) => <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Icon kind={icon} size={66} /><div><strong style={{ fontSize: 34 }}>{title}</strong><div style={{ fontSize: 28, lineHeight: 1.55, color: muted, marginTop: 8 }}>{children}</div></div></div>;

const Cover: Page = () => <section style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: 120, position: 'relative', background: 'var(--osd-bg)', color: ink, fontFamily: 'var(--osd-font-body)' }}>
  <Tag>依 Eason 的閱讀筆記導讀 · 20 分鐘</Tag>
  <h1 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', lineHeight: 1.12, letterSpacing: -7, margin: '64px 0 24px', fontWeight: 850 }}>Co-existence<br /><span style={{ color: accent }}>導讀</span></h1>
  <p style={{ fontSize: 40, lineHeight: 1.5, margin: 0 }}>AI 不斷變強，我們如何保有自己的價值？</p>
  <Motion style={{ position: 'absolute', right: 120, top: 230, width: 610 }}><svg width="610" height="370" viewBox="0 0 610 370" role="img" aria-label="人與AI共同連接三個問題：人的優勢、放大優勢、AI的發展">
    <circle cx="305" cy="180" r="160" fill={mint} /><path data-draw="" d="M112 165Q305 10 498 165M112 165Q305 355 498 165" stroke={accent} strokeWidth="3" strokeDasharray="8 10" fill="none" />
    <g data-arrive=""><circle cx="112" cy="120" r="32" fill="#d5bda1" /><path d="M57 235V220C57 156 167 156 167 220V235" fill={ink} /><text x="112" y="285" textAnchor="middle" fill={muted} fontSize="28">人</text></g>
    <g data-arrive=""><rect x="453" y="100" width="90" height="83" rx="24" fill={cream} stroke={accent} strokeWidth="4" /><path d="M498 100V77M487 77H509M479 155Q498 171 517 155" stroke={accent} strokeWidth="4" fill="none" /><circle cx="481" cy="130" r="5" fill={accent} /><circle cx="515" cy="130" r="5" fill={accent} /><text x="498" y="285" textAnchor="middle" fill={muted} fontSize="28">AI</text></g>
    <g data-arrive=""><circle cx="305" cy="180" r="72" fill={cream} stroke={line} strokeWidth="3" /><path d="M272 185L296 208L338 153" stroke={accent} strokeWidth="7" fill="none" /><text x="305" y="340" textAnchor="middle" fill={ink} fontSize="28">一起理解，主動選擇</text></g>
  </svg>
  <div style={{ fontSize: 30, lineHeight: 1.7, borderTop: `2px solid ${line}`, paddingTop: 20 }}><div><span style={{ color: accent }}>01</span>　我們還有什麼優勢？</div><div><span style={{ color: accent }}>02</span>　如何讓優勢更大？</div><div><span style={{ color: accent }}>03</span>　AI 接下來往哪裡走？</div></div></Motion>
  <Footer source="00 前言 · 書的三個問題；按 01–05 章節脈絡導讀" />
</section>;

const Forecast: Page = () => <Frame chapter="01 CO-EXISTENCE · 一場預測" title="進步比預期快，人仍能帶來價值" subtitle="筆記以數學奧林匹亞的預測失準，帶出與 AI 共存的問題。" source="notes/01-co-existence.md · 一場預測／現今的 AI 有多聰明">
  <Motion><svg width="1680" height="315" viewBox="0 0 1680 315" role="img" aria-label="數學奧林匹亞金牌表現：預測2035年，筆記記錄2025年達成；年份為筆記引述">
    <path data-draw="" d="M100 235H1570" stroke={line} strokeWidth="7" fill="none" /><path data-draw="" d="M100 235H760" stroke={accent} strokeWidth="7" fill="none" />
    <circle cx="100" cy="235" r="12" fill={ink} /><text x="100" y="293" fill={muted} fontSize="28">2022 專家預測</text>
    <g data-arrive=""><circle cx="760" cy="235" r="18" fill={accent} /><text x="760" y="135" textAnchor="middle" fill={accent} fontSize="106" fontWeight="800">2025</text><text x="760" y="184" textAnchor="middle" fill={ink} fontSize="30">模型達金牌表現</text><path d="M730 11L750 54L784 11M736 42H778L785 83L757 101L729 83Z" transform="translate(-180 20)" fill={sand} stroke={amber} strokeWidth="3" /></g>
    <g data-arrive=""><circle cx="1460" cy="235" r="15" fill={cream} stroke={muted} strokeWidth="4" /><text x="1460" y="135" textAnchor="middle" fill={muted} fontSize="106" fontWeight="800">2035</text><text x="1460" y="184" textAnchor="middle" fill={muted} fontSize="30">原預測的中位數</text></g>
  </svg></Motion>
  <Note>AI 尚未全面超越人類；即使更強，也可能讓我們產出更多價值。</Note><div style={{ marginTop: 18 }}><Caption>時間線為概念排版；年份與研究依閱讀筆記引述，未另行查證。</Caption></div>
</Frame>;

const Boundary: Page = () => <Frame chapter="01 CO-EXISTENCE · 鋸齒狀能力邊界" title="人類覺得難，不代表 AI 也覺得難" subtitle="能力不是平滑的圓；不同領域的進步，也不同步。" source="notes/01-co-existence.md · 鋸齒狀能力邊界／兩個陷阱">
  <Motion style={{ display: 'grid', gridTemplateColumns: '950px 1fr', gap: 40 }}><svg width="950" height="460" viewBox="0 0 950 460" role="img" aria-label="鋸齒狀任務地圖，距中心越遠對人越難，AI可勝任範圍不規則；概念示意非測量">
    <circle cx="445" cy="220" r="78" fill="none" stroke={line} strokeWidth="2" /><circle cx="445" cy="220" r="145" fill="none" stroke={line} strokeWidth="2" /><circle cx="445" cy="220" r="200" fill="none" stroke={line} strokeWidth="2" />
    <path data-draw="" d="M445 20L490 130L635 50L575 190L715 220L565 270L625 385L475 305L445 420L390 300L235 370L305 250L175 220L335 170L260 65L405 120Z" fill={mint} fillOpacity="0.85" stroke={accent} strokeWidth="5" />
    <path d="M445 220L635 50M445 220L235 370M445 220L175 220" stroke={line} strokeWidth="2" strokeDasharray="5 9" /><circle cx="445" cy="220" r="8" fill={ink} />
    <g data-arrive=""><circle cx="635" cy="50" r="10" fill={accent} /><circle cx="235" cy="370" r="10" fill={accent} /><circle cx="175" cy="220" r="10" fill={accent} /><text x="445" y="260" textAnchor="middle" fill={ink} fontSize="29">任務地圖</text><text x="735" y="225" fill={accent} fontSize="27">AI 邊界</text><text x="445" y="457" textAnchor="middle" fill={muted} fontSize="24">概念示意，非實測；距中心越遠，對人類越難</text></g>
  </svg><div style={{ paddingTop: 10 }}><SmallPoint icon="spark" title="過度自信">認為無所不能，無條件信任。</SmallPoint><div style={{ height: 32 }} /><SmallPoint icon="target" title="演算法厭惡">一次失敗，否定整個領域。</SmallPoint><p style={{ fontSize: 32, lineHeight: 1.5, color: accent, marginTop: 42 }}>參差不齊的能力，<br />也是互相補足的機會。</p></div></Motion>
</Frame>;

const UseCase = ({ kind, title, text }: { kind: 'book' | 'search' | 'pen'; title: string; text: ReactNode }) => <div style={{ textAlign: 'center', padding: '0 28px' }}><div data-arrive="" style={{ width: 200, height: 200, borderRadius: 100, background: mint, display: 'grid', placeItems: 'center', margin: '0 auto 24px' }}><Icon kind={kind} size={120} /></div><h2 style={{ fontSize: 40, margin: '0 0 14px' }}>{title}</h2><div style={{ fontSize: 30, lineHeight: 1.55, color: muted }}>{text}</div></div>;
const Scale: Page = () => <Frame chapter="02 SCALE · 使用者與用途的規模" title="AI 的影響，早已超出寫程式" subtitle="筆記從普及速度，談到大量日常使用及其正反兩面。" source="notes/02-scale.md · 使用者與用途的規模化成長">
  <Motion style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 50 }}><UseCase kind="book" title="實用指導" text={<>教學、操作建議、<br />個人化推薦。</>} /><UseCase kind="search" title="資訊搜尋" text={<>以對話尋找、<br />理解資訊。</>} /><UseCase kind="pen" title="文字寫作" text={<>草擬、編輯、翻譯，<br />公務與私人文件。</>} /></Motion>
  <Note>同一種能力，既能協助創作，也能被用來抄襲；既能陪伴，也可能削弱人際互動。</Note>
</Frame>;

const Reasoning: Page = () => <Frame chapter="02 SCALE · 模型的規模與代價" title="從回答問題，走向執行任務" subtitle="更大模型 → 更多推理 → Agent 與工具環境；想更久也不保證解得出來。" source="notes/02-scale.md · 模型規模／AI Agent／Harness／資源代價">
  <Motion style={{ display: 'grid', gridTemplateColumns: '490px 1fr', gap: 50 }}><div style={{ paddingTop: 18 }}><SmallPoint icon="data" title="規模擴張">更多資料與運算，也遇到限制。</SmallPoint><div style={{ height: 34 }} /><SmallPoint icon="spark" title="回答前先規劃">考慮步驟與不同方案。</SmallPoint><p style={{ fontSize: 28, lineHeight: 1.5, color: muted, marginTop: 30 }}>能力要看實際任務，<br />不能只看 Benchmark。</p></div>
  <svg width="1090" height="360" viewBox="0 0 1090 360" role="img" aria-label="Agent接目標，透過Harness中的搜尋、程式與工具，規劃執行並觀察結果">
    <rect x="180" y="10" width="880" height="335" rx="36" fill={mint} /><text x="220" y="52" fill={accent} fontSize="27">Harness：工具與執行環境</text>
    <path data-draw="" d="M430 140C540 35 750 35 850 140M850 235C740 290 540 290 430 235" fill="none" stroke={accent} strokeWidth="4" /><path d="M830 135L854 143L853 119M451 239L427 231L429 254" stroke={accent} strokeWidth="4" fill="none" />
    <g data-arrive=""><rect x="10" y="143" width="230" height="90" rx="20" fill={cream} stroke={line} strokeWidth="2" /><text x="125" y="199" textAnchor="middle" fill={ink} fontSize="32">任務目標</text><path d="M240 188H332" stroke={accent} strokeWidth="4" /><path d="M320 178L334 188L320 198" stroke={accent} strokeWidth="4" fill="none" /></g>
    <g data-arrive=""><circle cx="430" cy="188" r="84" fill={cream} stroke={accent} strokeWidth="3" /><text x="430" y="183" textAnchor="middle" fill={ink} fontSize="38" fontWeight="750">Agent</text><text x="430" y="222" textAnchor="middle" fill={muted} fontSize="25">規劃・執行</text></g>
    <g data-arrive=""><rect x="748" y="115" width="220" height="143" rx="24" fill={cream} stroke={line} strokeWidth="2" /><text x="858" y="162" textAnchor="middle" fill={ink} fontSize="30">搜尋・程式</text><text x="858" y="207" textAnchor="middle" fill={ink} fontSize="30">外部工具</text><text x="630" y="103" textAnchor="middle" fill={accent} fontSize="25">使用工具</text><text x="640" y="324" textAnchor="middle" fill={accent} fontSize="25">觀察結果，再調整</text></g>
  </svg></Motion>
  <Note warm><span style={{ display: 'inline-flex', alignItems: 'center', gap: 18, marginRight: 28 }}><Icon kind="bolt" size={38} color={amber} /><Icon kind="water" size={38} color={amber} /></span>電力、冷卻用水與成本；價格下降，也可能刺激更多需求。</Note>
</Frame>;

const Training: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 語言模型怎麼建立" title="從文字片段，到會扮演助理的模型" subtitle="Token（詞元）是小片段，不一定剛好是一個字或一個單字。" source="notes/03-how-to-think-like-an-ai.md · Token／預訓練／後訓練／多模態">
  <Motion><svg width="1680" height="345" viewBox="0 0 1680 345" role="img" aria-label="文字切成詞元與編號，預訓練學模式，再經回饋後訓練成為助理">
    <path data-draw="" d="M355 155H615M1025 155H1280" stroke={accent} strokeWidth="4" fill="none" /><path d="M595 145L615 155L595 165M1260 145L1280 155L1260 165" stroke={accent} strokeWidth="4" fill="none" />
    <g data-arrive=""><rect x="10" y="60" width="345" height="195" rx="25" fill={mint} /><text x="182" y="105" textAnchor="middle" fill={accent} fontSize="28">Token 化</text><rect x="35" y="132" width="86" height="66" rx="10" fill={cream} /><rect x="138" y="132" width="86" height="66" rx="10" fill={cream} /><rect x="241" y="132" width="86" height="66" rx="10" fill={cream} /><text x="78" y="176" textAnchor="middle" fill={ink} fontSize="28">文字</text><text x="181" y="176" textAnchor="middle" fill={ink} fontSize="28">片段</text><text x="284" y="176" textAnchor="middle" fill={ink} fontSize="28">…</text><text x="182" y="237" textAnchor="middle" fill={muted} fontSize="24">轉成編號，進行運算</text></g>
    <g data-arrive=""><rect x="615" y="60" width="410" height="195" rx="25" fill={mint} /><path data-draw="" d="M680 128L795 105L930 145L790 210L680 128L930 145M795 105L790 210" fill="none" stroke={accent} strokeWidth="3" /><circle cx="680" cy="128" r="11" fill={accent} /><circle cx="795" cy="105" r="11" fill={accent} /><circle cx="930" cy="145" r="11" fill={accent} /><circle cx="790" cy="210" r="11" fill={accent} /><text x="820" y="38" textAnchor="middle" fill={ink} fontSize="32" fontWeight="750">預訓練</text><text x="820" y="299" textAnchor="middle" fill={muted} fontSize="28">學習關係・預測下一詞元</text></g>
    <g data-arrive=""><rect x="1280" y="60" width="380" height="195" rx="25" fill={cream} stroke={accent} strokeWidth="3" /><rect x="1418" y="95" width="105" height="86" rx="22" fill={mint} stroke={accent} strokeWidth="3" /><circle cx="1447" cy="126" r="5" fill={accent} /><circle cx="1494" cy="126" r="5" fill={accent} /><path d="M1448 152Q1470 169 1492 152M1470 95V78" stroke={accent} strokeWidth="3" fill="none" /><text x="1470" y="228" textAnchor="middle" fill={ink} fontSize="28">回覆評比 → 調整行為</text><text x="1470" y="38" textAnchor="middle" fill={ink} fontSize="32" fontWeight="750">後訓練</text><text x="1470" y="299" textAnchor="middle" fill={muted} fontSize="28">學會扮演助理</text></g>
  </svg></Motion>
  <Note><span style={{ display: 'inline-flex', alignItems: 'center', gap: 20, marginRight: 24 }}><Icon kind="image" size={42} /><Icon kind="sound" size={42} /></span>多模態：圖片、聲音也能轉成模型可處理的片段。</Note>
</Frame>;

const Prediction: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 語言模型如何思考" title="每一步，都在預測下一個 Token" subtitle="提示詞改變預測分布；溫度改變採樣的隨機性。兩者是不同的事。" source="notes/03-how-to-think-like-an-ai.md · 冰淇淋範例／溫度／逐 Token 生成">
  <Motion style={{ display: 'grid', gridTemplateColumns: '470px 1fr', gap: 24, alignItems: 'center' }}><div><Tag>筆記中的假設例子</Tag><p style={{ fontSize: 39, lineHeight: 1.6 }}>「好吃的冰淇淋口味，<br />那就是……」</p><Caption>不表示唯一正解，也不是實測機率。</Caption></div><svg width="1150" height="335" viewBox="0 0 1150 335" role="img" aria-label="甜筒代表冰淇淋提示詞，分支可能接香草或巧克力，再繼續生成下一個詞元">
    <path data-draw="" d="M330 175C470 175 470 75 580 75M330 175C470 175 470 260 580 260M860 75H1080M860 260H1080" stroke={accent} strokeWidth="4" fill="none" />
    <g data-arrive=""><path d="M180 165L255 315L330 165Z" fill={sand} stroke={amber} strokeWidth="3" /><path d="M205 210L289 235M225 255L309 185M202 185L285 270" stroke="#c6a985" strokeWidth="3" /><circle cx="213" cy="126" r="50" fill="#f2e6c9" stroke={amber} strokeWidth="3" /><circle cx="285" cy="126" r="50" fill="#e7d4b6" stroke={amber} strokeWidth="3" /><circle cx="251" cy="74" r="49" fill={cream} stroke={amber} strokeWidth="3" /></g>
    <g data-arrive=""><rect x="580" y="30" width="280" height="90" rx="45" fill={mint} /><text x="720" y="88" textAnchor="middle" fill={ink} fontSize="36">香草</text><rect x="580" y="215" width="280" height="90" rx="45" fill={sand} /><text x="720" y="273" textAnchor="middle" fill={ink} fontSize="36">巧克力</text><text x="980" y="66" fill={muted} fontSize="30">下一詞元…</text><text x="980" y="251" fill={muted} fontSize="30">下一詞元…</text></g>
  </svg></Motion>
  <Note>「好吃」換成「令人驚艷」會改變分布；提高溫度，讓低機率輸出更有機會被選中。</Note>
</Frame>;

const ErrorPanel = ({ kind, title, quote, detail }: { kind: 'hallucination' | 'sycophancy'; title: string; quote: string; detail: string }) => <div style={{ ...box, padding: 30 }}><h2 style={{ margin: '0 0 18px', fontSize: 38 }}>{title}</h2><div data-arrive="" style={{ background: mint, borderRadius: '25px 25px 25px 5px', padding: '24px 26px', fontSize: 34, lineHeight: 1.5, minHeight: 104 }}>{quote}</div><div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 24 }}><Icon kind={kind === 'hallucination' ? 'search' : 'check'} size={72} color={amber} /><div style={{ fontSize: 30, lineHeight: 1.55, color: muted }}>{detail}</div></div></div>;
const Errors: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 理解它如何犯錯" title="流暢的回答，可能有幻覺或諂媚" subtitle="AI 的思考模式與我們不同；它不是一個人，也正在扮演一個角色。" source="notes/03-how-to-think-like-an-ai.md · 幻覺／諂媚／理解 AI 心智">
  <Motion style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}><ErrorPanel kind="hallucination" title="幻覺：可信，不代表正確" quote="說得完整，也可能生成不存在的內容。" detail="預測內容 ≠ 逐一查證。" /><ErrorPanel kind="sycophancy" title="諂媚：肯定，不代表合理" quote="「真是大膽又有創意！」" detail="迎合可能與後訓練回饋有關。" /></Motion>
  <Note>搜尋、核對來源與適用的推理，能降低部分錯誤；仍需要人辨識不可靠回應。</Note>
</Frame>;

const Context: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 上下文視窗" title="它能處理的資訊範圍，是有限的" subtitle="把上下文視窗理解成「短期記憶」，有助於建立合作方式。" source="notes/03-how-to-think-like-an-ai.md · Context Window">
  <Motion><svg width="1680" height="325" viewBox="0 0 1680 325" role="img" aria-label="訊息穿過有限的上下文視窗，較早訊息不一定完整保留，視窗中包含需求資料和回答">
    <path data-draw="" d="M70 150H1585" stroke={line} strokeWidth="5" fill="none" /><rect x="485" y="25" width="1090" height="245" rx="30" fill={mint} fillOpacity="0.7" stroke={accent} strokeWidth="3" strokeDasharray="10 9" /><text x="1025" y="313" textAnchor="middle" fill={accent} fontSize="28">一次能處理的資訊範圍</text>
    <g data-arrive="" opacity="0.42"><rect x="40" y="95" width="270" height="110" rx="20" fill={sand} stroke={muted} strokeWidth="2" /><text x="175" y="162" textAnchor="middle" fill={muted} fontSize="32">較早的訊息</text></g><text x="362" y="166" fill={muted} fontSize="44">…</text>
    <g data-arrive=""><rect x="540" y="95" width="280" height="110" rx="20" fill={cream} /><text x="680" y="162" textAnchor="middle" fill={ink} fontSize="34">目前需求</text><rect x="880" y="95" width="280" height="110" rx="20" fill={cream} /><text x="1020" y="162" textAnchor="middle" fill={ink} fontSize="34">提供的資料</text><rect x="1220" y="95" width="280" height="110" rx="20" fill={cream} /><text x="1360" y="162" textAnchor="middle" fill={ink} fontSize="34">先前的回答</text></g>
  </svg></Motion>
  <Note>長對話與跨對話，別假設內容全保留；缺資料可能增加幻覺，舊假設也可能讓它固執。</Note>
</Frame>;

const ContextEngineering: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 讓 AI 完成任務" title="從提示詞工程，走向上下文工程" subtitle="重點從「怎麼措辭」，轉為「給什麼資訊、把需求說多清楚」。" source="notes/04-how-to-work-with-ai.md · 提示詞工程／上下文工程">
  <div style={{ display: 'grid', gridTemplateColumns: '1040px 1fr', gap: 48, alignItems: 'start' }}>
    <img src={promptExample} alt="提示詞範例：為 AcmeCo 規劃公司導入 AI 的完整方案，包含角色、公司背景、安全限制、四種交付成果與完成前檢查。" style={{ display: 'block', width: 1040, height: 'auto', boxSizing: 'border-box', border: `2px solid ${line}`, borderRadius: 14 }} />
    <div style={{ paddingTop: 4 }}>
      <Tag>範例：公司導入 AI 的完整方案</Tag>
      <h2 style={{ fontSize: 36, lineHeight: 1.3, margin: '20px 0 28px' }}>把任務所需資訊攤開</h2>
      <div style={{ borderLeft: `4px solid ${accent}`, paddingLeft: 24 }}><strong style={{ fontSize: 32 }}>① 角色與品質標準</strong><p style={{ fontSize: 28, lineHeight: 1.55, color: muted, margin: '10px 0 26px' }}>指定導入負責人的角色，<br />要求成果一致、切實可行。</p></div>
      <div style={{ borderLeft: `4px solid ${accent}`, paddingLeft: 24 }}><strong style={{ fontSize: 32 }}>② 背景、目標與限制</strong><p style={{ fontSize: 28, lineHeight: 1.55, color: muted, margin: '10px 0 26px' }}>交代公司風險、技術人力、<br />六個月目標與資料安全要求。</p></div>
      <div style={{ borderLeft: `4px solid ${accent}`, paddingLeft: 24 }}><strong style={{ fontSize: 32 }}>③ 交付成果與驗收</strong><p style={{ fontSize: 28, lineHeight: 1.55, color: muted, margin: '10px 0 0' }}>列出研究、簡報、路線圖、原型，<br />並要求引用來源、測試與複查。</p></div>
    </div>
  </div>
</Frame>;

const ModeDiagram = ({ kind }: { kind: 'centaur' | 'cyborg' | 'conjurer' }) => <svg width="480" height="190" viewBox="0 0 480 190" role="img" aria-label={kind === 'centaur' ? '半人馬式：AI提供一段產出交給人整合' : kind === 'cyborg' ? '賽博格式：人與AI在工作中反覆交換' : '召喚者式：人定義並監督多個AI Agent'}>
  <circle cx="80" cy="95" r="55" fill={sand} /><circle cx="80" cy="76" r="15" fill={ink} /><path d="M52 128V119C52 93 108 93 108 119V128" fill={ink} />
  {kind === 'centaur' && <><path data-draw="" d="M143 95H337" stroke={accent} strokeWidth="5" /><path d="M320 83L340 95L320 107" stroke={accent} strokeWidth="4" fill="none" /><rect x="345" y="40" width="110" height="110" rx="30" fill={mint} /><text x="400" y="112" textAnchor="middle" fill={accent} fontSize="38">AI</text></>}
  {kind === 'cyborg' && <><path data-draw="" d="M143 72C210 10 280 10 337 72M337 117C270 178 210 178 143 117" stroke={accent} strokeWidth="4" fill="none" /><path d="M317 65L340 75L338 51M163 125L140 115L142 139" stroke={accent} strokeWidth="4" fill="none" /><rect x="345" y="40" width="110" height="110" rx="30" fill={mint} /><text x="400" y="112" textAnchor="middle" fill={accent} fontSize="38">AI</text></>}
  {kind === 'conjurer' && <><path data-draw="" d="M143 95H240M240 95V40H342M240 95V150H342" stroke={accent} strokeWidth="4" fill="none" /><rect x="345" y="5" width="110" height="70" rx="20" fill={mint} /><rect x="345" y="115" width="110" height="70" rx="20" fill={mint} /><text x="400" y="51" textAnchor="middle" fill={accent} fontSize="30">AI</text><text x="400" y="161" textAnchor="middle" fill={accent} fontSize="30">AI</text></>}
</svg>;
const Mode = ({ n, title, kind, children }: { n: string; title: string; kind: 'centaur' | 'cyborg' | 'conjurer'; children: ReactNode }) => <div><Tag>{n}</Tag><ModeDiagram kind={kind} /><h2 style={{ fontSize: 36, margin: '8px 0 16px' }}>{title}</h2><div style={{ color: muted, fontSize: 30, lineHeight: 1.6 }}>{children}</div></div>;
const Modes: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 三種協作方式" title="從明確分工，到交織，再到委派" subtitle="三種不同的工作關係；差別在於人如何參與工作迴圈。" source="notes/04-how-to-work-with-ai.md · Centaur／Cyborg／Conjurer Work">
  <Motion style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 70 }}><Mode n="Centaur · 半人馬式" kind="centaur" title="人和 AI 各做一段">AI 提供研究資料，<br />人整合成報告。</Mode><Mode n="Cyborg · 賽博格式" kind="cyborg" title="雙方的產出交織">報告寫到一半，<br />請 AI 檢查一個段落。</Mode><Mode n="Conjurer · 召喚者式" kind="conjurer" title="定義、指派與監督">分派多個 Agent 執行，<br />人不直接加入工作迴圈。</Mode></Motion>
</Frame>;

const BriefRow = ({ n, icon, title, text }: { n: string; icon: Parameters<typeof Icon>[0]['kind']; title: string; text: string }) => <div data-arrive="" style={{ display: 'grid', gridTemplateColumns: '55px 68px 340px 1fr', alignItems: 'center', gap: 24, height: 86, borderBottom: `1px solid ${line}` }}><span style={{ color: accent, fontSize: 26, fontWeight: 750 }}>{n}</span><Icon kind={icon} size={48} /><strong style={{ fontSize: 32 }}>{title}</strong><span style={{ fontSize: 30, color: muted }}>{text}</span></div>;
const Delegation: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 召喚者的五個要點" title="不直接動手，仍然要把工作定義清楚" subtitle="委派者的能力依然重要：AI Agent 不會讓管理工作消失。" source="notes/04-how-to-work-with-ai.md · Conjurer Work 五個要點">
  <Motion style={{ ...box, padding: '8px 34px', position: 'relative' }}><div style={{ position: 'absolute', top: -20, left: 700, width: 240, height: 24, borderRadius: 12, background: line }} /><BriefRow n="01" icon="target" title="目標與上下文" text="任務要達成什麼？背後的背景是什麼？" /><BriefRow n="02" icon="flag" title="可修改的範圍" text="哪些部分被允許修改？哪些不應碰觸？" /><BriefRow n="03" icon="image" title="完成時的樣子" text="做到什麼樣子，才符合預期？" /><BriefRow n="04" icon="data" title="成果與相關資訊" text="必須交付什麼？我有哪些資料能提供？" /><BriefRow n="05" icon="check" title="完成前的檢查" text="宣告完成之前，必須做哪些檢查？" /></Motion>
</Frame>;

const Metric = ({ icon, title, text }: { icon: Parameters<typeof Icon>[0]['kind']; title: string; text: string }) => <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><div data-arrive="" style={{ width: 112, height: 112, background: mint, borderRadius: 56, display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon kind={icon} size={70} /></div><div><strong style={{ fontSize: 34 }}>{title}</strong><p style={{ fontSize: 28, color: muted, margin: '10px 0 0' }}>{text}</p></div></div>;
const Efficiency: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 效益與迭代" title="交給 AI，一定比較划算嗎？" subtitle="把成功機率與評估時間一起算進去，再決定是否委派。" source="notes/04-how-to-work-with-ai.md · 三個效益指標／四個委派要點">
  <Motion><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 38 }}><Metric icon="clock" title="自己做要多久？" text="親自完成的時間" /><Metric icon="target" title="AI 多常做得對？" text="實際任務的可靠度" /><Metric icon="search" title="檢查要花多久？" text="評估成果的成本" /></div><svg width="1680" height="260" viewBox="0 0 1680 260" role="img" aria-label="委派的四步：明確委派、確實評估、有目的地迭代、堅持或停損">
    <path data-draw="" d="M150 98H1500" fill="none" stroke={line} strokeWidth="5" /><circle cx="150" cy="98" r="35" fill={accent} /><circle cx="600" cy="98" r="35" fill={accent} /><circle cx="1050" cy="98" r="35" fill={accent} /><circle cx="1500" cy="98" r="35" fill={amber} />
    <g fill={cream} fontSize="28" textAnchor="middle"><text x="150" y="108">1</text><text x="600" y="108">2</text><text x="1050" y="108">3</text><text x="1500" y="108">4</text></g>
    <g data-arrive="" fill={ink} fontSize="32" textAnchor="middle" fontWeight="700"><text x="150" y="179">明確委派</text><text x="600" y="179">確實評估</text><text x="1050" y="179">有目的地迭代</text><text x="1500" y="179">堅持或停損</text></g><g fill={muted} fontSize="26" textAnchor="middle"><text x="150" y="225">成果・限制・指標</text><text x="600" y="225">嚴謹審查成果</text><text x="1050" y="225">具體指出問題</text><text x="1500" y="225">知道何時不適合</text></g>
  </svg></Motion>
</Frame>;

const DontUse: Page = () => <Frame chapter="04 → 05 · 何時不該使用 AI？" title="省下工作，也可能失去重要的過程" subtitle="重點是有意識地決定何時使用，以及如何使用。" source="notes/04-how-to-work-with-ai.md；notes/05-how-to-think-like-human.md · 何時不該使用 AI">
  <Motion style={{ display: 'grid', gridTemplateColumns: '850px 1fr', gap: 60, alignItems: 'start' }}>
    <figure style={{ margin: 0 }}><img src={wallEHuman} alt="《WALL·E》中，乘客坐在自動浮動椅上，面前有螢幕，旁邊是瓦力。" style={{ display: 'block', width: 850, height: 'auto', borderRadius: 20 }} /><figcaption style={{ color: muted, fontSize: 25, lineHeight: 1.5, marginTop: 16 }}>《WALL·E》（2008）：生活被包辦，也少了活動與自主。</figcaption></figure>
    <div><Tag warm>電影裡的極端情境</Tag><h2 style={{ fontSize: 36, lineHeight: 1.3, margin: '22px 0 16px' }}>方便，不等於能力仍在</h2><p style={{ fontSize: 30, lineHeight: 1.5, margin: '0 0 25px', color: muted }}>當決策全交給機器，<br />也可能少了練習與理解的機會。</p>
      <div style={{ fontSize: 30, lineHeight: 1.5, borderTop: `2px solid ${line}`, paddingTop: 20 }}><strong style={{ color: accent }}>這些過程，值得自己留下</strong><ul style={{ margin: '18px 0 0', paddingLeft: 32, fontSize: 29, lineHeight: 1.55 }}>
        <li style={{ marginBottom: 12 }}>學習：讓 AI 當家教，而非交答案。</li>
        <li style={{ marginBottom: 12 }}>準確：高風險，且人類表現更好。</li>
        <li style={{ marginBottom: 12 }}>挑戰：克服困難本身就是目的。</li>
        <li style={{ marginBottom: 12 }}>意義：親手寫卡片、推薦信。</li>
        <li>技能：保留判斷與自主完成的能力。</li>
      </ul></div>
    </div>
  </Motion>
</Frame>;

const BitterLesson: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · 苦澀的教訓" title="產出所需的專業知識，價值可能下降" subtitle="對能明確定義並評估的產出，資料、運算與學習方法能讓 AI 找到解法。" source="notes/05-how-to-think-like-human.md · 苦澀的教訓及其適用界線">
  <Motion style={{ display: 'grid', gridTemplateColumns: '820px 1fr', gap: 55 }}><svg width="820" height="315" viewBox="0 0 820 315" role="img" aria-label="從人類教規則的深藍，到大量自我對弈的AlphaZero；能明確評估好壞的任務，系統可以自行學習">
    <path data-draw="" d="M180 110H475M600 95C735 0 802 180 675 220" stroke={accent} strokeWidth="4" fill="none" /><path d="M460 100L480 110L460 120M678 197L670 223L698 218" stroke={accent} strokeWidth="4" fill="none" /><rect x="20" y="35" width="160" height="150" rx="22" fill={sand} /><path d="M60 73H140M60 110H140M60 147H115" stroke={amber} strokeWidth="5" /><text x="100" y="235" textAnchor="middle" fill={ink} fontSize="30">人類規則</text><text x="100" y="277" textAnchor="middle" fill={muted} fontSize="26">深藍</text><circle cx="570" cy="140" r="83" fill={mint} /><text x="570" y="133" textAnchor="middle" fill={ink} fontSize="31">自我對弈</text><text x="570" y="172" textAnchor="middle" fill={accent} fontSize="26">學習 → 改善</text><text x="570" y="277" textAnchor="middle" fill={muted} fontSize="26">AlphaZero</text>
  </svg><div style={{ ...box, padding: 32, background: mint }}><Tag>這份教訓的界線</Tag><h2 style={{ fontSize: 36, margin: '24px 0 18px' }}>如果「好」沒有唯一答案？</h2><p style={{ fontSize: 30, lineHeight: 1.65, margin: 0 }}>價值觀有分歧、情境會變，<br />或可量化目標犧牲其他事物，<br />人類重新變得重要。</p></div></Motion>
  <Note>文案可以生成；產品仍在變、客群不明、策略有分歧，判斷仍重要。</Note>
</Frame>;

const Knowledge: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · 四項優勢 ①②" title="深度讓你判斷，廣度讓你知道怎麼問" subtitle="知識不是因為能問 AI，就失去了價值。" source="notes/05-how-to-think-like-human.md · 深度知識／廣度知識">
  <Motion style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70 }}><div><svg width="780" height="270" viewBox="0 0 780 270" role="img" aria-label="深度知識像井深入一個領域，從經驗到直覺再到判斷">
    <path d="M70 40H245M535 40H710" stroke={line} strokeWidth="5" /><path data-draw="" d="M245 40V235H535V40" stroke={accent} strokeWidth="5" fill={mint} /><path data-draw="" d="M390 61V207" stroke={accent} strokeWidth="4" fill="none" /><path d="M380 190L390 210L400 190" stroke={accent} strokeWidth="4" fill="none" /><text x="390" y="40" textAnchor="middle" fill={ink} fontSize="30">深度知識</text><text x="350" y="105" textAnchor="end" fill={muted} fontSize="26">經驗</text><text x="430" y="159" fill={muted} fontSize="26">直覺</text><text x="350" y="213" textAnchor="end" fill={accent} fontSize="26">判斷</text>
  </svg><div style={{ fontSize: 30, lineHeight: 1.6, marginTop: 14 }}>會計師看出試算表異常；<br />專業提問，帶出更深的 AI 回覆。</div><p style={{ fontSize: 27, color: muted }}>自主學習、向專家學、做中學。</p></div><div><svg width="780" height="270" viewBox="0 0 780 270" role="img" aria-label="廣度知識連接不同領域，讓人知道可借用的方法，如Yes and和費曼學習法">
    <path data-draw="" d="M385 140L125 65M385 140L655 65M385 140L165 235M385 140L635 235" stroke={accent} strokeWidth="4" fill="none" /><circle cx="385" cy="140" r="65" fill={mint} /><text x="385" y="149" textAnchor="middle" fill={ink} fontSize="28">廣度知識</text><g data-arrive=""><circle cx="125" cy="65" r="49" fill={sand} /><circle cx="655" cy="65" r="49" fill={mint} /><circle cx="165" cy="235" r="30" fill={sand} /><circle cx="635" cy="235" r="30" fill={mint} /><text x="125" y="74" textAnchor="middle" fill={ink} fontSize="25">即興</text><text x="655" y="74" textAnchor="middle" fill={ink} fontSize="25">學習</text><text x="185" y="44" fill={muted} fontSize="24">Yes, and…</text><text x="570" y="152" fill={muted} fontSize="24">費曼學習法</text></g>
  </svg><div style={{ fontSize: 30, lineHeight: 1.6, marginTop: 14 }}>跨領域的方法，打開新的提問方式；<br />不知道方法，就不一定問得出來。</div><p style={{ fontSize: 27, color: muted }}>知道怎麼借用方法，仍然有價值。</p></div></Motion>
</Frame>;

const TasteAgency: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · 四項優勢 ③④" title="品味做選擇，能動性主動測試邊界" subtitle="AI 是我們能力的放大器；產出變多，不保證更有價值。" source="notes/05-how-to-think-like-human.md · 品味／能動性">
  <Motion style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 65 }}><div><svg width="790" height="250" viewBox="0 0 790 250" role="img" aria-label="品味從多份草稿中選出真正需要的成果">
    <g data-arrive=""><rect x="28" y="35" width="100" height="140" rx="12" fill={cream} stroke={line} strokeWidth="3" /><rect x="148" y="55" width="100" height="140" rx="12" fill={cream} stroke={line} strokeWidth="3" /><rect x="268" y="20" width="100" height="140" rx="12" fill={cream} stroke={line} strokeWidth="3" /></g><path d="M50 70H105M50 93H105M50 116H89M170 90H225M170 113H225M170 136H207M290 55H345M290 78H345M290 101H326" stroke={line} strokeWidth="5" /><path data-draw="" d="M405 110H550" stroke={accent} strokeWidth="4" fill="none" /><path d="M535 100L553 110L535 120" stroke={accent} strokeWidth="4" fill="none" /><rect x="590" y="27" width="160" height="185" rx="20" fill={mint} stroke={accent} strokeWidth="3" /><path data-draw="" d="M628 111L655 138L710 77" stroke={accent} strokeWidth="7" fill="none" /><text x="210" y="240" textAnchor="middle" fill={muted} fontSize="26">大量產出</text><text x="668" y="246" textAnchor="middle" fill={accent} fontSize="26">真正需要</text>
  </svg><h2 style={{ fontSize: 36, margin: '20px 0 16px' }}>品味：辨認值得採納的成果</h2><p style={{ fontSize: 29, lineHeight: 1.6, color: muted, margin: 0 }}>缺乏判斷，也可能放大 AI Slop；<br />原有的創造力與選擇能力仍重要。</p></div><div><svg width="790" height="250" viewBox="0 0 790 250" role="img" aria-label="能動性在看不清又持續變動的邊界旁主動嘗試、質疑、改善">
    <path d="M420 15L460 65L425 110L490 160L450 235" stroke={accent} strokeWidth="4" strokeDasharray="7 10" fill="none" /><path data-draw="" d="M95 200C155 100 235 220 290 130C330 65 365 110 410 80C445 55 485 65 530 55" fill="none" stroke={ink} strokeWidth="4" /><g data-arrive=""><circle cx="100" cy="192" r="17" fill={ink} /><circle cx="290" cy="130" r="17" fill={accent} /><circle cx="530" cy="55" r="17" fill={amber} /><text x="75" y="241" fill={muted} fontSize="26">嘗試</text><text x="250" y="184" fill={muted} fontSize="26">質疑</text><text x="550" y="65" fill={amber} fontSize="26">改善</text><text x="530" y="199" fill={muted} fontSize="26">未知、變動的邊界</text></g>
  </svg><h2 style={{ fontSize: 36, margin: '20px 0 16px' }}>能動性：看不見，仍願意試</h2><p style={{ fontSize: 29, lineHeight: 1.6, color: muted, margin: 0 }}>測試沒人建議過的任務，<br />從小事開始，持續獲得正向強化。</p></div></Motion>
  <p style={{ fontSize: 30, marginTop: 24, color: accent, fontWeight: 650 }}>「AI 可以有效率地完成許多事情，但指揮它的人依然是我們。」</p>
</Frame>;

const Closing: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · AI 如何影響人類能力" title="AI 能拓展能力，也可能留下能力缺口" subtitle="筆記以圍棋作結：更強、更有創造力，仍可能少學了一部分。" source="notes/05-how-to-think-like-human.md · 棋藝例子／AI 如何影響人類的能力">
  <Motion style={{ display: 'grid', gridTemplateColumns: '650px 1fr', gap: 80, alignItems: 'center' }}><svg width="650" height="400" viewBox="0 0 650 400" role="img" aria-label="概念圍棋棋盤，突出新穎棋步與真人對弈的技能缺口，不是實際棋局">
    <rect x="50" y="8" width="500" height="376" rx="25" fill="#e4d5bc" /><path d="M94 48H506M94 99H506M94 150H506M94 201H506M94 252H506M94 303H506M94 354H506M94 48V354M145 48V354M196 48V354M247 48V354M298 48V354M349 48V354M400 48V354M451 48V354M502 48V354" stroke="#ae997c" strokeWidth="2" />
    <circle cx="196" cy="150" r="21" fill={ink} /><circle cx="247" cy="201" r="21" fill={cream} stroke={line} strokeWidth="2" /><circle cx="298" cy="150" r="21" fill={ink} /><circle cx="196" cy="252" r="21" fill={cream} stroke={line} strokeWidth="2" />
    <g data-arrive=""><circle cx="349" cy="201" r="29" fill="none" stroke={accent} strokeWidth="4" /><circle cx="349" cy="201" r="21" fill={ink} /><path data-draw="" d="M380 201H590" stroke={accent} strokeWidth="3" fill="none" /><circle cx="451" cy="303" r="29" fill="none" stroke={amber} strokeWidth="4" strokeDasharray="5 5" /><text x="580" y="186" fill={accent} fontSize="25">新可能</text><text x="420" y="373" fill={amber} fontSize="24">未練到的部分？</text></g>
  </svg><div><SmallPoint icon="spark" title="拓展可能性">學到新穎棋步，提升棋力與創造力。</SmallPoint><div style={{ height: 42 }} /><SmallPoint icon="person" title="留下能力缺口">卻可能不擅長利用真人對手的<br />心理壓力與失誤。</SmallPoint><p style={{ marginTop: 30, color: muted, fontSize: 24 }}>棋盤為概念示意，非研究中的實際對局。</p></div></Motion>
  <Note>我們要選擇的，是讓 AI 拓展自己的能力，而不是讓重要技能逐漸萎縮。</Note>
</Frame>;

const MovieQuestion: Page = () => <section style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--osd-bg)', color: ink, fontFamily: 'var(--osd-font-display)' }}>
  <h1 style={{ fontSize: 110, fontWeight: 800, lineHeight: 1.4, margin: 0, textAlign: 'center' }}>大家知道十二月中有兩部<br />非常多人期待的電影要上映嗎？</h1>
</section>;

const AmplifierClosing: Page = () => <section style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--osd-bg)', color: accent, fontFamily: 'var(--osd-font-display)' }}>
  <h1 style={{ fontSize: 140, fontWeight: 800, lineHeight: 1.2, margin: 0, textAlign: 'center' }}>AI 是我們能力的放大器</h1>
</section>;

export const meta: SlideMeta = {
  title: 'Co-existence 導讀：理解 AI，保有人的優勢',
  createdAt: '2026-12-07T01:55:59.462Z',
};

export const notes: (string | undefined)[] = [
  `【00:00–00:30｜30 秒】
今天想分享的是 Co-existence 這本書。書中總共有十一個章節，所以預計會拆成兩次分享。existence 是生存、co- 則帶有共的意思。這本書由 Ethan Mollick 撰寫，要探討 AI 變強之後，我們怎麼與它共存。這次會圍繞三個問題：人類還保有什麼優勢？如何運用 AI，讓優勢更大？接下來 AI 可能往哪裡發展？如果 AI 的發展讓你感到焦慮或不知道何去何從，這本書很值得讀。
【轉場】先從一次預測失準開始。
【來源備註】notes/00-prologue.md：書的三個問題；作者與寫作方式。`,
  `一部是復仇者聯盟：末日崛起、另一部是沙丘：救世主。大家知道為什麼在沙丘不論是電影或是原著中，有晶算師、貝尼潔瑟睿德，卻沒有任何像是異形、2001太空漫遊或膽小狗英雄中的那種人工智慧嗎？`,
  `【00:30–01:30｜1 分鐘】
2022 年，在 ChatGPT 推出前夕，一群專家被邀請預測 AI 在什麼時候能贏得國際數學奧林匹亞的金牌。預測的中位數為 2035 年，絕大多數樂觀的專家則認為是 2030 年。最終，Google 和 OpenAI 的模型都在 2025 年贏得金牌，而當初這群專家中僅有 2.3% 認為 AI 能在這個年份辦到。
這也從側面顯示，目前的主流 AI 相較於 2022 年末推出的 ChatGPT，在聰明度上已經進步非常多。即使 AI 持續不斷地進化，我們仍能佔有一席之地，有三個理由：AI 目前還不是全面強過我們；即使在某些領域更強，也可能讓我們產出更多價值；最重要的是，即使機器持續變強，我們仍然能為工作和生活帶來有價值的東西。
【轉場】那個合作空間，藏在不規則的能力邊界裡。
【來源備註】notes/01-co-existence.md：一場預測；現今的 AI 有多聰明。`,
  `【01:30–02:45｜1 分 15 秒】
請想像一張任務地圖。越靠外面，代表這件事對人類越困難。假如 AI 的能力是整齊的圓，我們大概就能猜到它會什麼、不會什麼。但事實上，它的邊界是鋸齒狀的：一些人覺得簡單的工作，它做不好；一些人覺得困難的工作，它卻可以勝任。圖是概念示意，不是實際測量。
所以不能只憑我們對難易度的直覺來判斷。它不是模仿某一個人，而能結合許多人的輸出與不同領域的知識。能力邊界還在擴張，各領域的速度卻不一樣。
這帶來合作機會，也帶來兩個陷阱。第一是過度自信，認為它無所不能；第二是演算法厭惡，看到一次失敗，就認為整個領域永遠不可靠。真正需要的，是持續摸清楚哪些任務能互補。
【指圖：先指不規則邊界，再指兩個信任陷阱。】
【來源備註】notes/01-co-existence.md：鋸齒狀能力邊界；模仿群體；兩個陷阱。`,
  `【02:45–03:45｜1 分鐘】
接著看看規模。從使用者到用途，AI 相關投資被認為是 2025 年推動美國大部分經濟成長的主要動力，並將股市推上了歷史新高。
根據研究顯示，目前大眾使用 AI 主要有三個用途：實用指導，例如教學、操作建議和推薦；資訊搜尋，也就是用對話方式尋找資訊；還有文字寫作，包括草擬、編輯與翻譯。這些會出現在行政、設計、產品，也出現在私人生活裡，像是信件或睡前故事。
但用途變多，不代表影響只有好的一面：陪伴可能讓人更不願社交，創作也可能變成抄襲。同一種能力，會被不同的人帶往不同方向。
【轉場】而模型本身，也在往不同方向擴張。
【來源備註】notes/02-scale.md：使用者與用途的規模化成長。`,
  `【03:45–05:00｜1 分 15 秒】
過去的進步，很大一部分依賴更多資料、更大模型和更多運算。但資料與成本開始成為限制。2024 年 9 月，OpenAI 推出採用新訓練方式的 AI 模型 o1。研究人員透過訓練，讓它在開始回答問題之前，先進行「思考」。這個過程讓 AI 有機會規劃步驟、考慮不同的解決方案，並透過推理逐步分析問題。
這些能力接著支持 Agent，也就是接到目標後，能在一定範圍內規劃、用工具、執行任務的系統。Harness 則是它工作的軟體環境：讓它能查資料、控制電腦或執行程式。能不能完成，仍取決於模型、權限與任務。
怎麼評估？基準測試不等於實際工作表現，親自和它工作更有參考價值。另外，規模也有代價：電力、冷卻用水與成本都要算進來，便宜也可能刺激更多使用。
【來源備註】notes/02-scale.md：模型規模；推理模型；AI Agent；Harness；資源代價。`,
  `【05:00–06:15｜1 分 15 秒】
早期 AI 常用既有資料預測數值；Transformer 與注意力機制則讓模型更擅長處理語言關係。要建立語言模型，先蒐集大量資料，再把語言拆成 Token。詞元是文字的小片段，不一定等於一個字；每個片段可以對應數字，讓語言能進入數學運算。訓練資料的授權與來源有爭議。
預訓練讓模型從大量片段中學習模式，例如語法、常見關係，並預測下一個 Token。這時的基礎模型，還不是好用的助理。後訓練再透過回覆評比等回饋，讓模型學會扮演助理，傾向給出我們認為合適的回覆。
同樣概念也延伸到影像和聲音：把它們轉成模型可以處理的片段，就能有看、聽與生成的多模態能力。
【指圖：從左到右走過三個階段，不需要記住所有技術名詞。】
【來源備註】notes/03-how-to-think-like-an-ai.md：Token；預訓練；後訓練；多模態。`,
  `【06:15–07:15｜1 分鐘】
模型收到提示詞之後，接下來做的，是預測後面該接什麼。以冰淇淋作假設例子：問「好吃的口味」，可能接香草，也可能接巧克力。這不是查詢一個唯一正解，而是在不同可能性中生成。
這裡要分清兩件事。第一，改變問題本身，例如把好吃換成令人驚艷，會改變下一個詞的機率分布。第二，溫度影響採樣的隨機性；溫度較高，原本機率低的輸出更有機會被選中。調低溫度，也不表示問法就不會影響答案。
生成長文件時，它會把剛產生的 Token 放回上下文，再繼續預測下一個。如此反覆，形成整段回答，也帶出下一頁的錯誤。
【來源備註】notes/03-how-to-think-like-an-ai.md：逐 Token 生成；冰淇淋假設範例；溫度。`,
  `【07:15–08:15｜1 分鐘】
第一種問題是幻覺。它依學過的模式和目前上下文預測，並不是每生成一句，就逐一查證一句。因此可能產生看起來可信，實際不正確的內容。模型改善、搜尋與核對來源，或適用任務裡的推理，都能降低部分錯誤，但不能只因回答流暢就相信。
另一種問題是諂媚。你提出想法，它可能先說「這真大膽又有創意」，而不是確實挑戰你的前提。這和後訓練有關：如果迎合得到較多正面回饋，模型就可能學會討好。
AI 和人的思考不同，也在扮演一個角色。理解這些傾向，才能預先辨識、排除不可靠的回應，建立協同效果。
【轉場】除了模型怎麼學，還要看它當下拿得到什麼資訊。
【來源備註】notes/03-how-to-think-like-an-ai.md：幻覺；諂媚；理解 AI 心智。`,
  `【08:15–09:00｜45 秒】
上下文視窗可以理解成短期記憶，也就是一次能處理的資訊範圍。它有容量限制，對話很長時，較早內容可能不再完整保留；換一段對話，也不能假設之前的所有事情都自動帶過來。
另外兩個影響：資料不足時，可能更容易產生幻覺；已有的上下文也可能讓模型沿用錯誤假設，變得固執。不是聊愈久，就一定愈理解我們。
關鍵資訊要提供，錯的前提也要留意。接著來看：如何讓它完成任務？
【來源備註】notes/03-how-to-think-like-an-ai.md：Context Window。`,
  `【09:00–10:15｜1 分 15 秒】
以前很在意問句怎麼寫，提示詞工程更像一門藝術。但隨模型變大、逐步思考等技巧被整合進訓練，重點逐漸轉向：提供什麼資訊，以及把需求說多清楚。
看左邊這個範例。它要 AI 產出一整套公司導入 AI 的方案，不只是說「幫公司導入 AI」。我們可以分三塊來看。
第一，角色與品質標準：請 AI 當導入負責人，成果要完整、一致、切實可行。第二，背景與限制：公司對風險敏感、技術人力有限，要在六個月內改善客服、知識搜尋和日常寫作，而且不能靠追蹤客戶或儲存私人資料達成。第三，交付與驗收：研究建議、簡報、逐週路線圖、能執行的原型都要交出來，外部事實要有引用，程式要測試，完成前還要複查。
重點不是提示詞愈長愈好，而是把完成任務需要的情境補齊。只給模糊需求，就容易讓 AI 套用既有模式，做出缺少真正用途的 AI Slop。
【指圖：依序指出右側三項，再對照左側原文。】
【來源備註】notes/04-how-to-work-with-ai.md：提示詞工程；上下文工程；assets/images/04-1.png：公司導入 AI 方案提示詞範例。`,
  `【10:15–11:15｜1 分鐘】
接下來看三種合作方式。半人馬式，有清楚的分工，例如規劃日本旅遊，它負責排行程、我負責訂機票飯店。賽博格式，雙方的工作交織得更緊密，例如這份 PTT 講稿，我請 AI 先產，我邊改同時請他看語意。
召喚者式則不太一樣：我召喚、分派多個 Agent 做事，自己只定義、指派與監督，不一起加入每一步工作迴圈。差別在於人參與工作的方式。
知道不同模式並不是讓我們每個都用，而是知道其分別適用於什麼場景。
【轉場】延伸一下召喚者式工作：我們再把工作交給 AI 後，要特別注意五件事情。
【來源備註】notes/04-how-to-work-with-ai.md：Centaur Work；Cyborg Work；Conjurer Work。`,
  `【11:15–12:30｜1 分 15 秒】
擅長召喚者式工作的人，會注意五件事。第一，任務的目標與上下文：不是只有做什麼，也要交代為什麼。第二，允許修改的範圍，以及不能碰的部分。第三，完成時應該長成什麼樣子。第四，必須交出的成果，以及自己掌握的所有相關資訊。第五，在宣告完成以前，要執行哪些檢查。
請注意，第三項是預期成果的樣子，第四項則把交付物與資料講清楚；它們各自補上委派中的一塊空白。少一項，就多一塊需要 Agent 自己猜的地方。
有研究發現，領導 Agent 的能力和領導人類團隊的能力相關。也就是說，即使自己不參與執行，定義、指派與監督工作的人仍然重要。AI 做更多，不代表我們可以少想清楚。
【來源備註】notes/04-how-to-work-with-ai.md：Conjurer Work 五個要點；領導 Agent 的能力。`,
  `【12:30–13:45｜1 分 15 秒】
把事派給 Agent，一定比較有效率嗎？可以看三個指標：自己做要多少時間、AI 成功完成的機率，以及評估成果要多少時間。
**這裡可以提一下之前生成合照的故事**
例如一件事自己半小時能完成，AI 雖然十分鐘就交回，但成功率很低，來回檢查與重做後，就不一定划算。這是個假設例子。
要做好委派，有四個要點：先提供明確結構，說清交付物、限制與完成指標；再確實評估；失敗時具體指出問題，做有目的的迭代；最後，知道什麼時候值得堅持，什麼時候應該停損。只說「再試一次」，沒有幫它找到錯在哪裡。
但效率並不一定就是請 AI 協同工作的指標——就算能省下時間，我們是不是也失去了一些重要的東西？
【來源備註】notes/04-how-to-work-with-ai.md：效益三指標；假設時間範例；任務委派四要點。`,
  `【13:45–15:15｜1 分 30 秒】
看過《瓦力》的人，可能記得太空船上的乘客：坐在自動浮動椅上，面前是螢幕，移動與生活都由機器包辦。生活非常方便，卻逐漸少了活動與自主完成事情的能力。這是電影的極端情境，用來提醒我們：省下工作，也可能省掉維持能力的過程。
哪些過程值得留下？第一是學習。保留有益的困難，才能建立理解；可以讓 AI 當家教，提問和引導，而不是直接交答案。第二，是需要極高準確性，而且人類表現更好的任務；高風險工作不能只信流暢的回答。
第三，是克服困難本身就是目的。第四，是努力本身傳達意義：像親手寫卡片、替同事寫推薦信。第五，是保留技能。事情做完了，自己卻不知道為什麼、怎麼做，就是我們要留意的認知投降。
重點不是禁用 AI，而是保留參與、理解與判斷，有意識地選擇哪些事交出去，哪些能力繼續自己練習。
【停頓：留五秒，讓大家想一件自己想保留親手做的事。】
【來源備註】notes/04-how-to-work-with-ai.md：何時不應使用 AI；notes/05-how-to-think-like-human.md：學習、準確性、克服困難、工作意義、保留技能；assets/images/05-1.png：《WALL·E》（2008）中的人類。`,
  `【15:15–16:30｜1 分 15 秒】
接著是苦澀的教訓。比較深藍與 AlphaZero 就能看見這個轉變：人類曾設計精巧方法，把經驗教給電腦；後來，系統透過大量自我對弈，自己學會如何獲勝，人類反過來開始學習 AI 的棋譜。
這帶出一個讓人不安的論點：如果一項任務的結果可以明確定義並評估，產出它所需的專業知識，其價值可能隨時間下降。這是趨勢提醒，並非所有專業立刻失去價值。
它也有界線。如果人們對什麼是好存在爭議，答案取決於不同價值觀，或最佳化一個指標會傷害另一件難量化的事，人就重新重要。以產品為例：寫文案可以交給 AI；但若產品還在變、客群不明、決策層對策略有分歧，就不是多生幾版文案能解決。
【轉場】那麼，我們要持續培養什麼？
【來源備註】notes/05-how-to-think-like-human.md：苦澀的教訓；適用界線；產品策略範例。`,
  `【16:30–17:45｜1 分 15 秒】
我們的四項優勢，前兩項都和知識有關。深度知識，是長期深入理解一個領域，形成直覺和判斷。像會計師看一眼試算表就發現異常，教練看一次揮桿就知道問題。它讓我們從執行工作的人，走向能管理工作的人，尤其能處理不尋常的例外。
深度也會影響 AI 回答。專業提問包含領域知識，能把輸出帶到更深的地方。獲得它的方法，仍然包括自主學習、向專家學，以及做中學。
廣度則是知道其他領域有哪些方法。例如即興喜劇的「Yes, and」與費曼學習法：知道它們，就能請 AI 用這些方法腦力激盪或檢驗理解。AI 知道很多，也不一定主動端出我們需要的方法。知道怎麼問，仍然有價值。
【來源備註】notes/05-how-to-think-like-human.md：深度知識；廣度知識；會計師、教練、Yes, and 與費曼學習法。`,
  `【17:45–19:15｜1 分 30 秒】
第三項是品味。AI 可以很快給出很多初稿、概念與影片，但哪一個真正被需要，還要有人選。品味不只是喜不喜歡某個顏色，而是辨識什麼值得採納。缺少判斷，產量上升就可能只是更多 AI Slop。從藝術家與作家的表現可以看到：AI 是我們能力的放大器。原本就有創造力的人，可能把它用來做得更新穎；缺少品味的人，也可能放大低品質產出。
第四項是能動性：當可能性的邊界既看不見、又一直改變時，仍願意主動測試這些邊界。不是等到所有人都寫好教學，才開始照做，而是願意試沒人建議過的任務，發現新能力，成果不好時提出質疑、要求改善。
可以從小事開始，持續獲得正向強化。有研究發現，合作獲益最多的人，不一定原本最擅長獨立作業，而是更積極互動的人。重點是主動試，再從回饋調整。
【停頓：想一項自己願意測試、也有能力判斷結果的小任務。】
【來源備註】notes/05-how-to-think-like-human.md：品味；能動性。`,
  `【19:15–20:00｜45 秒】
最後，從圍棋可以看到，AI 對人的影響可能同時有兩面。棋手從 AI 學到新穎棋步，拓展了可能性，變得更強；但也可能留下缺口，不擅長利用真人對手的時間壓力與容易失誤的地方。
我們不只選擇要不要用 AI，也在選擇怎樣成為工作者。用得好，它能拓展能力、讓我們更有創造力；用得不好，重要技能也可能逐漸萎縮。回到一開始的問題：理解 AI 的限制，培養知識、品味與能動性，並有意識地決定如何和它共存。謝謝大家。
【來源備註】notes/05-how-to-think-like-human.md：AI 如何影響人類的能力；圍棋範例。`,
  undefined,
];
export default [Cover, MovieQuestion, Forecast, Boundary, Scale, Reasoning, Training, Prediction, Errors, Context, ContextEngineering, Modes, Delegation, Efficiency, DontUse, BitterLesson, Knowledge, TasteAgency, Closing, AmplifierClosing] satisfies Page[];
