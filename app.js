'use strict';

/* 人教版一年级上册生字：1–5 课来自《第1周 语文字卡》，6–14 课为同步拓展 */
const LESSONS = [
  {
    id: 1, title: '识字1 天地人', chars: [
      { c: '天', p: 'tiān', w: ['天空', '白天'], emoji: '☀️' },
      { c: '地', p: 'dì', w: ['大地', '地面'], emoji: '🌍' },
      { c: '人', p: 'rén', w: ['人们', '大人'], emoji: '🧍' },
      { c: '你', p: 'nǐ', w: ['你好', '你们'], emoji: '👋' },
      { c: '我', p: 'wǒ', w: ['我们', '自我'], emoji: '🙋' },
      { c: '他', p: 'tā', w: ['他们', '其他'], emoji: '👦' }
    ]
  },
  {
    id: 2, title: '识字2 金木水火土', chars: [
      { c: '一', p: 'yī', w: ['一个', '第一'], emoji: '1️⃣' },
      { c: '二', p: 'èr', w: ['二月', '二人'], emoji: '2️⃣' },
      { c: '三', p: 'sān', w: ['三只', '三天'], emoji: '3️⃣' },
      { c: '四', p: 'sì', w: ['四个', '四季'], emoji: '4️⃣' },
      { c: '五', p: 'wǔ', w: ['五个', '五天'], emoji: '5️⃣' },
      { c: '上', p: 'shàng', w: ['上面', '上山'], emoji: '⬆️' },
      { c: '下', p: 'xià', w: ['下面', '下雨'], emoji: '⬇️' }
    ]
  },
  {
    id: 3, title: '识字3 口耳目', chars: [
      { c: '口', p: 'kǒu', w: ['口水', '门口'], emoji: '👄' },
      { c: '耳', p: 'ěr', w: ['耳朵', '木耳'], emoji: '👂' },
      { c: '目', p: 'mù', w: ['目光', '耳目'], emoji: '👁️' },
      { c: '手', p: 'shǒu', w: ['手心', '小手'], emoji: '✋' },
      { c: '足', p: 'zú', w: ['足球', '手足'], emoji: '🦶' },
      { c: '站', p: 'zhàn', w: ['站立', '站好'], emoji: '🧍' },
      { c: '坐', p: 'zuò', w: ['坐下', '坐好'], emoji: '🪑' }
    ]
  },
  {
    id: 4, title: '识字4 日月水火', chars: [
      { c: '日', p: 'rì', w: ['日子', '日出'], emoji: '🌞' },
      { c: '月', p: 'yuè', w: ['月亮', '月光'], emoji: '🌙' },
      { c: '水', p: 'shuǐ', w: ['河水', '水杯'], emoji: '💧' },
      { c: '火', p: 'huǒ', w: ['火苗', '火车'], emoji: '🔥' },
      { c: '山', p: 'shān', w: ['大山', '山上'], emoji: '⛰️' },
      { c: '石', p: 'shí', w: ['石头', '宝石'], emoji: '🪨' },
      { c: '田', p: 'tián', w: ['田地', '水田'], emoji: '🌾' },
      { c: '禾', p: 'hé', w: ['禾苗', '禾田'], emoji: '🌱' }
    ]
  },
  {
    id: 5, title: '识字5 对韵歌', chars: [
      { c: '对', p: 'duì', w: ['对错', '对子'], emoji: '✅' },
      { c: '云', p: 'yún', w: ['白云', '云朵'], emoji: '☁️' },
      { c: '雨', p: 'yǔ', w: ['下雨', '雨水'], emoji: '🌧️' },
      { c: '风', p: 'fēng', w: ['大风', '风车'], emoji: '🌬️' },
      { c: '花', p: 'huā', w: ['花朵', '开花'], emoji: '🌸' },
      { c: '鸟', p: 'niǎo', w: ['小鸟', '鸟儿'], emoji: '🐦' },
      { c: '虫', p: 'chóng', w: ['虫子', '小虫'], emoji: '🐛' }
    ]
  },
  {
    id: 6, title: '识字6 画', chars: [
      { c: '远', p: 'yuǎn', w: ['远方', '远近'], emoji: '🏞️' },
      { c: '有', p: 'yǒu', w: ['有人', '有用'], emoji: '🎁' },
      { c: '色', p: 'sè', w: ['颜色', '红色'], emoji: '🎨' },
      { c: '近', p: 'jìn', w: ['近处', '附近'], emoji: '📍' },
      { c: '听', p: 'tīng', w: ['听话', '听见'], emoji: '👂' },
      { c: '无', p: 'wú', w: ['无声', '无用'], emoji: '🚫' },
      { c: '声', p: 'shēng', w: ['声音', '大声'], emoji: '🔊' },
      { c: '去', p: 'qù', w: ['出去', '去年'], emoji: '🚶' },
      { c: '还', p: 'hái', w: ['还有', '还在'], emoji: '↩️' },
      { c: '来', p: 'lái', w: ['回来', '来了'], emoji: '🏃' }
    ]
  },
  {
    id: 7, title: '识字7 大小多少', chars: [
      { c: '多', p: 'duō', w: ['很多', '多少'], emoji: '➕' },
      { c: '少', p: 'shǎo', w: ['多少', '少见'], emoji: '➖' },
      { c: '黄', p: 'huáng', w: ['黄色', '黄牛'], emoji: '💛' },
      { c: '牛', p: 'niú', w: ['小牛', '牛奶'], emoji: '🐮' },
      { c: '只', p: 'zhī', w: ['一只', '几只'], emoji: '1️⃣' },
      { c: '猫', p: 'māo', w: ['小猫', '猫咪'], emoji: '🐱' },
      { c: '边', p: 'biān', w: ['旁边', '边上'], emoji: '↔️' },
      { c: '鸭', p: 'yā', w: ['鸭子', '小鸭'], emoji: '🦆' },
      { c: '苹', p: 'píng', w: ['苹果', '苹果'], emoji: '🍎' },
      { c: '果', p: 'guǒ', w: ['水果', '果子'], emoji: '🍎' },
      { c: '杏', p: 'xìng', w: ['杏子', '杏花'], emoji: '🍑' },
      { c: '桃', p: 'táo', w: ['桃子', '桃花'], emoji: '🍑' }
    ]
  },
  {
    id: 8, title: '识字8 小书包', chars: [
      { c: '书', p: 'shū', w: ['看书', '书包'], emoji: '📖' },
      { c: '包', p: 'bāo', w: ['书包', '包子'], emoji: '🎒' },
      { c: '尺', p: 'chǐ', w: ['尺子', '直尺'], emoji: '📏' },
      { c: '作', p: 'zuò', w: ['作业', '工作'], emoji: '✏️' },
      { c: '业', p: 'yè', w: ['作业', '事业'], emoji: '📝' },
      { c: '本', p: 'běn', w: ['本子', '书本'], emoji: '📒' },
      { c: '铅', p: 'qiān', w: ['铅笔', '铅字'], emoji: '✏️' },
      { c: '笔', p: 'bǐ', w: ['铅笔', '毛笔'], emoji: '🖌️' },
      { c: '刀', p: 'dāo', w: ['小刀', '刀子'], emoji: '🔪' },
      { c: '课', p: 'kè', w: ['上课', '课本'], emoji: '🏫' },
      { c: '早', p: 'zǎo', w: ['早上', '早安'], emoji: '🌅' },
      { c: '校', p: 'xiào', w: ['学校', '校门'], emoji: '🏫' }
    ]
  },
  {
    id: 9, title: '识字9 日月明', chars: [
      { c: '明', p: 'míng', w: ['明天', '明亮'], emoji: '☀️' },
      { c: '力', p: 'lì', w: ['力气', '用力'], emoji: '💪' },
      { c: '尘', p: 'chén', w: ['尘土', '灰尘'], emoji: '🧹' },
      { c: '从', p: 'cóng', w: ['从前', '跟从'], emoji: '👣' },
      { c: '众', p: 'zhòng', w: ['众人', '大众'], emoji: '👨‍👩‍👧‍👦' },
      { c: '双', p: 'shuāng', w: ['双手', '一双'], emoji: '🙌' },
      { c: '木', p: 'mù', w: ['木头', '树木'], emoji: '🌳' },
      { c: '林', p: 'lín', w: ['树林', '林子'], emoji: '🌲' },
      { c: '森', p: 'sēn', w: ['森林', '森森'], emoji: '🌲' },
      { c: '条', p: 'tiáo', w: ['一条', '面条'], emoji: '🧵' },
      { c: '心', p: 'xīn', w: ['开心', '小心'], emoji: '❤️' }
    ]
  },
  {
    id: 10, title: '识字10 升国旗', chars: [
      { c: '升', p: 'shēng', w: ['上升', '升旗'], emoji: '⬆️' },
      { c: '国', p: 'guó', w: ['中国', '国旗'], emoji: '🇨🇳' },
      { c: '旗', p: 'qí', w: ['国旗', '红旗'], emoji: '🚩' },
      { c: '中', p: 'zhōng', w: ['中国', '中间'], emoji: '🇨🇳' },
      { c: '红', p: 'hóng', w: ['红色', '红花'], emoji: '❤️' },
      { c: '歌', p: 'gē', w: ['唱歌', '国歌'], emoji: '🎵' },
      { c: '起', p: 'qǐ', w: ['起来', '起床'], emoji: '⏰' },
      { c: '么', p: 'me', w: ['什么', '怎么'], emoji: '❓' },
      { c: '美', p: 'měi', w: ['美丽', '美好'], emoji: '🌺' },
      { c: '丽', p: 'lì', w: ['美丽', '秀丽'], emoji: '🌸' },
      { c: '立', p: 'lì', w: ['立正', '站立'], emoji: '🧍' }
    ]
  },
  {
    id: 11, title: '课文1 秋天', chars: [
      { c: '秋', p: 'qiū', w: ['秋天', '秋风'], emoji: '🍂' },
      { c: '气', p: 'qì', w: ['天气', '空气'], emoji: '🌬️' },
      { c: '了', p: 'le', w: ['好了', '来了'], emoji: '✅' },
      { c: '树', p: 'shù', w: ['大树', '树叶'], emoji: '🌳' },
      { c: '叶', p: 'yè', w: ['树叶', '叶子'], emoji: '🍃' },
      { c: '片', p: 'piàn', w: ['一片', '照片'], emoji: '🍃' },
      { c: '大', p: 'dà', w: ['大人', '大小'], emoji: '🐘' },
      { c: '飞', p: 'fēi', w: ['飞机', '飞鸟'], emoji: '✈️' },
      { c: '会', p: 'huì', w: ['开会', '会说'], emoji: '🎤' },
      { c: '个', p: 'gè', w: ['一个', '个子'], emoji: '1️⃣' }
    ]
  },
  {
    id: 12, title: '课文2 小小的船', chars: [
      { c: '的', p: 'de', w: ['我的', '好的'], emoji: '🤝' },
      { c: '船', p: 'chuán', w: ['小船', '轮船'], emoji: '⛵' },
      { c: '两', p: 'liǎng', w: ['两个', '两天'], emoji: '2️⃣' },
      { c: '头', p: 'tóu', w: ['头发', '里头'], emoji: '👤' },
      { c: '里', p: 'lǐ', w: ['里面', '家里'], emoji: '🏠' },
      { c: '看', p: 'kàn', w: ['看见', '看书'], emoji: '👀' },
      { c: '见', p: 'jiàn', w: ['看见', '再见'], emoji: '👀' },
      { c: '闪', p: 'shǎn', w: ['闪亮', '闪电'], emoji: '⚡' },
      { c: '星', p: 'xīng', w: ['星星', '星光'], emoji: '⭐' }
    ]
  },
  {
    id: 13, title: '课文3 江南', chars: [
      { c: '江', p: 'jiāng', w: ['江河', '长江'], emoji: '🌊' },
      { c: '南', p: 'nán', w: ['南方', '江南'], emoji: '🧭' },
      { c: '可', p: 'kě', w: ['可以', '可爱'], emoji: '👍' },
      { c: '采', p: 'cǎi', w: ['采花', '采摘'], emoji: '🌼' },
      { c: '莲', p: 'lián', w: ['莲花', '莲叶'], emoji: '🪷' },
      { c: '鱼', p: 'yú', w: ['小鱼', '鱼儿'], emoji: '🐟' },
      { c: '东', p: 'dōng', w: ['东方', '东边'], emoji: '🧭' },
      { c: '西', p: 'xī', w: ['西边', '西瓜'], emoji: '🍉' },
      { c: '北', p: 'běi', w: ['北方', '北边'], emoji: '🧭' }
    ]
  },
  {
    id: 14, title: '课文4 四季', chars: [
      { c: '尖', p: 'jiān', w: ['尖尖', '笔尖'], emoji: '🔺' },
      { c: '说', p: 'shuō', w: ['说话', '说明'], emoji: '💬' },
      { c: '春', p: 'chūn', w: ['春天', '春风'], emoji: '🌸' },
      { c: '青', p: 'qīng', w: ['青草', '青蛙'], emoji: '💚' },
      { c: '蛙', p: 'wā', w: ['青蛙', '蛙声'], emoji: '🐸' },
      { c: '夏', p: 'xià', w: ['夏天', '夏日'], emoji: '☀️' },
      { c: '弯', p: 'wān', w: ['弯弯', '弯腰'], emoji: '🌙' },
      { c: '冬', p: 'dōng', w: ['冬天', '冬季'], emoji: '❄️' },
      { c: '雪', p: 'xuě', w: ['雪花', '下雪'], emoji: '❄️' },
      { c: '肚', p: 'dù', w: ['肚子', '肚皮'], emoji: '🐸' },
      { c: '就', p: 'jiù', w: ['就是', '成就'], emoji: '✅' },
      { c: '是', p: 'shì', w: ['是的', '不是'], emoji: '✔️' }
    ]
  }
];

