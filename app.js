const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const html = document.documentElement;
const langBtn = $('#lang-btn'), themeBtn = $('#theme-btn');
const sLang = localStorage.getItem('ho-lang') || 'en';
const sTheme = localStorage.getItem('ho-theme') || 'dark';
html.setAttribute('data-lang', sLang); html.setAttribute('data-theme', sTheme);
langBtn.textContent = sLang === 'en' ? 'EN' : '中';
langBtn.addEventListener('click', () => { const n = html.getAttribute('data-lang') === 'en' ? 'zh' : 'en'; html.setAttribute('data-lang', n); localStorage.setItem('ho-lang', n); langBtn.textContent = n === 'en' ? 'EN' : '中'; });
themeBtn.addEventListener('click', () => { const n = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; html.setAttribute('data-theme', n); localStorage.setItem('ho-theme', n); });

$('#hero-viz').innerHTML = `<svg viewBox="0 0 540 540" xmlns="http://www.w3.org/2000/svg">
  ${(() => { const cols = ['#ffb04d','#5fbf99','#ffd06a','#5fdcff','#ff7bbf','#a87aff']; const labels = ['REST','FOCUS','LEARNING','COGNITION','EMOTION','EVOLUTION']; let out = ''; const sw = 360, sh = 38, gap = 14; const startY = 100; for (let i = 0; i < 6; i++) { const y = startY + i * (sh + gap); out += `<rect x="90" y="${y}" width="${sw}" height="${sh}" rx="6" fill="${cols[i]}" opacity="${0.18 + i*0.04}" stroke="${cols[i]}" stroke-opacity="0.7"/><text x="110" y="${y + sh/2 + 4}" font-family="Geist" font-size="14" font-weight="600" fill="${cols[i]}">${labels[i]}</text>`; } return out; })()}
  <text x="270" y="480" text-anchor="middle" font-family="Geist Mono" font-size="11" fill="var(--muted)" letter-spacing="3">↑ TUNED · 6 LAYERS · COUPLED ↓</text>
</svg>`;

const layers = [
  { id: 'rest',  en_n: 'Rest',  zh_n: '休息',  en_d: 'sleep, recovery, parasympathetic dominance, the substrate of every other layer.', zh_d: '睡眠、恢复、副交感主导、其他每一层的底层。', en_u: 'circadian alignment, sleep architecture, daylight exposure', zh_u: '昼夜对齐、睡眠结构、日光暴露' },
  { id: 'focus', en_n: 'Focus', zh_n: '专注', en_d: 'sustained attention, the gateway from rest to productive work; downstream of sleep, upstream of learning.', zh_d: '持续注意，从休息到生产性工作的门户；睡眠的下游、学习的上游。', en_u: 'context switching cost, environmental friction, default-mode-network suppression', zh_u: '语境切换成本、环境摩擦、默认模式网络抑制' },
  { id: 'learn', en_n: 'Learning', zh_n: '学习', en_d: 'encoding new patterns; depends on focus quality and is gated by sleep-mediated consolidation.', zh_d: '编码新模式；依赖专注质量，由睡眠中介的巩固把关。', en_u: 'spacing, retrieval practice, sleep-mediated consolidation', zh_u: '间隔、提取练习、睡眠中介的巩固' },
  { id: 'cog',   en_n: 'Cognition', zh_n: '认知', en_d: 'reasoning, abstraction, planning; the emergent product of well-tuned focus and learning.', zh_d: '推理、抽象、规划；调谐良好的专注与学习的涌现产物。', en_u: 'working-memory load, abstraction range, prior-update willingness', zh_u: '工作记忆负载、抽象范围、更新先验的意愿' },
  { id: 'emo',   en_n: 'Emotion', zh_n: '情绪', en_d: 'affect regulation, motivation; runs on top of cognition but feeds back into focus and rest.', zh_d: '情感调节、动机；在认知之上运行，但反馈回专注与休息。', en_u: 'autonomic regulation, social-context calibration, recovery channel availability', zh_u: '自主神经调节、社会语境校准、恢复通道可用性' },
  { id: 'evol',  en_n: 'Self-Evolution', zh_n: '自我演化', en_d: 'long-arc identity update; only stable when the five layers below are tuned.', zh_d: '长弧身份更新；仅在下方五层调谐时稳定。', en_u: 'identity coherence over decade, value-shift integration, narrative repair capacity', zh_u: '十年内身份融贯、价值转变整合、叙事修复能力' },
];

