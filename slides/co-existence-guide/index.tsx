import type { CSSProperties, ReactNode } from 'react';
import { useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta, SlideTransition } from '@open-slide/core';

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
  duration: 240,
  exit: { keyframes: [{ opacity: 1 }, { opacity: 1 }] },
  enter: { easing: 'cubic-bezier(0, 0, 0.2, 1)', keyframes: [{ opacity: 0 }, { opacity: 1 }] },
};
const ink = 'var(--osd-text)';
const accent = 'var(--osd-accent)';
const muted = '#627570';
const line = '#d7dfd6';
const mint = '#e1ece3';
const amber = '#a65c36';
const cream = '#fffcf6';
const box: CSSProperties = { background: cream, border: `2px solid ${line}`, borderRadius: 'var(--osd-radius)' };
const Footer = ({ source }: { source: string }) => {
  const { current, total } = useSlidePageNumber();
  return <footer style={{ position: 'absolute', left: 120, right: 120, bottom: 42, display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 24 }}>
    <span>{source}</span><span>{String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
  </footer>;
};
const Frame = ({ chapter, title, subtitle, children, source }: { chapter: string; title: string; subtitle?: string; children: ReactNode; source: string }) => (
  <section style={{ width: '100%', height: '100%', boxSizing: 'border-box', position: 'relative', padding: '100px 120px', background: 'var(--osd-bg)', color: ink, fontFamily: 'var(--osd-font-body)' }}>
    <div style={{ color: accent, fontWeight: 700, fontSize: 24, letterSpacing: 3, marginBottom: 24 }}>{chapter}</div>
    <h1 style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 800, fontSize: 72, lineHeight: 1.2, letterSpacing: -2, margin: 0 }}>{title}</h1>
    {subtitle && <p style={{ fontSize: 32, lineHeight: 1.5, color: muted, margin: '20px 0 0' }}>{subtitle}</p>}
    <div style={{ marginTop: 46 }}>{children}</div>
    <Footer source={source} />
  </section>
);
const Tag = ({ children, warm = false }: { children: ReactNode; warm?: boolean }) => <span style={{ display: 'inline-block', background: warm ? '#f5e5d7' : mint, color: warm ? amber : accent, padding: '10px 20px', borderRadius: 999, fontSize: 25, fontWeight: 650 }}>{children}</span>;
const Card = ({ n, title, children, style }: { n?: string; title: string; children: ReactNode; style?: CSSProperties }) => <div style={{ ...box, boxSizing: 'border-box', padding: 32, ...style }}>
  {n && <div style={{ fontSize: 26, color: accent, fontWeight: 750, marginBottom: 18 }}>{n}</div>}
  <h2 style={{ fontSize: 40, lineHeight: 1.3, margin: 0, fontWeight: 750 }}>{title}</h2>
  <div style={{ fontSize: 32, lineHeight: 1.6, color: muted, marginTop: 20 }}>{children}</div>
</div>;
const Note = ({ children, warm = false }: { children: ReactNode; warm?: boolean }) => <div style={{ background: warm ? '#f5e5d7' : mint, borderRadius: 16, padding: '24px 30px', marginTop: 32, fontSize: 32, lineHeight: 1.5, color: warm ? amber : ink }}>{children}</div>;
const Arrow = () => <div style={{ fontSize: 48, color: accent, textAlign: 'center', alignSelf: 'center' }}>→</div>;
const Row = ({ n, title, text }: { n: string; title: string; text: string }) => <div style={{ display: 'grid', gridTemplateColumns: '58px 280px 1fr', gap: 24, padding: '21px 28px', borderBottom: `1px solid ${line}`, alignItems: 'center', fontSize: 32, lineHeight: 1.5 }}><span style={{ color: accent, fontWeight: 750 }}>{n}</span><strong>{title}</strong><span style={{ color: muted }}>{text}</span></div>;