const ALL = LESSONS.flatMap((lesson) =>
  lesson.chars.map((item) => ({ ...item, lessonId: lesson.id, lessonTitle: lesson.title }))
);

const STORAGE_KEY = 'xiaoxiao-shizi-v2';
const GOAL = 3;
const GAME_ROUNDS = 10;

const $ = (id) => document.getElementById(id);

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function freshState() {
  return {
    learned: [], traced: [], stars: 0, games: 0,
    day: todayKey(), todayLearned: 0, chestDay: ''
  };
}

function loadState() {
  const base = freshState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    const result = { ...base, ...saved };
    if (!Array.isArray(result.learned)) result.learned = [];
    if (!Array.isArray(result.traced)) result.traced = [];
    if (result.day !== base.day) {
      result.day = base.day;
      result.todayLearned = 0;
    }
    return result;
  } catch (error) {
    return base;
  }
}

let state = loadState();
let soundOn = true;
let currentLesson = 1;
let selectedGame = 'listen';
let mascotTimer = null;
let toastTimer = null;
let game = null;
let lastGameMode = 'listen';
let selectedVoiceURI = '';
try {
  selectedVoiceURI = localStorage.getItem('xiaoxiao-shizi-voice') || '';
} catch (error) {
  selectedVoiceURI = '';
}
let cantoneseWarningShown = false;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    /* 有些浏览器禁止本地存储，不影响本次使用 */
  }
}