function renderLayers() {
  $('#lay-grid').innerHTML = layers.map(l => `<div class="card" data-l="${l.id}"><div class="card-tag">${l.id}</div><h3><span lang="en">${l.en_n}</span><span lang="zh">${l.zh_n}</span></h3><p><span lang="en">${l.en_d}</span><span lang="zh">${l.zh_d}</span></p><div class="row"><span class="lab"><span lang="en">tune via</span><span lang="zh">调谐方式</span></span><span class="val"><span lang="en">${l.en_u}</span><span lang="zh">${l.zh_u}</span></span></div></div>`).join('');
}
renderLayers();

const probes = [
  { id: 'productivity', en_t: 'Productivity Advice', zh_t: '生产力建议',
    en_h: 'Why does productivity advice never seem to work for me?', zh_h: '为何生产力建议对我从来不灵？',
    en_a: `Almost certainly because it is targeting the wrong layer.

Most productivity advice operates at the focus or cognition layer (better tools, better systems, better time-blocking). For most adults whose advice does not work, the binding constraint is below those layers — specifically rest. The system is not "low on productivity," it is low on the substrate that productive work runs on. Adding focus tooling to a sleep-deprived runtime is like installing a faster CPU into a chassis with no power supply: the upgrade does not engage.

Three diagnostics, in order of cheapness. (1) Audit total sleep over the last 30 days. If you average below 7 hours, no advice above the rest layer will produce the result the advice claims. The single most reliable productivity intervention is one that the productivity genre rarely sells: sleep more. (2) Audit recovery quality, not just duration. Sleep duration with poor architecture (interrupted, alcohol-affected, screen-affected) is upper-layer noise, not lower-layer signal. (3) Audit emotional load. If your emotion layer is consuming most of your cognitive budget, focus advice cannot route around it. The advice will sound great and produce nothing because the cognition is being spent on emotional regulation, not work.

The harder honesty: productivity advice that targets the rest layer is unsexy and undersold because the genre cannot package "sleep more" as a course. The advice that gets sold is the advice that fits the format. The format failure is structural; the actual leverage is downstream.`,
    zh_a: `几乎肯定是因为它瞄准了错误的层。

多数生产力建议在专注或认知层操作（更好的工具、更好的系统、更好的时间块）。对建议不起作用的多数成年人，约束性约束在那些层之下——具体是休息。系统不是"生产力低"，而是"生产性工作运行其上的底层"低。给睡眠不足的运行时加专注工具，像在没有电源的机箱里装更快的 CPU：升级不接合。

三个诊断，按便宜度排序。(1) 审计过去 30 天的总睡眠。若你平均低于 7 小时，休息层之上的任何建议都不会产生其所声称的结果。最可靠的单一生产力干预，是生产力类型很少卖的：多睡。(2) 审计恢复质量，不仅时长。结构差（被打断、酒精影响、屏幕影响）的睡眠时长是上层噪声，不是下层信号。(3) 审计情绪负荷。若你的情绪层正在消耗大部分认知预算，专注建议无法绕开它。建议会听起来很棒、产出零，因为认知在被花在情绪调节上、不在工作上。

更难的诚实：瞄准休息层的生产力建议不性感、卖不动，因为类型无法把"多睡"打包成一门课。卖出去的建议是适合格式的建议。格式失败是结构性的；真正的杠杆在下游。` },
  { id: 'self-evolution', en_t: 'Self-Evolution Pace', zh_t: '自我演化的速率',
    en_h: 'How fast can a person actually change?', zh_h: '一个人实际能多快改变？',
    en_a: `Slower than the genre suggests, faster than nihilism suggests, and the relevant variable is which layer is changing.

Three timescales for self-evolution.

(1) Fast: hours to weeks. Specific behaviour patterns (a habit, a sleep schedule, a phone-use rule) can change in this window when the upper layers are stable. The genre often sells this as the only timescale that exists; it is just one of three.

(2) Medium: 6 months to 3 years. Identity-adjacent shifts — vocational direction, friendship cluster, aesthetic register — operate at this speed. Anything faster is usually performative; anything that took less than 6 months to settle was already in motion before the apparent change. The genre often pretends this layer can be hacked; it can be supported, not hacked.

(3) Slow: 5–15 years. Deep identity update — the kind where the self at the end of the period is not strictly continuous with the self at the start in some load-bearing way. This is the timescale at which "becoming a different person" actually happens. It cannot be willed; it can be hosted. Most people who undergo this kind of change report not noticing it until it had already happened.

The honest reframe. The question "how fast can I change" is mostly the wrong question; the right question is "what timescale is the change I want operating at, and am I matching the work to the timescale." Trying to make a 5-year shift in a 5-week window produces the burnout-pattern most adults eventually recognise; trying to make a 5-week shift over 5 years is the inverse failure (rumination without traction). The OS framing makes the timescale visible.

What this engine refuses to pretend: that any timescale is universally available. Some changes the genre promises in 30 days require 5 years; some changes the genre treats as impossible can happen in months when the lower layers are tuned. The matching is the discipline.`,
    zh_a: `比类型暗示的更慢，比虚无主义暗示的更快，相关变量是哪一层在变。

自我演化的三种时间尺度。

(1) 快：小时到周。当上层稳定时，特定行为模式（一个习惯、一个睡眠表、一条手机使用规则）可以在此窗口改变。类型常把这卖作"唯一存在的时间尺度"；它只是三者之一。

(2) 中：6 个月到 3 年。身份邻近的位移——职业方向、朋友群体、美学语域——以此速率运行。比这快的多半是表演性的；不到 6 个月就定下来的东西，在表观变化之前就已经在动。类型常假装这层可以被黑；它可以被支持，不可以被黑。

(3) 慢：5–15 年。深度身份更新——期末的自我与期初的自我在某些承重方式上不严格连续。这是"成为不同的人"实际发生的时间尺度。它无法靠意志；它可以被承托。多数经历此种改变的人报告：直到改变已经发生才注意到。

诚实重构。"我能多快改变"问题多半是错的问题；正确问题是"我想要的改变在哪个时间尺度上运行、我是否在把工作匹配到时间尺度"。试图在 5 周窗口里做 5 年的位移会产出多数成年人最终识别的倦怠模式；试图在 5 年内做 5 周的位移是反向失败（无牵引力的反刍）。OS 框架让时间尺度可见。

本引擎拒绝假装的事：任何时间尺度都普遍可得。类型在 30 天内承诺的某些改变需要 5 年；类型视为不可能的某些改变在下层调谐时可以在数月内发生。匹配本身就是戒律。` },
  { id: 'binding-layer', en_t: 'Binding Layer', zh_t: '约束层',
    en_h: 'How do I find which layer is binding for me right now?', zh_h: '我如何找到此刻对我约束的那一层？',
    en_a: `By auditing the layers from the bottom up.

Most adults assume the binding layer is at the top (cognition, emotion, self-evolution) because those are the layers they think about. The audit nearly always reveals it is lower.

The bottom-up audit. (1) Rest: are you averaging under 7 hours of sleep, with poor architecture, or with significant alcohol/screen interference? If yes, the binding layer is rest; nothing above will respond to intervention until rest is tuned. Stop reading; sleep more for two weeks; re-audit. (2) Focus: with rest tuned, can you sustain attention on a single moderately interesting task for 45 minutes without phone-checking? If no, the binding layer is focus; environmental and habit interventions are upstream of any cognitive work. (3) Learning: with focus tuned, are you encoding new material at a rate that compounds across weeks? If not — if every week is a new start — the binding layer is learning, often via insufficient retrieval practice and over-reliance on consumption. (4) Cognition: with learning tuned, are you producing novel synthesis that integrates across domains? If no, the binding layer is cognition, and it is usually a working-memory or prior-update issue. (5) Emotion: with cognition tuned, is your emotional load consuming most of your cognitive budget? If yes, the binding layer is emotional regulation, and it usually requires a different kind of work than the previous four layers. (6) Self-evolution: only audit this layer when 1–5 are tuned; if you start here, you will overweight it and miss the actual binding.

The diagnostic insight. Most adults\' binding layer is rest, focus, or emotion — and the genre sells advice for cognition and self-evolution. The mismatch is the failure mode the OS framing exists to surface.

What this engine refuses to pretend: that the audit is one-time. The binding layer rotates every few months for most adults; the audit is a quarterly practice, not a single diagnosis.`,
    zh_a: `从下而上审计层。

多数成年人假定约束层在顶部（认知、情绪、自我演化），因为这些是他们思考的层。审计几乎总揭示它在更低处。

自下而上的审计。(1) 休息：你平均不到 7 小时睡眠、结构差、或有显著酒精/屏幕干扰吗？若是，约束层是休息；在休息调谐之前，上面任何东西都不会响应干预。停止阅读；多睡两周；再审计。(2) 专注：在休息调谐下，你能在一项中等有趣任务上持续注意 45 分钟而不查手机吗？若否，约束层是专注；环境与习惯干预在任何认知工作的上游。(3) 学习：在专注调谐下，你以跨周复利的速率编码新材料吗？若否——若每周都是新起点——约束层是学习，常通过提取练习不足与对消费的过度依赖。(4) 认知：在学习调谐下，你产出跨领域整合的新颖综合吗？若否，约束层是认知，通常是工作记忆或更新先验的问题。(5) 情绪：在认知调谐下，你的情绪负荷消耗大部分认知预算吗？若是，约束层是情绪调节，它通常需要与前四层不同种类的工作。(6) 自我演化：仅在 1–5 已调谐时审计此层；若从这里开始，你会过度加权它并错过真实约束。

诊断洞察。多数成年人的约束层是休息、专注或情绪——而类型卖的是认知与自我演化的建议。错配是 OS 框架存在以浮现的失败模式。

本引擎拒绝假装的事：审计是一次性的。多数成年人的约束层每几个月轮换一次；审计是季度练习，不是单次诊断。` },
  { id: 'ai-tools', en_t: 'AI Tools', zh_t: 'AI 工具',
    en_h: 'Can AI tools actually upgrade the human OS?', zh_h: 'AI 工具能真的升级人类 OS 吗？',
    en_a: `Some layers yes, some no, and the discourse misses the asymmetry.

Where AI helps. (1) Cognition layer. AI as a writing partner, abstraction sharpener, prior-checker, and search-cost reducer is a real upgrade for the cognition layer for most readers. The leverage is not "AI does the thinking"; it is "AI lowers the cost of certain cognitive subroutines (lookup, summary, structuring) so the human can spend cognition on what only the human can do." This is real and underused. (2) Learning layer. AI tutors with calibrated difficulty are a real improvement on most static educational materials; spaced retrieval with AI-generated questions is also an improvement. The leverage compounds slowly.

Where AI does not help and often hurts. (1) Rest layer. AI tools are mostly screen-mediated; the rest layer is screen-degraded. The net effect of AI tooling on rest is usually negative, regardless of the tool\'s intent. (2) Focus layer. AI assistants increase notification volume in most deployments; the focus layer is volume-sensitive. Without aggressive boundary work, AI tooling makes focus worse, not better. (3) Emotion layer. AI emotional companionship is a category of tool that performs well in 6-week studies and underperforms the alternatives (real human relationships, embodied practices) in 6-year ones. The genre keeps selling it; the long-term data is not encouraging.

The honest position. AI can upgrade two of the six layers; it neutralises or degrades three; the sixth (self-evolution) is structurally outside its reach. Net OS improvement requires using AI for the layers it helps and refusing it for the layers it does not. Most users do the inverse — heavy AI in the rest, focus, and emotion layers, light AI in cognition and learning — and report the OS feels worse than before.

What this engine refuses to pretend: that the asymmetry is widely understood. It is not; the genre is funded to over-sell AI for every layer, and the over-selling produces the outcomes most users describe.`,
    zh_a: `某些层是，某些不是，话语错过了不对称性。

AI 帮助的地方。(1) 认知层。AI 作为写作伙伴、抽象锐化器、先验检查器、搜索成本降低器，对多数读者而言是认知层的真实升级。杠杆不是"AI 思考"；是"AI 降低某些认知子例程（查找、摘要、结构化）的成本，让人类把认知花在唯有人类能做的事上"。这真实且未被充分使用。(2) 学习层。带校准难度的 AI 导师比多数静态教育材料确实改进；带 AI 生成问题的间隔提取也改进。杠杆缓慢复利。

AI 不帮助甚至常伤害的地方。(1) 休息层。AI 工具多半屏幕中介；休息层被屏幕降级。AI 工具对休息的净效应通常为负，与工具意图无关。(2) 专注层。AI 助手在多数部署中增加通知量；专注层对量敏感。无积极边界工作，AI 工具让专注变差不变好。(3) 情绪层。AI 情感陪伴是一类在 6 周研究里表现好、在 6 年研究里低于替代品（真实的人类关系、具身实践）的工具。类型继续卖；长期数据并不鼓舞人心。

诚实立场。AI 能升级六层中的两层；中和或降级三层；第六层（自我演化）结构上在其触达之外。OS 净改进需要在它帮助的层使用 AI、在它不帮助的层拒绝它。多数用户做反向——休息、专注、情绪层重 AI，认知与学习层轻 AI——并报告 OS 感觉比从前更差。

本引擎拒绝假装的事：不对称被广泛理解。它不被理解；类型被资助以过度推销 AI 给每一层，过度推销产出多数用户所描述的结果。` },
  { id: 'os-bug', en_t: 'OS Bug', zh_t: 'OS Bug',
    en_h: 'Sometimes the whole OS feels broken. Is that a bug or a feature?', zh_h: '有时整个 OS 感觉坏了。是 bug 还是特性？',
    en_a: `Almost always a feature, and treating it as a bug is the failure mode that produces real damage.

What "the whole OS feels broken" usually means. The integrated experience of running a human runtime under load — fatigue across multiple layers simultaneously, accompanied by a felt sense that none of the layers can recover the others. The genre describes this as breakdown, depression, midlife crisis, depending on which decade it occurs in. Structurally, it is the system signalling that the load it has been carrying is no longer sustainable on the existing tuning.

Three readings of why it is a feature. (1) The signal protects the substrate. Without the felt sense that "the whole OS is broken," the runtime would continue running until the rest layer collapsed catastrophically. The signal is the warning; the warning is the protection. Treating it as a bug — pushing through, masking with stimulants, optimising harder — disables the warning without removing the load. (2) The signal forces re-tuning. The "broken" feeling is uncomfortable enough to motivate work that comfort never would. Most adult OS re-tunings happen during periods that felt "broken" at the time and revealed themselves as transitions in retrospect. (3) The signal is information about the configuration, not the runtime. The system is not broken; the configuration the system is being asked to run is broken. The fix is in the configuration, not the runtime; the genre often gets this backwards and tries to fix the runtime.

The harder honesty. Some "broken OS" experiences are clinical — depression, anxiety disorders, trauma response — and need clinical work, not philosophical reframing. The OS framing is not a substitute. The right rule of thumb: if the broken feeling persists past 8 weeks despite obvious lower-layer interventions (rest, environment, social network), the next move is a clinician, not another self-help book.

What this engine refuses to pretend: that the broken feeling is the enemy. It is the messenger. Killing the messenger is the failure mode the genre is structurally calibrated to produce.`,
    zh_a: `几乎总是特性，把它当 bug 处理是产生真实伤害的失败模式。

"整个 OS 感觉坏了"通常意味着什么。在负荷下运行人类运行时的整合体验——多层同时疲惫，伴有"无层能恢复其他层"的被感受到的感觉。类型按它出现于哪个十年描述为崩溃、抑郁、中年危机。结构上，它是系统在信号化：所承担的负荷在既有调谐下不再可持续。

为何它是特性的三种读法。(1) 信号保护底层。没有"整个 OS 坏了"的被感受到的感觉，运行时会继续运行直到休息层灾难性地崩溃。信号就是警告；警告就是保护。把它当 bug 处理——硬撑过去、用兴奋剂掩盖、更努力优化——禁用警告但不移除负荷。(2) 信号强制重新调谐。"坏"的感觉足够不适以激发舒适绝不会的工作。多数成年人 OS 重新调谐发生在当时感觉"坏了"、事后回看作为过渡才显现的时期。(3) 信号是关于配置的信息，不是关于运行时的。系统未坏；系统被要求运行的配置坏了。修复在配置里，不在运行时里；类型常把这弄反并试图修复运行时。

更难的诚实。某些"OS 坏了"的体验是临床的——抑郁、焦虑障碍、创伤反应——需要临床工作，不是哲学重构。OS 框架不是替代。恰当经验法则：若坏的感觉在明显的下层干预（休息、环境、社交网络）下仍持续超过 8 周，下一步是临床医生，不是另一本自助书。

本引擎拒绝假装的事：坏的感觉是敌人。它是信使。杀信使是类型在结构上校准产出的失败模式。` },
];