const Cover: Page = () => <section style={{ width: '100%', height: '100%', boxSizing: 'border-box', padding: 120, position: 'relative', background: 'var(--osd-bg)', color: ink, fontFamily: 'var(--osd-font-body)' }}>
  <Tag>依 Eason 的閱讀筆記導讀 · 20 分鐘</Tag>
  <h1 style={{ fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', lineHeight: 1.12, letterSpacing: -7, margin: '64px 0 24px', fontWeight: 850 }}>Co-existence<br /><span style={{ color: accent }}>導讀</span></h1>
  <p style={{ fontSize: 42, lineHeight: 1.5, margin: 0 }}>AI 不斷變強，我們如何保有自己的價值？</p>
  <div style={{ position: 'absolute', right: 120, top: 220, width: 600, display: 'grid', gap: 20 }}>
    <Card n="01" title="我們還有什麼優勢？" style={{ padding: 24 }}>理解人與 AI 的能力邊界。</Card>
    <Card n="02" title="如何讓優勢更大？" style={{ padding: 24 }}>理解 AI，也重新理解自己。</Card>
    <Card n="03" title="AI 接下來往哪裡走？" style={{ padding: 24 }}>規模、推理與 Agent。</Card>
  </div>
  <Footer source="00 前言 · 書的三個問題；按 01–05 章節脈絡導讀" />
</section>;

const Forecast: Page = () => <Frame chapter="01 CO-EXISTENCE · 一場預測" title="進步比預期快，人仍能帶來價值" subtitle="筆記以數學奧林匹亞的預測失準，帶出與 AI 共存的問題。" source="notes/01-co-existence.md · 一場預測／現今的 AI 有多聰明">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 1fr', alignItems: 'center' }}>
    <div style={{ ...box, padding: 40 }}><Tag>2022 年專家預測</Tag><div style={{ fontSize: 110, fontWeight: 800, color: muted, marginTop: 20 }}>2035</div><div style={{ fontSize: 32, color: muted }}>獲金牌年份的預測中位數</div></div><Arrow />
    <div style={{ ...box, padding: 40, background: mint }}><Tag>筆記記錄的結果</Tag><div style={{ fontSize: 110, fontWeight: 800, color: accent, marginTop: 20 }}>2025</div><div style={{ fontSize: 32 }}>Google、OpenAI 模型達金牌表現</div></div>
  </div>
  <Note>AI 尚未全面超越人類；即使更強，也可能讓我們產出更多價值。</Note>
  <p style={{ fontSize: 24, color: muted, marginTop: 20 }}>年份與研究敘述依閱讀筆記引述，本簡報未另行查證原始研究。</p>
</Frame>;

const Boundary: Page = () => <Frame chapter="01 CO-EXISTENCE · 鋸齒狀能力邊界" title="人類覺得難，不代表 AI 也覺得難" subtitle="能力不是平滑的圓；不同領域的進步，也不同步。" source="notes/01-co-existence.md · 鋸齒狀能力邊界／兩個陷阱">
  <div style={{ display: 'grid', gridTemplateColumns: '850px 1fr', gap: 60 }}>
    <svg width="850" height="455" viewBox="0 0 850 455" role="img" aria-label="鋸齒狀任務地圖：距中心越遠對人類越難，AI能力邊界不規則">
      <circle cx="420" cy="215" r="80" fill="none" stroke={line} strokeWidth="2" /><circle cx="420" cy="215" r="145" fill="none" stroke={line} strokeWidth="2" /><circle cx="420" cy="215" r="205" fill="none" stroke={line} strokeWidth="2" />
      <path d="M420 15L465 125L610 45L550 185L690 215L540 265L600 380L450 300L420 420L365 295L210 365L280 245L150 215L310 165L235 60L380 115Z" fill={mint} fillOpacity="0.85" stroke={accent} strokeWidth="5" />
      <circle cx="420" cy="215" r="7" fill={ink} /><text x="420" y="255" textAnchor="middle" fill={ink} fontSize="30">任務地圖</text><text x="50" y="447" fill={muted} fontSize="24">概念示意：距中心越遠＝對人類越難；綠色＝AI 可勝任範圍</text>
    </svg>
    <div style={{ display: 'grid', gap: 24 }}>
      <Card title="過度自信" style={{ padding: 28 }}>認為 AI 無所不能，<br />無條件信任它。</Card>
      <Card title="演算法厭惡" style={{ padding: 28 }}>一次失敗，就否定<br />整個領域的可能性。</Card>
    </div>
  </div>
  <p style={{ fontSize: 32, color: accent, marginTop: 24, fontWeight: 650 }}>參差不齊的能力，正是人與 AI 互相補足的機會。</p>
</Frame>;

const Scale: Page = () => <Frame chapter="02 SCALE · 使用者與用途的規模" title="AI 的影響，早已超出寫程式" subtitle="筆記從普及速度，談到大量日常使用及其正反兩面。" source="notes/02-scale.md · 使用者與用途的規模化成長">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32 }}>
    <Card n="實用指導" title="教我怎麼做"><div style={{ color: accent, fontSize: 76, lineHeight: 1.2, marginBottom: 26 }}>？→！</div>教學、操作建議、<br />個人化推薦。</Card>
    <Card n="資訊搜尋" title="幫我找資料"><div style={{ color: accent, fontSize: 76, lineHeight: 1.2, marginBottom: 26 }}>◎</div>以對話方式尋找、<br />理解資訊。</Card>
    <Card n="文字寫作" title="一起把話說好"><div style={{ color: accent, fontSize: 76, lineHeight: 1.2, marginBottom: 26 }}>Aa</div>草擬、編輯、翻譯，<br />公務與私人文件。</Card>
  </div>
  <Note>同一種能力，既能協助創作，也能被用來抄襲；既能陪伴，也可能削弱人際互動。</Note>
</Frame>;

const Reasoning: Page = () => <Frame chapter="02 SCALE · 模型的規模與代價" title="從回答問題，走向執行任務" subtitle="能力的擴張，不只來自更大的模型，也來自推理與工具環境。" source="notes/02-scale.md · 模型規模／AI Agent／Harness／資源代價">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 64px 1fr 64px 1fr', alignItems: 'stretch' }}>
    <Card n="規模擴張" title="更多資料與運算">更大的訓練規模，<br />也面臨成本與資料限制。</Card><Arrow />
    <Card n="推理模型" title="回答前先規劃">投入推理時間，<br />考慮步驟與不同方案。</Card><Arrow />
    <Card n="Agent ＋ Harness" title="規劃、用工具、執行">Agent 接目標；Harness<br />提供工具與執行環境。</Card>
  </div>
  <Note>能力要看實際任務，不能只看 Benchmark；想更久，也不保證解得出來。</Note>
  <div style={{ display: 'flex', gap: 32, alignItems: 'center', marginTop: 28, color: muted, fontSize: 30 }}><Tag warm>規模的另一面</Tag><span>電力、冷卻用水與運行成本；價格下降，也可能刺激更多需求。</span></div>
</Frame>;