function updateHeader() {
  $('starCount').textContent = state.stars;
}

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

function defaultMascotLine() {
  const left = Math.max(0, GOAL - state.todayLearned);
  return left > 0 ? `今天再认识 ${left} 个字，就能开宝箱啦！` : '今日目标完成啦，你真棒！';
}

function say(text, face = '🐼', happy = false) {
  const mascot = $('mascot');
  $('mascotBubble').textContent = text;
  $('mascotFace').textContent = face;
  mascot.classList.remove('happy');
  if (happy) {
    void mascot.offsetWidth;
    mascot.classList.add('happy');
  }
  clearTimeout(mascotTimer);
  mascotTimer = setTimeout(() => {
    $('mascotFace').textContent = '🐼';
    $('mascotBubble').textContent = defaultMascotLine();
  }, 3400);
}

function chineseVoices() {
  if (!('speechSynthesis' in window)) return [];
  return (window.speechSynthesis.getVoices() || []).filter((voice) => /^zh/i.test(voice.lang || ''));
}

function voiceScore(voice) {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  const name = (voice.name || '').toLowerCase();
  let score = 0;
  if (lang === 'zh-cn') score += 100;
  else if (lang.startsWith('zh-hans') || lang === 'zh') score += 70;
  else if (lang === 'zh-sg') score += 60;
  else if (lang.startsWith('zh-hk') || lang.startsWith('zh-mo')) score -= 80;
  else if (lang.startsWith('zh-tw')) score -= 40;

  if (/mandarin|putonghua|普通话|tingting|ting-ting|huihui|yaoyao|kangkang|meijia|xiaoxiao|yunxi|yunyang/i.test(name)) score += 25;
  if (/cantonese|粤语|广东|hong kong|hk/i.test(name)) score -= 90;
  if (/taiwan|tw/i.test(name)) score -= 30;
  return score;
}

