const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "天地玄黄宇宙洪荒風雲雷電山川湖海龍虎龜鶴青龍白虎朱雀玄武日月星辰春夏秋冬東西南北金木水火土人物天地國度皇帝將軍武士行者書生商賈劍氣刀光龍吟虎嘯蒼穹萬象神魔妖靈鬼魂陰陽太極無極乾坤氣脈經絡神識靈根丹田仙門天道修羅秘術禁咒古籍寶器神器聖獸靈丹玉符符文陣法魂火冥河青冥赤炎玄冰黑霧白光烈風雷霆洪荒蒼龍血脈紫電金剛劫炎破空裂地穿雲踏雪凌霄碎星滅天破界踏天鎮魂封印萬古長夜浮生如夢歲月無聲";
const matrix = letters.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;

let drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#0aff0a";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(draw, 40);

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});