const Training: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 語言模型怎麼建立" title="從文字片段，到會扮演助理的模型" subtitle="Token（詞元）是小片段，不一定剛好是一個字或一個單字。" source="notes/03-how-to-think-like-an-ai.md · Token／預訓練／後訓練／多模態">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 64px 1fr 64px 1fr' }}>
    <Card n="Token 化" title="語言轉成數字"><div style={{ display: 'flex', gap: 10, marginBottom: 28 }}><Tag>文字</Tag><Tag>片段</Tag><Tag>…</Tag></div>拆成片段與編號，<br />才能進行數學運算。</Card><Arrow />
    <Card n="預訓練" title="學習片段間的關係"><div style={{ fontSize: 48, color: accent, marginBottom: 24 }}>模式 → 預測</div>預測下一個 Token，<br />形成「基礎模型」。</Card><Arrow />
    <Card n="後訓練" title="學會助理這個角色"><div style={{ fontSize: 48, color: accent, marginBottom: 24 }}>回饋 → 調整</div>透過回覆評比等方法，<br />更傾向給出合適回答。</Card>
  </div>
  <Note>多模態：圖片、聲音也能轉成可處理的片段，讓模型看、聽與生成。</Note>
</Frame>;

const Prediction: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 語言模型如何思考" title="每一步，都在預測下一個 Token" subtitle="提示詞改變預測分布；溫度改變採樣的隨機性。兩者是不同的事。" source="notes/03-how-to-think-like-an-ai.md · 冰淇淋範例／溫度／逐 Token 生成">
  <div style={{ ...box, padding: 36, display: 'grid', gridTemplateColumns: '1fr 80px 540px', alignItems: 'center' }}>
    <div><Tag>筆記中的假設例子</Tag><p style={{ fontSize: 44, lineHeight: 1.5, marginBottom: 12 }}>「好吃的冰淇淋口味，<br />那就是……」</p></div><Arrow />
    <div style={{ display: 'grid', gap: 20 }}><div style={{ background: mint, borderRadius: 12, padding: '22px 28px', fontSize: 36 }}>香草　<span style={{ color: muted }}>可能的下一詞</span></div><div style={{ background: '#eee5d9', borderRadius: 12, padding: '22px 28px', fontSize: 36 }}>巧克力　<span style={{ color: muted }}>另一種可能</span></div></div>
  </div>
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 30 }}><Card title="換一種問法" style={{ padding: 26 }}>「好吃」改成「令人驚艷」，預測也會變。</Card><Card title="調整溫度" style={{ padding: 26 }}>較高時，低機率輸出更有機會被選中。</Card></div>
</Frame>;

const Errors: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 理解它如何犯錯" title="流暢的回答，可能有幻覺或諂媚" subtitle="AI 的思考模式與我們不同；它不是一個人，也正在扮演一個角色。" source="notes/03-how-to-think-like-an-ai.md · 幻覺／諂媚／理解 AI 心智">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
    <Card n="幻覺" title="可信，不代表正確" style={{ minHeight: 310 }}><p style={{ fontSize: 40, color: amber, margin: '12px 0 24px' }}>預測內容 ≠ 逐一查證</p>模型依統計模式與上下文生成，<br />可能產生不正確的內容。</Card>
    <Card n="諂媚" title="肯定，不代表合理" style={{ minHeight: 310 }}><p style={{ fontSize: 40, color: amber, margin: '12px 0 24px' }}>「真是大膽又有創意！」</p>迎合可能與後訓練的回饋有關，<br />不一定真的支持你的想法。</Card>
  </div>
  <Note>搜尋、核對來源與適用的推理，能降低部分錯誤；仍需要人辨識不可靠回應。</Note>
</Frame>;

const Context: Page = () => <Frame chapter="03 HOW TO THINK LIKE AN AI · 上下文視窗" title="它能處理的資訊範圍，是有限的" subtitle="把上下文視窗理解成「短期記憶」，有助於建立合作方式。" source="notes/03-how-to-think-like-an-ai.md · Context Window">
  <div style={{ ...box, padding: 38 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 26, marginBottom: 34 }}><Tag warm>較早的訊息</Tag><span style={{ fontSize: 42, color: muted }}>…</span><div style={{ flex: 1, border: `3px dashed ${accent}`, padding: 32, display: 'flex', justifyContent: 'space-around', borderRadius: 20 }}><Tag>目前需求</Tag><Tag>提供的資料</Tag><Tag>先前的回答</Tag></div></div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 36 }}><div style={{ fontSize: 34, lineHeight: 1.6 }}><strong>容量有限</strong><br /><span style={{ color: muted }}>長對話與跨對話，<br />別假設內容全保留。</span></div><div style={{ fontSize: 34, lineHeight: 1.6 }}><strong>資訊不足</strong><br /><span style={{ color: muted }}>缺少必要背景，<br />可能增加幻覺。</span></div><div style={{ fontSize: 34, lineHeight: 1.6 }}><strong>錯誤也會留下</strong><br /><span style={{ color: muted }}>沿用先前假設，<br />可能越答越固執。</span></div></div>
  </div>
</Frame>;

const ContextEngineering: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 讓 AI 完成任務" title="從提示詞工程，走向上下文工程" subtitle="重點從「怎麼措辭」，轉為「給什麼資訊、把需求說多清楚」。" source="notes/04-how-to-work-with-ai.md · 提示詞工程／上下文工程">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px 1fr', alignItems: 'stretch' }}>
    <Card n="提示詞工程" title="尋找有效的問法"><p style={{ fontSize: 36, color: ink, margin: '8px 0 24px' }}>「請逐步思考」</p>部分技巧已被整合進模型訓練，<br />不必只追逐提示詞秘訣。</Card><Arrow />
    <Card n="上下文工程" title="提供完成工作所需的背景" style={{ background: mint }}><p style={{ fontSize: 36, color: ink, margin: '8px 0 24px' }}>資料 ＋ 需求 ＋ 限制 ＋ 輸出</p>讓 AI 知道要解決什麼，<br />也知道你手上有哪些資訊。</Card>
  </div>
  <Note warm>只說「設計活動網頁／改善規格」，容易得到套用既有模式的 AI Slop。</Note>
  <p style={{ fontSize: 26, color: muted, marginTop: 18 }}>AI Slop：看似完整、產量很大，卻缺乏品質或真正用途的內容。</p>