function sortedChineseVoices() {
  return chineseVoices().sort((a, b) => voiceScore(b) - voiceScore(a));
}

function preferredVoice() {
  const voices = chineseVoices();
  if (selectedVoiceURI) {
    const saved = voices.find((voice) => voice.voiceURI === selectedVoiceURI);
    if (saved) return saved;
  }
  const best = sortedChineseVoices()[0];
  return best && voiceScore(best) > -100 ? best : null;
}

function shortVoiceName(voice) {
  return (voice.name || voice.lang || '中文声音')
    .replace(/^microsoft\s+/i, '')
    .replace(/\s*-\s*chinese.*$/i, '')
    .replace(/\s*\(.*?\)/g, '')
    .trim();
}

function renderVoiceOptions() {
  const select = $('voiceSelect');
  if (!select) return;
  const voices = sortedChineseVoices();
  select.innerHTML = '';
  if (!voices.length) {
    const option = document.createElement('option');
    option.textContent = '无中文语音';
    select.appendChild(option);
    select.disabled = true;
    return;
  }
  select.disabled = false;
  voices.forEach((voice) => {
    const option = document.createElement('option');
    option.value = voice.voiceURI;
    option.textContent = `${shortVoiceName(voice)}（${voice.lang}）`;
    select.appendChild(option);
  });
  const best = preferredVoice();
  if (best) select.value = best.voiceURI;

  if (!cantoneseWarningShown && voices.length && voiceScore(voices[0]) < 0) {
    cantoneseWarningShown = true;
    toast('手机里没有普通话语音，请在系统设置下载「中文（中国大陆）」语音');
  }
}

function speak(text, rate = 0.8) {
  if (!soundOn) return;
  if (!('speechSynthesis' in window)) {
    toast('这个浏览器不支持朗读，换 Chrome 或 Edge 试试');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = rate;
  utterance.pitch = 1.15;
  const voice = preferredVoice();
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

let audioCtx = null;
function beep(kind = 'ok') {
  if (!soundOn) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = audioCtx || new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const notes = kind === 'ok' ? [523, 659, 784] : kind === 'tap' ? [880] : [330, 260];
    const now = audioCtx.currentTime;
    notes.forEach((freq, index) => {
      const start = now + index * 0.09;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.05 : 0.13, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.2);
    });
  } catch (error) {
    /* 音效只是锦上添花 */
  }
}