function renderProbes() {
  $('#prompt-grid').innerHTML = probes.map(p => `<button class="prompt-btn" data-id="${p.id}"><span class="pt-tag">probe</span><strong><span lang="en">${p.en_t}</span><span lang="zh">${p.zh_t}</span></strong><div style="margin-top:6px; color: var(--muted); font-size: 12px;"><span lang="en">${p.en_h}</span><span lang="zh">${p.zh_h}</span></div></button>`).join('');
  $$('.prompt-btn').forEach(b => b.addEventListener('click', () => { const p = probes.find(x => x.id === b.dataset.id); const lang = html.getAttribute('data-lang'); $('#mirror-out').textContent = lang === 'en' ? p.en_a : p.zh_a; }));
}
renderProbes();

function heuristic(text) {
  const lang = html.getAttribute('data-lang');
  const t = text.toLowerCase();
  const found = [];
  for (const l of layers) { const re = new RegExp(l.id + '|' + l.zh_n, 'i'); if (re.test(t)) found.push(l.en_n); }
  if (lang === 'en') return `Heuristic read · layers named: ${found.length ? found.join(' · ') : 'none flagged'}.\n\nThe canned probes above are cleaner than this fallback.`;
  return `启发式读取 · 命名的层：${found.length ? found.join(' · ') : '无标记'}。\n\n上方的预设探针比这个回退更干净。`;
}

$('#mirror-go').addEventListener('click', () => { const text = $('#mirror-input').value.trim(); if (!text) return; $('#mirror-out').textContent = heuristic(text); });