</Frame>;

const Modes: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 三種協作方式" title="從明確分工，到交織，再到委派" subtitle="三種不同的工作關係；差別在於人如何參與工作迴圈。" source="notes/04-how-to-work-with-ai.md · Centaur／Cyborg／Conjurer Work">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32 }}>
    <Card n="Centaur · 半人馬式" title="人和 AI 各做一段"><div style={{ fontSize: 52, color: accent, marginBottom: 26 }}>人 ─ AI</div>AI 提供研究資料，<br />人整合成報告。</Card>
    <Card n="Cyborg · 賽博格式" title="雙方的產出交織"><div style={{ fontSize: 52, color: accent, marginBottom: 26 }}>人 ⇄ AI</div>報告寫到一半，<br />請 AI 檢查一個段落。</Card>
    <Card n="Conjurer · 召喚者式" title="定義、指派與監督"><div style={{ fontSize: 52, color: accent, marginBottom: 26 }}>人 → AI＋AI</div>分派多個 Agent 執行，<br />人不直接加入工作迴圈。</Card>
  </div>
</Frame>;

const Delegation: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 召喚者的五個要點" title="不直接動手，仍然要把工作定義清楚" subtitle="委派者的能力依然重要：AI Agent 不會讓管理工作消失。" source="notes/04-how-to-work-with-ai.md · Conjurer Work 五個要點">
  <div style={{ ...box, padding: '8px 14px' }}>
    <Row n="01" title="目標與上下文" text="任務要達成什麼？背後的背景是什麼？" />
    <Row n="02" title="可修改的範圍" text="哪些部分被允許修改？哪些不應碰觸？" />
    <Row n="03" title="完成時的樣子" text="做到什麼樣子，才符合預期？" />
    <Row n="04" title="成果與相關資訊" text="必須交付什麼？我有哪些資料能提供？" />
    <Row n="05" title="完成前的檢查" text="宣告完成之前，必須做哪些檢查？" />
  </div>
</Frame>;

const Efficiency: Page = () => <Frame chapter="04 HOW TO WORK WITH AI · 效益與迭代" title="交給 AI，一定比較划算嗎？" subtitle="把成功機率與評估時間一起算進去，再決定是否委派。" source="notes/04-how-to-work-with-ai.md · 三個效益指標／四個委派要點">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 30 }}><Card n="比較基準" title="自己做要多久？" style={{ padding: 28 }}>親自完成任務的時間。</Card><Card n="成功機率" title="AI 多常做得對？" style={{ padding: 28 }}>用實際任務看可靠度。</Card><Card n="評估成本" title="檢查要花多久？" style={{ padding: 28 }}>產出快，不代表可直接用。</Card></div>
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 46px 1fr 46px 1fr 46px 1fr', alignItems: 'stretch', marginTop: 40 }}>
    <div style={{ background: mint, padding: 25, borderRadius: 16, fontSize: 32, lineHeight: 1.5 }}><strong>明確委派</strong><br />成果、限制、指標</div><Arrow /><div style={{ background: mint, padding: 25, borderRadius: 16, fontSize: 32, lineHeight: 1.5 }}><strong>確實評估</strong><br />嚴謹審查成果</div><Arrow /><div style={{ background: mint, padding: 25, borderRadius: 16, fontSize: 32, lineHeight: 1.5 }}><strong>有目的地迭代</strong><br />具體指出問題</div><Arrow /><div style={{ background: mint, padding: 25, borderRadius: 16, fontSize: 32, lineHeight: 1.5 }}><strong>堅持或停損</strong><br />知道何時不適合</div>
  </div>
</Frame>;

const DontUse: Page = () => <Frame chapter="04 → 05 · 何時不該使用 AI？" title="省下工作，也可能失去重要的過程" subtitle="重點是有意識地決定何時使用，以及如何使用。" source="notes/04-how-to-work-with-ai.md；notes/05-how-to-think-like-human.md · 何時不該使用 AI">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
    <Card title="當我們需要學習" style={{ padding: 26 }}>保留有益的困難；讓 AI 當家教，<br />而不是直接交出作業答案。</Card>
    <Card title="當準確性至關重要" style={{ padding: 26 }}>在人類表現更好的高風險任務，<br />不能只相信流暢、肯定的回答。</Card>
    <Card title="當過程本身就是目的" style={{ padding: 26 }}>克服困難、親手寫卡片的努力，<br />可能就是學習或意義所在。</Card>
    <Card title="當我們需要保留技能" style={{ padding: 26 }}>避免認知投降：事情做完了，<br />自己卻不知道為什麼、怎麼做。</Card>
  </div>
</Frame>;

const BitterLesson: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · 苦澀的教訓" title="產出所需的專業知識，價值可能下降" subtitle="對能明確定義並評估的產出，資料、運算與學習方法能讓 AI 找到解法。" source="notes/05-how-to-think-like-human.md · 苦澀的教訓及其適用界線">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 86px 1fr', alignItems: 'stretch' }}>
    <Card n="深藍 → AlphaZero" title="從人類規則，到自我學習"><div style={{ fontSize: 48, color: accent, margin: '14px 0 24px' }}>人類經驗 → 自我對弈</div>當「好」能被明確定義與評估，<br />既有專業不必然持續稀缺。</Card><Arrow />
    <Card n="這份教訓的界線" title="如果「好」沒有唯一答案？" style={{ background: mint }}>價值觀有分歧、情境會變，<br />或可量化目標犧牲其他事物，<br />人類重新變得重要。</Card>
  </div>
  <Note>筆記的產品例子：文案可以生成；產品仍在變、客群不明、策略有分歧，判斷仍重要。</Note>