function burstAt(x, y, count = 14) {
  const layer = $('burst');
  const icons = ['⭐', '✨', '🎉', '🌟', '💫'];
  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.textContent = icons[Math.floor(Math.random() * icons.length)];
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 130;
    spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    spark.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
    layer.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

function burstFrom(element, count = 14) {
  if (!element) return;
  const rect = element.getBoundingClientRect();
  burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
}

/* ---------- 字卡学习 ---------- */
function renderLessonTabs() {
  const box = $('lessonTabs');
  box.innerHTML = '';
  LESSONS.forEach((lesson) => {
    const done = lesson.chars.filter((item) => state.learned.includes(item.c)).length;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `lesson-tab${lesson.id === currentLesson ? ' active' : ''}`;
    const shortTitle = lesson.title.split(' ')[1] || lesson.title;
    button.innerHTML = `<span>第 ${lesson.id} 课${lesson.id <= 5 ? ' · 本周' : ''}</span><strong>${shortTitle}</strong><small>${done}/${lesson.chars.length} 已认识</small>`;
    button.addEventListener('click', () => {
      currentLesson = lesson.id;
      renderLessonTabs();
      renderCards();
      say(`我们来看「${shortTitle}」，点字卡翻一翻吧！`, '🐼');
    });
    box.appendChild(button);
  });
}

function renderCards() {
  const lesson = LESSONS.find((item) => item.id === currentLesson);
  const done = lesson.chars.filter((item) => state.learned.includes(item.c)).length;
  const percent = Math.round((done / lesson.chars.length) * 100);
  $('lessonSummary').innerHTML = `<span>「${lesson.title}」已认识 <b>${done}</b> / ${lesson.chars.length} 个字</span><div class="mini-bar"><i style="width:${percent}%"></i></div>`;

  const grid = $('cardGrid');
  grid.innerHTML = '';
  lesson.chars.forEach((item) => {
    const known = state.learned.includes(item.c);
    const card = document.createElement('div');
    card.className = `card${known ? ' known' : ''}`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `字卡 ${item.c}，${item.p}`);
    card.innerHTML = `
      <div class="card-inner">
        <div class="face front">
          <span class="emoji">${item.emoji}</span>
          <span class="big-char">${item.c}</span>
          <span class="pinyin">${item.p}</span>
          <span class="tap-tip">点一下，翻过来 →</span>
        </div>
        <div class="face back">
          <div class="back-head"><span class="small-char">${item.c}</span><span class="back-pinyin">${item.p}</span></div>
          <p class="words">${item.w.map((word) => `<span>${word}</span>`).join('')}</p>
          <div class="card-actions">
            <button class="listen-btn" type="button">🔊 听一听</button>
            <button class="know-btn${known ? ' done' : ''}" type="button">${known ? '✅ 已认识' : '＋ 我认识了'}</button>
          </div>
        </div>
      </div>`;

    const flip = () => {
      card.classList.toggle('flipped');
      if (card.classList.contains('flipped')) {
        say(`这是「${item.c}」，读 ${item.p}。听一听，再跟着读一读！`, '🐼');
        beep('tap');
      }
    };
    card.addEventListener('click', flip);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        flip();
      }
    });

    card.querySelector('.listen-btn').addEventListener('click', (event) => {
      event.stopPropagation();
      speak(`${item.c}。${item.w[0]}的${item.c}。`);
      card.classList.add('playing');
      setTimeout(() => card.classList.remove('playing'), 1100);
      say(`跟我读：${item.c}，${item.p}！`, '🦊');
    });

    card.querySelector('.know-btn').addEventListener('click', (event) => {
      event.stopPropagation();
      const index = state.learned.indexOf(item.c);
      if (index >= 0) {
        state.learned.splice(index, 1);
        say(`「${item.c}」先放回字卡盒，等会儿再认识它～`, '🤔');
      } else {
        state.learned.push(item.c);
        state.stars += 1;
        state.todayLearned += 1;
        say(`哇！你认识了「${item.c}」，得到一颗星星！`, '🎉', true);
        speak(`太棒了！`);
        beep('ok');
        burstFrom(card, 18);
      }
      saveState();
      refreshViews();
    });

    grid.appendChild(card);
  });
}

function renderDaily() {
  const done = Math.min(state.todayLearned, GOAL);
  $('dailyGoal').textContent = `🎯 今日目标：认识 ${GOAL} 个字（${done}/${GOAL}）`;
  const chest = $('chestBtn');
  const opened = state.chestDay === todayKey();
  const ready = state.todayLearned >= GOAL;
  chest.classList.toggle('ready', ready && !opened);
  chest.classList.toggle('locked', !ready || opened);
  if (opened) chest.textContent = '🎁 明日再来';
  else if (ready) chest.textContent = '🎁 打开宝箱！';
  else chest.textContent = '🎁 宝箱';
}

