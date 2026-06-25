const categories = {
  mood: [
    "幻想的", "温かい", "静寂", "不穏", "祝祭", "さみしさ",
    "懐かしい", "爽快", "かわいい", "神秘的", "荘厳", "コミカル"
  ],

  season: [
    "春", "初夏", "真夏", "初秋", "晩秋", "冬", "雪解け", "乾季", "雨季"
  ],

  time: [
    "早朝", "朝", "昼", "午後", "夕暮れ", "夜", "深夜", "明け方"
  ],

  place: [
    // 自然エリア
    "針葉樹の森", "熱帯雨林", "霧の森", "苔むした森", "竹林", "白樺林",
    "湖畔の森", "崖沿いの森", "廃墟に飲み込まれた森", "雪の森",
    "赤い森（紅葉）", "月光の森", "湖畔", "雪原", "花畑",
    "断崖絶壁", "火山地帯",

    // 都市エリア
    "ネオン街", "夕暮れの住宅街", "廃ビル内部", "屋上", "地下鉄ホーム",
    "商店街", "路地裏", "図書館", "ガラス張りの高層ビル", "無人の遊園地",

    // 海・水辺エリア
    "静かな浜辺", "荒れる海", "海中", "灯台のある岬", "桟橋",
    "サンゴ礁", "凍った湖", "雨の港町",

    // 室内エリア
    "木漏れ日が差す部屋", "暗い屋根裏", "放課後の教室", "アトリエ",
    "カフェ店内", "温室", "研究室", "廃屋",

    // 宇宙・幻想エリア
    "浮遊島", "星雲の中", "月面", "クリスタル洞窟",
    "夢の中の街", "空中庭園", "異世界の森", "重力が歪んだ空間"
  ],

  viewpoint: [
    "俯瞰", "鳥瞰", "人間アイレベル", "ローアングル", "真上から",
    "覗き見", "被写体の背後", "近接マクロ"
  ],

  framing: [
    "超広角", "広角", "標準", "寄り", "超寄り", "パノラマ",
    "奥行き強調", "平面的"
  ],

  animal: [
    "犬", "猫", "鹿", "リス", "うさぎ", "フクロウ", "カラス",
    "キツネ", "クマ", "カワウソ", "蛙", "蝶"
  ],

  sound: [
    "鳥の声", "風で葉が揺れる音", "小川", "滝", "雨音", "雪を踏む音",
    "虫の羽音", "遠雷", "木がきしむ音", "焚き火", "足音", "何かのささやき"
  ],

  light: [
    "木漏れ日", "逆光", "ブルーアワー", "月明かり", "星明かり",
    "霧に拡散した光", "ランプの光", "ネオン", "スポットライト", "炎の揺らぎ"
  ],

  weather: [
    "快晴", "うす曇り", "雨", "土砂降り", "雪", "吹雪", "霧", "雷雨"
  ]
};

function generateTheme() {
  const mood = categories.mood[Math.floor(Math.random() * categories.mood.length)];
  const season = categories.season[Math.floor(Math.random() * categories.season.length)];
  const time = categories.time[Math.floor(Math.random() * categories.time.length)];
  const place = categories.place[Math.floor(Math.random() * categories.place.length)];
  const viewpoint = categories.viewpoint[Math.floor(Math.random() * categories.viewpoint.length)];
  const framing = categories.framing[Math.floor(Math.random() * categories.framing.length)];
  const animal = categories.animal[Math.floor(Math.random() * categories.animal.length)];
  const sound = categories.sound[Math.floor(Math.random() * categories.sound.length)];
  const light = categories.light[Math.floor(Math.random() * categories.light.length)];
  const weather = categories.weather[Math.floor(Math.random() * categories.weather.length)];

  const themeResult = `
    季節：${season}<br>
    時間帯：${time}<br>
    場所：${place}<br>
    雰囲気：${mood}<br>
    視点：${viewpoint}<br>
    画角：${framing}<br>
    動物：${animal}<br>
    音：${sound}<br>
    光：${light}<br>
    天候：${weather}
  `;
  document.getElementById('result').innerHTML = themeResult;
}

document.getElementById('generate-theme').addEventListener('click', generateTheme);

document.getElementById('copy-btn').addEventListener('click', (event) => {
  const textToCopy = document.getElementById('result').innerText;
  const copyBtn = event.target;

  if (textToCopy) {
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = copyBtn.innerText;
      copyBtn.innerText = "コピーしました！";
      copyBtn.style.backgroundColor = "#e9e2dc";

      setTimeout(() => {
        copyBtn.innerText = originalText;
        copyBtn.style.backgroundColor = "transparent";
      }, 2000);

    }).catch(err => {
      console.error('コピーに失敗しました', err);
    });
  } else {
    alert("まずは「まわす」ボタンを押してテーマを生成してください。");
  }
});