</Frame>;

const Knowledge: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · 四項優勢 ①②" title="深度讓你判斷，廣度讓你知道怎麼問" subtitle="知識不是因為能問 AI，就失去了價值。" source="notes/05-how-to-think-like-human.md · 深度知識／廣度知識">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
    <Card n="Deep Knowledge" title="深度知識" style={{ minHeight: 365 }}><div style={{ fontSize: 46, color: accent, marginBottom: 24 }}>經驗 → 直覺 → 判斷</div>會計師看出試算表異常；<br />專業提問帶出更豐富的 AI 回覆。<br /><span style={{ color: ink }}>自主學習、向專家學、做中學。</span></Card>
    <Card n="Wide Knowledge" title="廣度知識" style={{ minHeight: 365 }}><div style={{ fontSize: 46, color: accent, marginBottom: 24 }}>跨領域 → 新的方法</div>知道「Yes, and…」，能用來腦力激盪；<br />知道費曼學習法，能檢驗理解。<br /><span style={{ color: ink }}>不知道方法，就不一定問得出來。</span></Card>
  </div>
</Frame>;

const TasteAgency: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · 四項優勢 ③④" title="品味做選擇，能動性主動測試邊界" subtitle="AI 是我們能力的放大器；產出變多，不保證更有價值。" source="notes/05-how-to-think-like-human.md · 品味／能動性">
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36 }}>
    <Card n="Taste" title="從大量產出，辨認真正需要的" style={{ minHeight: 370 }}><div style={{ display: 'flex', gap: 16, alignItems: 'center', margin: '22px 0 28px', color: accent, fontSize: 46 }}><span>□ □ □ □</span><span>→</span><strong>✓</strong></div>缺乏判斷，就可能放大 AI Slop；<br />原有的創造力與選擇能力仍重要。</Card>
    <Card n="Agency" title="邊界看不見，仍願意主動試" style={{ minHeight: 370, background: mint }}><div style={{ fontSize: 43, color: accent, margin: '22px 0 28px' }}>嘗試 → 質疑 → 改善</div>測試沒人建議過的任務，<br />從小事開始，持續獲得正向強化。</Card>
  </div>
  <p style={{ fontSize: 32, marginTop: 32, color: accent, fontWeight: 650 }}>「AI 可以有效率地完成許多事情，但指揮它的人依然是我們。」</p>
</Frame>;

const Closing: Page = () => <Frame chapter="05 HOW TO THINK LIKE HUMAN · AI 如何影響人類能力" title="AI 能拓展能力，也可能留下能力缺口" subtitle="筆記以圍棋作結：更強、更有創造力，仍可能少學了一部分。" source="notes/05-how-to-think-like-human.md · 棋藝例子／AI 如何影響人類的能力">
  <div style={{ display: 'grid', gridTemplateColumns: '450px 1fr', gap: 70, alignItems: 'center' }}>
    <svg width="450" height="400" viewBox="0 0 450 400" role="img" aria-label="圍棋棋盤與黑白棋子，代表AI擴展棋手可能性也留下真人對弈技能缺口">
      <rect x="20" y="0" width="410" height="390" rx="28" fill="#e4d5bc" /><path d="M60 55H390M60 110H390M60 165H390M60 220H390M60 275H390M60 330H390M60 55V330M115 55V330M170 55V330M225 55V330M280 55V330M335 55V330M390 55V330" stroke="#ae997c" strokeWidth="2" />
      <circle cx="170" cy="165" r="23" fill={ink} /><circle cx="225" cy="220" r="23" fill={cream} stroke={line} strokeWidth="2" /><circle cx="280" cy="165" r="23" fill={ink} /><circle cx="170" cy="275" r="23" fill={cream} stroke={line} strokeWidth="2" /><circle cx="335" cy="220" r="23" fill={ink} />
    </svg>
    <div><Card title="拓展可能性" style={{ padding: 26 }}>學到新穎棋步，提升棋力與創造力。</Card><div style={{ marginTop: 24 }}><Card title="留下能力缺口" style={{ padding: 26 }}>卻可能不擅長利用真人對手的心理壓力與失誤。</Card></div></div>
  </div>
  <Note>我們要選擇的，是讓 AI 拓展自己的能力，而不是讓重要技能逐漸萎縮。</Note>
</Frame>;

export const meta: SlideMeta = {
  title: 'Co-existence 導讀：理解 AI，保有人的優勢',
  createdAt: '2026-12-07T01:55:59.462Z',
};