/* ---------- 游戏 ---------- */
function fillScope() {
  const select = $('gameScope');
  select.innerHTML = '';
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = `全部生字（${ALL.length} 个）`;
  select.appendChild(all);
  const learned = document.createElement('option');
  learned.value = 'learned';
  learned.textContent = '我认识的字（复习）';
  select.appendChild(learned);
  LESSONS.forEach((lesson) => {
    const option = document.createElement('option');
    option.value = String(lesson.id);
    option.textContent = `第 ${lesson.id} 课 · ${lesson.title.split(' ')[1]}`;
    select.appendChild(option);
  });
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function openTrace() {
  $('gameMenu').hidden = true;
  $('gameArea').hidden = true;
  $('gameResult').hidden = true;
  $('traceArea').hidden = false;
  populateTraceChars();
  setupCanvas();
  say('选一个字，用小画笔描一描吧！写完有星星哦～', '✏️');
}

function startGame(mode) {
  lastGameMode = mode;
  if (mode === 'trace') {
    openTrace();
    return;
  }

  const scope = $('gameScope').value;
  let pool = scope === 'all'
    ? ALL.slice()
    : scope === 'learned'
      ? ALL.filter((item) => state.learned.includes(item.c))
      : ALL.filter((item) => String(item.lessonId) === scope);

  if (pool.length < 4) {
    pool = ALL.slice();
    toast('认识的字还不够 4 个，先用全部生字来玩吧！');
  }

  game = {
    mode, pool, round: 0, score: 0, streak: 0, bestStreak: 0,
    correct: null, options: [], answered: false
  };

  $('gameMenu').hidden = true;
  $('traceArea').hidden = true;
  $('gameResult').hidden = true;
  $('gameArea').hidden = false;
  $('replayBtn').hidden = mode !== 'listen';
  $('comboInfo').textContent = '';
  $('comboInfo').classList.remove('hot');
  say(mode === 'listen' ? '竖起小耳朵，听一听是哪个字！' : mode === 'word' ? '字宝宝躲起来了，快把它找出来！' : '小侦探出动，看读音找字！', '🕵️');
  nextRound();
}

function nextRound() {
  if (!game) return;
  if (game.round >= GAME_ROUNDS) {
    finishGame();
    return;
  }

  game.round += 1;
  game.answered = false;
  const correct = game.pool[Math.floor(Math.random() * game.pool.length)];
  const avoidSameSound = game.mode === 'listen' || game.mode === 'pinyin';
  const candidates = ALL.filter((item) =>
    item.c !== correct.c && (!avoidSameSound || item.p !== correct.p)
  );
  const distractors = shuffle(candidates).slice(0, 3);
  game.correct = correct;
  game.options = shuffle([correct, ...distractors]);

  $('roundInfo').textContent = `第 ${game.round} / ${GAME_ROUNDS} 题`;
  $('gameStars').textContent = `⭐ ${game.score}`;
  $('gameProgress').style.width = `${((game.round - 1) / GAME_ROUNDS) * 100}%`;
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';

  const prompt = $('gamePrompt');
  if (game.mode === 'listen') {
    prompt.innerHTML = '<span class="prompt-icon">👂</span><h3>听一听，是哪个字？</h3><p>没听清可以点「再听一次」</p>';
    speak(`${correct.c}，${correct.c}。`);
  } else if (game.mode === 'word') {
    const word = correct.w[0];
    prompt.innerHTML = `<span class="prompt-icon">🔍</span><h3>哪个字宝宝躲起来了？</h3><p class="word-blank">${word.replace(correct.c, '？')}</p>`;
  } else {
    prompt.innerHTML = `<span class="prompt-icon">🔤</span><h3>这个读音，是哪个字？</h3><p class="pinyin-big">${correct.p}</p>`;
  }

  const box = $('options');
  box.innerHTML = '';
  game.options.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option';
    button.innerHTML = `<span>${item.c}</span><small>${item.p}</small>`;
    button.addEventListener('click', () => chooseAnswer(item, button));
    box.appendChild(button);
  });
}

function chooseAnswer(item, button) {
  if (!game || game.answered) return;

  if (item.c === game.correct.c) {
    game.answered = true;
    game.score += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    button.classList.add('correct');
    $('options').querySelectorAll('button').forEach((option) => { option.disabled = true; });
    $('gameStars').textContent = `⭐ ${game.score}`;
    $('feedback').className = 'feedback ok';
    $('feedback').textContent = `答对啦！是「${item.c}」🎉`;
    if (game.streak >= 2) {
      $('comboInfo').textContent = `🔥 连对 x${game.streak}`;
      $('comboInfo').classList.remove('hot');
      void $('comboInfo').offsetWidth;
      $('comboInfo').classList.add('hot');
    }
    if (game.streak > 0 && game.streak % 3 === 0) {
      say(`连对 ${game.streak} 题！你是识字小高手！`, '🏆', true);
      burstFrom($('gamePrompt'), 24);
    } else {
      say(`答对了！「${item.c}」真棒～`, '🐼', true);
    }
    beep('ok');
    burstFrom(button, 12);
    setTimeout(nextRound, 1050);
  } else {
    game.streak = 0;
    $('comboInfo').textContent = '';
    button.classList.add('wrong');
    $('feedback').className = 'feedback hint';
    $('feedback').textContent = `再想想看～它的读音是 ${game.correct.p}`;
    say(`别着急，再听一听 ${game.correct.p}`, '🤔');
    beep('wrong');
    setTimeout(() => button.classList.remove('wrong'), 420);
  }
}

function finishGame() {
  $('gameArea').hidden = true;
  $('gameMenu').hidden = false;
  $('gameResult').hidden = false;
  const ratio = game.score / GAME_ROUNDS;
  let icon;
  let message;
  if (ratio >= 0.9) {
    icon = '🏆';
    message = '太厉害啦，你是识字小达人！';
  } else if (ratio >= 0.6) {
    icon = '🌟';
    message = '做得很好，继续加油！';
  } else {
    icon = '💪';
    message = '多练几次，就会越来越棒！';
  }
  const base = game.score >= 6 ? 5 : game.score >= 3 ? 3 : 1;
  const bonus = Math.floor(game.bestStreak / 3);
  const earned = base + bonus;
  state.stars += earned;
  state.games += 1;
  saveState();
  updateHeader();
  renderReward();
  renderDaily();
  $('resultContent').innerHTML = `<div class="result-emoji">${icon}</div><h3>答对 ${game.score} / ${GAME_ROUNDS} 题</h3><p>${message}</p><p class="result-star">奖励 ⭐ +${earned}${bonus ? `（连对奖励 +${bonus}）` : ''}</p>`;
  say(`游戏结束！你答对了 ${game.score} 题，得到 ${earned} 颗星星！`, icon, true);
  burstFrom($('gameResult'), 30);
  beep('ok');
}