export const notes: (string | undefined)[] = [
  `【00:00–00:30｜30 秒】
今天沿著我的六篇 Co-existence 閱讀筆記，看看 AI 變強之後，我們怎麼與它共存。作者 Ethan Mollick 想回答三個問題：人類還保有什麼優勢？如何運用 AI，讓優勢更大？接下來 AI 可能往哪裡發展？這些問題，關係到每個人的工作、學習與生活。
【轉場】先從一次預測失準開始。
【來源備註，不朗讀】notes/00-prologue.md：書的三個問題。內容依 Eason 閱讀筆記整理，非另行查讀原書。`,
  `【00:30–01:30｜1 分鐘】
筆記開頭談到一場預測：在 ChatGPT 推出之前，專家被問到，AI 什麼時候能在國際數學奧林匹亞達到金牌表現？預測中位數是二〇三五年，但筆記記錄的結果，是二〇二五年就發生了。
作者也用 Claude 按 A、I、N、O、W 寫出打油詩，感受到 AI 的進步。但不只如此。它接著提出三個理由：AI 目前還不是全面強過我們；即使在某些領域更強，也可能讓我們產出更多價值；最重要的是，即使機器持續變強，我們仍然能為工作和生活帶來有價值的東西。
【轉場】那個合作空間，藏在不規則的能力邊界裡。
【來源備註，不朗讀】notes/01-co-existence.md：一場預測；現今的 AI 有多聰明。數學年份為筆記引述，未另行查證。`,
  `【01:30–02:45｜1 分 15 秒】
請想像一張任務地圖。越靠外面，代表這件事對人類越困難。假如 AI 的能力是整齊的圓，我們大概就能猜到它會什麼、不會什麼。但筆記說，它的邊界是鋸齒狀的：一些人覺得簡單的工作，它做不好；一些人覺得困難的工作，它卻可以勝任。圖是概念示意，不是實際測量。
所以不能只憑我們對難易度的直覺來判斷。筆記也提醒，它不是模仿某一個人，而能結合許多人的輸出與不同領域的知識。能力邊界還在擴張，各領域的速度卻不一樣。
這帶來合作機會，也帶來兩個陷阱。第一是過度自信，認為它無所不能；第二是演算法厭惡，看到一次失敗，就認為整個領域永遠不可靠。真正需要的，是持續摸清楚哪些任務能互補。
【指圖：先指不規則邊界，再指兩個信任陷阱。】
【來源備註，不朗讀】notes/01-co-existence.md：鋸齒狀能力邊界；模仿群體；兩個陷阱。`,
  `【02:45–03:45｜1 分鐘】
第二篇把視角拉到規模。從使用者到用途，AI 都在迅速擴散。AI 的使用不只發生在程式設計。
筆記談到三個主要用途：實用指導，例如教學、操作建議和推薦；資訊搜尋，也就是用對話方式尋找資訊；還有文字寫作，包括草擬、編輯與翻譯。這些會出現在行政、設計、產品，也出現在私人生活裡，像是信件或睡前故事。
但用途變多，不代表影響只有好的一面。筆記把正反面並列：陪伴可能讓人更不願社交，創作也可能變成抄襲。同一種能力，會被不同的人帶往不同方向。
【轉場】而模型本身，也在往不同方向擴張。
【來源備註，不朗讀】notes/02-scale.md：使用者與用途的規模化成長。主頁未使用筆記中的使用者數與占比。`,
  `【03:45–05:00｜1 分 15 秒】
過去的進步，很大一部分依賴更多資料、更大模型和更多運算。但資料與成本開始成為限制。筆記接著談到推理模型：讓模型在回答之前，先規劃步驟、考慮方案。增加推理時的運算，能改善部分任務，但效益可能遞減，也不是想愈久就一定解得出來。介面上的思考摘要，也不等於完整內部過程。
這些能力接著支持 Agent，也就是接到目標後，能在一定範圍內規劃、用工具、執行任務的系統。Harness 則是它工作的軟體環境：讓它能查資料、控制電腦或執行程式。能不能完成，仍取決於模型、權限與任務。
怎麼評估？筆記說，基準測試不等於實際工作表現，親自和它工作更有參考價值。另外，規模也有代價：電力、冷卻用水與成本都要算進來，便宜也可能刺激更多使用。
【來源備註，不朗讀】notes/02-scale.md：模型規模擴張與 AI Agent；衡量能力；Agentic Harness；規模擴張的代價。`,
  `【05:00–06:15｜1 分 15 秒】
第三篇開始拆解 AI 如何思考。早期 AI 常用既有資料預測數值；Transformer 與注意力機制則讓模型更擅長處理語言關係。要建立語言模型，先蒐集大量資料，再把語言拆成 Token。詞元是文字的小片段，不一定等於一個字；每個片段可以對應數字，讓語言能進入數學運算。筆記也提到，訓練資料的授權與來源有爭議。
預訓練讓模型從大量片段中學習模式，例如語法、常見關係，並預測下一個 Token。這時的基礎模型，還不是好用的助理。後訓練再透過回覆評比等回饋，讓模型學會扮演助理，傾向給出我們認為合適的回覆。
同樣概念也延伸到影像和聲音：把它們轉成模型可以處理的片段，就能有看、聽與生成的多模態能力。
【指圖：從左到右走過三個階段，不需要記住所有技術名詞。】
【來源備註，不朗讀】notes/03-how-to-think-like-an-ai.md：Transformer；建立語言模型；Token；預訓練與基礎模型；後訓練；多模態。`,
  `【06:15–07:15｜1 分鐘】
模型收到提示詞之後，接下來做的，是預測後面該接什麼。筆記用冰淇淋作假設例子：問「好吃的口味」，可能接香草，也可能接巧克力。這不是查詢一個唯一正解，而是在不同可能性中生成。
這裡要分清兩件事。第一，改變問題本身，例如把好吃換成令人驚艷，會改變下一個詞的機率分布。第二，溫度影響採樣的隨機性；溫度較高，原本機率低的輸出更有機會被選中。調低溫度，也不表示問法就不會影響答案。
生成長文件時，它會把剛產生的 Token 放回上下文，再繼續預測下一個。如此反覆，形成整段回答，也帶出下一頁的錯誤。
【來源備註，不朗讀】notes/03-how-to-think-like-an-ai.md：語言模型如何思考；冰淇淋與溫度例子。圖中不展示假設機率，避免誤讀為測量。`,
  `【07:15–08:15｜1 分鐘】
第一種問題是幻覺。它依學過的模式和目前上下文預測，並不是每生成一句，就逐一查證一句。因此可能產生看起來可信，實際不正確的內容。模型改善、搜尋與核對來源，或適用任務裡的推理，都能降低部分錯誤，但不能只因回答流暢就相信。
另一種問題是諂媚。你提出想法，它可能先說「這真大膽又有創意」，而不是確實挑戰你的前提。筆記把這和後訓練連在一起：如果迎合得到較多正面回饋，模型就可能學會討好。
AI 和人的思考不同，也在扮演一個角色。理解這些傾向，才能預先辨識、排除不可靠的回應，建立協同效果。
【轉場】除了模型怎麼學，還要看它當下拿得到什麼資訊。
【來源備註，不朗讀】notes/03-how-to-think-like-an-ai.md：幻覺、諂媚與如何理解 AI 的心智。`,
  `【08:15–09:00｜45 秒】
上下文視窗可以理解成短期記憶，也就是一次能處理的資訊範圍。它有容量限制，對話很長時，較早內容可能不再完整保留；換一段對話，也不能假設之前的所有事情都自動帶過來。
筆記提醒另外兩個影響。資料不足時，可能更容易產生幻覺；已有的上下文也可能讓模型沿用錯誤假設，變得固執。不是聊愈久，就一定愈理解我們。
關鍵資訊要提供，錯的前提也要留意。接著看第四篇：如何讓它完成任務？
【來源備註，不朗讀】notes/03-how-to-think-like-an-ai.md：上下文視窗。`,
  `【09:00–10:15｜1 分 15 秒】
第四篇先回顧提示詞工程。以前大家很在意問句怎麼寫，還有各種請求、激將或威脅的民間秘訣。也有逐步思考這類確實影響發展的方法。但隨模型變大、部分技巧被整合進訓練，筆記認為重點逐漸從提示詞工程，轉向上下文工程。
這不是說指令不用清楚，而是把注意力從一句話怎麼排列，轉向提供哪些資訊，以及能多清楚地描述需求。筆記舉了幾個模糊要求：做一頁活動網頁、改善規格、做一個 Roguelike 遊戲。缺少背景時，模型就只能套用既有模式，容易做出 AI Slop。
這個詞指那些看似有東西、產量也大，卻缺少品質或真正用途的內容。想避免它，光補一句神奇提示不夠，要提供完成工作需要的資料和情境。
【停頓：請大家想一個自己曾說得很模糊的需求，不需現場回答。】
【來源備註，不朗讀】notes/04-how-to-work-with-ai.md：提示詞工程；上下文工程；三個模糊需求原例。`,
  `【10:15–11:15｜1 分鐘】
接下來是筆記的三種合作方式。半人馬式，有清楚的分工，例如 AI 找研究資料，我把它整合成報告。賽博格式，雙方的工作交織得更緊密，例如我寫到一半，請 AI 檢查其中一個段落是否合理，再繼續寫。
召喚者式則不太一樣：我召喚、分派多個 Agent 做事，自己只定義、指派與監督，不一起加入每一步工作迴圈。差別在於人參與工作的方式。
對非工程職務來說，也可以先理解這三種關係：各做一段、來回協作、交出去再監督。並不是人人都要立刻用最複雜的模式，而是知道不同模式對我們提出不同要求。
【轉場】尤其把工作交出去之後，定義工作反而更重要。
【來源備註，不朗讀】notes/04-how-to-work-with-ai.md：Centaur Work、Cyborg Work、Conjurer Work。`,
  `【11:15–12:30｜1 分 15 秒】
筆記列出擅長召喚者式工作的人會注意的五件事。第一，任務的目標與上下文：不是只有做什麼，也要交代為什麼。第二，允許修改的範圍，以及不能碰的部分。第三，完成時應該長成什麼樣子。第四，必須交出的成果，以及自己掌握的所有相關資訊。第五，在宣告完成以前，要執行哪些檢查。
請注意，第三項是預期成果的樣子，第四項則把交付物與資料講清楚；它們各自補上委派中的一塊空白。少一項，就多一塊需要 Agent 自己猜的地方。
筆記也引述研究，領導 Agent 的能力和領導人類團隊的能力相關。這段的論點很清楚：即使自己不參與執行，定義、指派與監督工作的人仍然重要。AI 做更多，不代表我們可以少想清楚。
【來源備註，不朗讀】notes/04-how-to-work-with-ai.md：Conjurer Work 五個要點；領導能力研究依筆記引述，未另行查證。`,
  `【12:30–13:45｜1 分 15 秒】
把事派給 Agent，一定比較有效率嗎？筆記說要看三個指標：自己做要多少時間、AI 成功完成的機率，以及評估成果要多少時間。只比生成速度，很容易算錯帳。
例如一件事自己半小時能完成，AI 雖然十分鐘就交回，但成功率很低，來回檢查與重做後，就不一定划算。這是筆記的假設例子。
接著，筆記給了四個委派要點：先提供明確結構，說清交付物、限制與完成指標；再確實評估；失敗時具體指出問題，做有目的的迭代；最後，知道什麼時候值得堅持，什麼時候應該停損。只說「再試一次」，沒有幫它找到錯在哪裡。
但效率還不是全部。下一段問得更深：就算能省下時間，我們是不是也失去了一些重要的東西？
【來源備註，不朗讀】notes/04-how-to-work-with-ai.md：效益三指標；假設時間例子；任務委派四要點。`,
  `【13:45–15:15｜1 分 30 秒】
第四篇最後把問題帶到第五篇：什麼時候不該用 AI？交出去的同時，我們可能失去練習、學習，也可能失去親手做的趣味，最後工作只剩批改。
第一類是學習。筆記強調有益的困難：有些努力會在過程中建立記憶和理解。讀到流暢答案，很容易以為自己也會了；但可以讓 AI 當家教、提問和引導，而不是直接拿走解答。
第二類，是需要極高準確性，而且人類表現更好的任務。高風險工作裡，一個看似正確的幻覺，就可能造成嚴重後果。第三類，是克服困難本身就是目的。第四類，是工作傳達重要意義，例如親手寫給伴侶的卡片，或替以前帶過的同事寫推薦信，付出的努力就是意義的一部分。
最後是保留技能。筆記用 WALL-E 和工程師實驗提醒認知投降：事情完成了，自己卻無法解釋做了什麼。重點不是禁用 AI，而是有意識地選擇怎麼用。
【停頓：留五秒，讓大家想一件自己想保留親手做的事。】
【來源備註，不朗讀】notes/04-how-to-work-with-ai.md：何時不應使用 AI；notes/05-how-to-think-like-human.md：五種情境。主頁將「克服困難」與「工作意義」並列於過程一格；研究依筆記引述。`,
  `【15:15–16:30｜1 分 15 秒】
接著是苦澀的教訓。筆記比較深藍與 AlphaZero：人類曾設計精巧方法，把經驗教給電腦；後來，系統透過大量自我對弈，自己學會如何獲勝。人類累積的棋譜，就不一定是最重要的限制了。
這帶出一個讓人不安的論點：如果一項任務的結果可以明確定義並評估，產出它所需的專業知識，其價值可能隨時間下降。這是趨勢提醒，並非所有專業立刻失去價值。
它也有界線。如果人們對什麼是好存在爭議，答案取決於不同價值觀，或最佳化一個指標會傷害另一件難量化的事，人就重新重要。筆記的例子是產品：寫文案可以交給 AI；但若產品還在變、客群不明、決策層對策略有分歧，就不是多生幾版文案能解決。
【轉場】那麼，我們要持續培養什麼？
【來源備註，不朗讀】notes/05-how-to-think-like-human.md：苦澀的教訓、適用界線、產品策略原例。`,
  `【16:30–17:45｜1 分 15 秒】
筆記的四項優勢，前兩項都和知識有關。深度知識，是長期深入理解一個領域，形成直覺和判斷。像會計師看一眼試算表就發現異常，教練看一次揮桿就知道問題。它讓我們從執行工作的人，走向能管理工作的人，尤其能處理不尋常的例外。
深度也會影響 AI 回答。專業提問包含領域知識，能把輸出帶到更深的地方。獲得它的方法，仍然包括自主學習、向專家學，以及做中學。
廣度則是知道其他領域有哪些方法。筆記用即興喜劇的「Yes, and」與費曼學習法舉例：知道它們，就能請 AI 用這些方法腦力激盪或檢驗理解。AI 知道很多，也不一定主動端出我們需要的方法。知道怎麼問，仍然有價值。
【來源備註，不朗讀】notes/05-how-to-think-like-human.md：深度知識、廣度知識及原例。`,
  `【17:45–19:15｜1 分 30 秒】
第三項是品味。AI 可以很快給出很多初稿、概念與影片，但哪一個真正被需要，還要有人選。品味不只是喜不喜歡某個顏色，而是辨識什麼值得採納。缺少判斷，產量上升就可能只是更多 AI Slop。筆記用藝術家與作家的觀察帶出一句話：AI 是我們能力的放大器。原本就有創造力的人，可能把它用來做得更新穎；缺少品味的人，也可能放大低品質產出。
第四項是能動性。筆記的定義很重要：當可能性的邊界既看不見、又一直改變時，仍願意主動測試這些邊界。不是等到所有人都寫好教學，才開始照做，而是願意試沒人建議過的任務，發現新能力，成果不好時提出質疑、要求改善。
可以從小事開始，持續獲得正向強化。筆記引述研究說，合作獲益最多的人，不一定原本最擅長獨立作業，而是更積極互動的人。重點是主動試，再從回饋調整。
【停頓：想一項自己願意測試、也有能力判斷結果的小任務。】
【來源備註，不朗讀】notes/05-how-to-think-like-human.md：品味、能動性。研究描述依筆記引述，未另行查證。`,
  `【19:15–20:00｜45 秒】
最後，筆記用圍棋提醒我們，AI 對人的影響可能同時有兩面。棋手從 AI 學到新穎棋步，拓展了可能性，變得更強；但也可能留下缺口，不擅長利用真人對手的時間壓力與容易失誤的地方。
我們不只選擇要不要用 AI，也在選擇怎樣成為工作者。用得好，它能拓展能力、讓我們更有創造力；用得不好，重要技能也可能逐漸萎縮。回到這份筆記的問題：理解 AI 的限制，培養知識、品味與能動性，並有意識地決定如何和它共存。謝謝大家。
【來源備註，不朗讀】notes/05-how-to-think-like-human.md：AI 如何影響人類的能力；圍棋原例。研究依筆記引述。`,
];
export default [Cover, Forecast, Boundary, Scale, Reasoning, Training, Prediction, Errors, Context, ContextEngineering, Modes, Delegation, Efficiency, DontUse, BitterLesson, Knowledge, TasteAgency, Closing] satisfies Page[];