function backToMenu() {
  if (game) game = null;
  $('gameArea').hidden = true;
  $('traceArea').hidden = true;
  $('gameResult').hidden = true;
  $('gameMenu').hidden = false;
}

/* ---------- 描红 ---------- */
const TRACE_SIZE = 420;
let traceColor = '#ff7f50';
let tracing = false;
let traceItem = ALL[0];
const canvas = $('traceCanvas');
const ctx = canvas.getContext('2d');

function populateTraceChars() {
  const select = $('traceChar');
  select.innerHTML = '';
  LESSONS.forEach((lesson) => {
    const group = document.createElement('optgroup');
    group.label = lesson.title;
    lesson.chars.forEach((item) => {
      const option = document.createElement('option');
      option.value = item.c;
      option.textContent = `${item.c}  ${item.p}`;
      group.appendChild(option);
    });
    select.appendChild(group);
  });
  const first = LESSONS.find((lesson) => lesson.id === currentLesson).chars[0];
  traceItem = first;
  select.value = first.c;
}

function nextUntracedItem() {
  const index = ALL.findIndex((item) => item.c === traceItem.c);
  if (index < 0) return ALL[0] || null;
  for (let step = 1; step <= ALL.length; step += 1) {
    const candidate = ALL[(index + step) % ALL.length];
    if (!state.traced.includes(candidate.c)) return candidate;
  }
  return null;
}

function setupCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = TRACE_SIZE * ratio;
  canvas.height = TRACE_SIZE * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  drawTraceBase();
}

function drawTraceBase() {
  ctx.clearRect(0, 0, TRACE_SIZE, TRACE_SIZE);
  ctx.fillStyle = '#fffdf7';
  ctx.fillRect(0, 0, TRACE_SIZE, TRACE_SIZE);

  ctx.lineWidth = 1;
  ctx.strokeStyle = '#f1d9c7';
  for (let i = 1; i < 4; i += 1) {
    const position = i * (TRACE_SIZE / 4);
    ctx.beginPath();
    ctx.moveTo(position, 0);
    ctx.lineTo(position, TRACE_SIZE);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, position);
    ctx.lineTo(TRACE_SIZE, position);
    ctx.stroke();
  }
  ctx.strokeStyle = '#f7e8dc';
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(TRACE_SIZE, TRACE_SIZE);
  ctx.moveTo(TRACE_SIZE, 0);
  ctx.lineTo(0, TRACE_SIZE);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#e4def3';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `300px "KaiTi", "STKaiti", "Microsoft YaHei", serif`;
  ctx.fillText(traceItem.c, TRACE_SIZE / 2, TRACE_SIZE / 2 + 12);
  ctx.fillStyle = '#cfc6ea';
  ctx.font = `24px "Microsoft YaHei", sans-serif`;
  ctx.fillText(traceItem.p, TRACE_SIZE - 62, TRACE_SIZE - 26);
}

function pointerPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * TRACE_SIZE / rect.width,
    y: (event.clientY - rect.top) * TRACE_SIZE / rect.height
  };
}

canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  tracing = true;
  const point = pointerPosition(event);
  ctx.beginPath();
  ctx.moveTo(point.x, point.y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 14;
  ctx.strokeStyle = traceColor;
});

canvas.addEventListener('pointermove', (event) => {
  if (!tracing) return;
  event.preventDefault();
  const point = pointerPosition(event);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
});

['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => {
  canvas.addEventListener(type, () => { tracing = false; });
});

/* ---------- 奖励页 ---------- */
function renderReward() {
  $('rewardStats').innerHTML = `
    <div class="stat"><b>${state.learned.length}</b><span>认识的字</span></div>
    <div class="stat"><b>${state.stars}</b><span>得到的星星</span></div>
    <div class="stat"><b>${state.games}</b><span>玩过的游戏</span></div>
    <div class="stat"><b>${state.traced.length}</b><span>描过的字</span></div>`;

  $('lessonProgress').innerHTML = LESSONS.map((lesson) => {
    const done = lesson.chars.filter((item) => state.learned.includes(item.c)).length;
    const percent = Math.round((done / lesson.chars.length) * 100);
    return `<div class="lp-row"><span>${lesson.title}</span><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><small>${done}/${lesson.chars.length}</small></div>`;
  }).join('');

  const badges = [
    { icon: '🌱', name: '第一步', desc: '认识 1 个字', got: state.learned.length >= 1 },
    { icon: '🌟', name: '识字新星', desc: '认识 10 个字', got: state.learned.length >= 10 },
    { icon: '📚', name: '识字高手', desc: '认识 30 个字', got: state.learned.length >= 30 },
    { icon: '👑', name: '识字大王', desc: `认识全部 ${ALL.length} 个字`, got: state.learned.length >= ALL.length },
    { icon: '🎮', name: '游戏达人', desc: '玩 3 局游戏', got: state.games >= 3 },
    { icon: '✏️', name: '描红小能手', desc: '描过 5 个字', got: state.traced.length >= 5 },
    { icon: '💯', name: '集星达人', desc: '得到 100 颗星', got: state.stars >= 100 }
  ];
  $('badgeList').innerHTML = badges.map((badge) => `
    <div class="badge${badge.got ? ' earned' : ''}">
      <i>${badge.icon}</i><strong>${badge.name}</strong><small>${badge.got ? '已获得！' : badge.desc}</small>
    </div>`).join('');
}

function refreshViews() {
  updateHeader();
  renderLessonTabs();
  renderCards();
  renderDaily();
  renderReward();
}

/* ---------- 事件绑定 ---------- */
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => item.classList.toggle('active', item === tab));
    document.querySelectorAll('.view').forEach((view) => {
      view.classList.toggle('active', view.id === `view-${tab.dataset.view}`);
    });
  });
});

document.querySelectorAll('.game-btn').forEach((button) => {
  button.classList.toggle('selected', button.dataset.game === selectedGame);
  button.addEventListener('click', () => {
    selectedGame = button.dataset.game;
    document.querySelectorAll('.game-btn').forEach((item) => item.classList.toggle('selected', item === button));
  });
});

$('startGame').addEventListener('click', () => startGame(selectedGame));
$('quitGame').addEventListener('click', () => {
  backToMenu();
  say('游戏结束啦，下次再来玩！', '🐼');
});
$('playAgain').addEventListener('click', () => startGame(lastGameMode));

$('replayBtn').addEventListener('click', () => {
  if (game && game.correct) speak(`${game.correct.c}，${game.correct.c}。`, 0.7);
});

$('soundToggle').addEventListener('click', () => {
  soundOn = !soundOn;
  $('soundToggle').textContent = soundOn ? '🔊' : '🔇';
  if (!soundOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  toast(soundOn ? '声音打开了 🔊' : '声音关掉了 🔇');
});

$('voiceSelect').addEventListener('change', (event) => {
  selectedVoiceURI = event.target.value;
  try {
    localStorage.setItem('xiaoxiao-shizi-voice', selectedVoiceURI);
  } catch (error) {
    /* 忽略存储失败 */
  }
  speak('你好，我是熊猫老师。', 0.85);
  toast('朗读声音已切换');
});

if ('speechSynthesis' in window) {
  window.speechSynthesis.addEventListener('voiceschanged', renderVoiceOptions);
}

$('chestBtn').addEventListener('click', () => {
  if (state.chestDay === todayKey()) {
    say('宝箱明天才会回来哦～', '🔒');
    return;
  }
  if (state.todayLearned < GOAL) {
    say(`还差 ${GOAL - state.todayLearned} 个字才能开宝箱哦！`, '🔒');
    return;
  }
  state.chestDay = todayKey();
  state.stars += 5;
  saveState();
  refreshViews();
  say('宝箱打开啦！⭐ +5，你今天真了不起！', '🎁', true);
  burstFrom($('chestBtn'), 30);
  beep('ok');
});

$('traceChar').addEventListener('change', (event) => {
  traceItem = ALL.find((item) => item.c === event.target.value) || ALL[0];
  drawTraceBase();
  speak(`${traceItem.c}，${traceItem.p}。`, 0.7);
});

document.querySelectorAll('.color-dot').forEach((button) => {
  button.addEventListener('click', () => {
    traceColor = button.dataset.color;
    document.querySelectorAll('.color-dot').forEach((item) => item.classList.toggle('active', item === button));
    beep('tap');
  });
});

$('traceClear').addEventListener('click', () => {
  drawTraceBase();
  say('擦干净啦，再写一遍会更棒！', '🧽');
});

$('traceDone').addEventListener('click', () => {
  let message;
  if (state.traced.includes(traceItem.c)) {
    message = `「${traceItem.c}」已经得过星星啦，我们继续往下写！`;
  } else {
    state.traced.push(traceItem.c);
    state.stars += 3;
    saveState();
    refreshViews();
    message = `写得真漂亮！「${traceItem.c}」奖励 3 颗星星！`;
    burstFrom(canvas, 26);
    beep('ok');
  }

  const next = nextUntracedItem();
  if (next) {
    traceItem = next;
    $('traceChar').value = next.c;
    drawTraceBase();
    speak(`${next.c}，${next.p}。`, 0.7);
    say(`${message} 下一个字：「${next.c}」，加油！`, '🎨', true);
  } else {
    say(`${message} 哇，所有字都描完啦！你是描红小能手！`, '🏆', true);
  }
});

$('traceBack').addEventListener('click', () => {
  backToMenu();
  say('写字板收起来啦，去玩别的游戏吧！', '📚');
});

$('resetBtn').addEventListener('click', () => {
  if (!window.confirm('要清空所有学习记录吗？星星和徽章都会没有哦。')) return;
  state = freshState();
  saveState();
  currentLesson = 1;
  selectedGame = 'listen';
  document.querySelectorAll('.game-btn').forEach((item) => item.classList.toggle('selected', item.dataset.game === selectedGame));
  refreshViews();
  say('记录清空啦，我们重新开始吧！', '🐼');
  toast('学习记录已清空');
});

/* ---------- 初始化 ---------- */
fillScope();
renderVoiceOptions();
saveState();
updateHeader();
renderLessonTabs();
renderCards();
renderDaily();
renderReward();
$('mascotBubble').textContent = defaultMascotLine();
