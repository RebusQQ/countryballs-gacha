const BALLS = [
    { id: 'pl', era: 'modern', name: 'Польша', rarity: 'Common', flag: { type: 'h', colors: ['#ffffff', '#dc143c'] }, eyes: 'normal' },
    { id: 'tr', era: 'modern', name: 'Турция', rarity: 'Common', flag: { type: 'tr' }, eyes: 'serious' },
    { id: 'de', era: 'modern', name: 'Германия', rarity: 'Common', flag: { type: 'h', colors: ['#000000', '#dd0000', '#ffce00'] }, eyes: 'serious' },
    { id: 'ua', era: 'modern', name: 'Украина', rarity: 'Common', flag: { type: 'h', colors: ['#0057b7', '#ffd700'] }, eyes: 'normal' },
    { id: 'it', era: 'modern', name: 'Италия', rarity: 'Common', flag: { type: 'v', colors: ['#009246', '#ffffff', '#ce2b37'] }, eyes: 'happy' },
    { id: 'be', era: 'modern', name: 'Бельгия', rarity: 'Common', flag: { type: 'v', colors: ['#000000', '#fdda24', '#ef3340'] }, eyes: 'happy' },
    { id: 'ee', era: 'modern', name: 'Эстония', rarity: 'Common', flag: { type: 'h', colors: ['#0072ce', '#000000', '#ffffff'] }, eyes: 'normal' },
    { id: 'lv', era: 'modern', name: 'Латвия', rarity: 'Common', flag: { type: 'lv' }, eyes: 'normal' },
    { id: 'lt', era: 'modern', name: 'Литва', rarity: 'Common', flag: { type: 'h', colors: ['#fdb913', '#006a44', '#c1272d'] }, eyes: 'happy' },
    { id: 'ro', era: 'modern', name: 'Румыния', rarity: 'Common', flag: { type: 'v', colors: ['#002b7f', '#fcd116', '#ce1126'] }, eyes: 'happy' },
    { id: 'ie', era: 'modern', name: 'Ирландия', rarity: 'Common', flag: { type: 'v', colors: ['#169b62', '#ffffff', '#ff883e'] }, eyes: 'happy' },
    { id: 'nl', era: 'modern', name: 'Нидерланды', rarity: 'Common', flag: { type: 'h', colors: ['#ae1c28', '#ffffff', '#21468b'] }, eyes: 'happy' },
    { id: 'bg', era: 'modern', name: 'Болгария', rarity: 'Common', flag: { type: 'h', colors: ['#ffffff', '#00966e', '#d62612'] }, eyes: 'normal' },
    { id: 'hu', era: 'modern', name: 'Венгрия', rarity: 'Common', flag: { type: 'h', colors: ['#ce2939', '#ffffff', '#477050'] }, eyes: 'normal' },
    { id: 'cz', era: 'modern', name: 'Чехия', rarity: 'Common', flag: { type: 'cz' }, eyes: 'happy' },
    { id: 'rs', era: 'modern', name: 'Сербия', rarity: 'Common', flag: { type: 'rs' }, eyes: 'normal' },
    { id: 'si', era: 'modern', name: 'Словения', rarity: 'Common', flag: { type: 'si' }, eyes: 'happy' },
    { id: 'me', era: 'modern', name: 'Черногория', rarity: 'Common', flag: { type: 'me' }, eyes: 'serious' },
    { id: 'fi', era: 'modern', name: 'Финляндия', rarity: 'Common', flag: { type: 'cross', bg: '#ffffff', fg: '#003580' }, eyes: 'normal' },
    { id: 'is', era: 'modern', name: 'Исландия', rarity: 'Common', flag: { type: 'dcross', bg: '#02529c', out: '#ffffff', fg: '#dc1e35' }, eyes: 'happy' },
    { id: 'dk', era: 'modern', name: 'Дания', rarity: 'Common', flag: { type: 'cross', bg: '#c8102e', fg: '#ffffff' }, eyes: 'happy' },
    { id: 'kr', era: 'modern', name: 'Южная Корея', rarity: 'Common', flag: { type: 'kr' }, eyes: 'happy' },
    { id: 'dz', era: 'modern', name: 'Алжир', rarity: 'Common', flag: { type: 'dz' }, eyes: 'normal' },
    { id: 'tn', era: 'modern', name: 'Тунис', rarity: 'Common', flag: { type: 'tn' }, eyes: 'happy' },
    { id: 'fr', era: 'modern', name: 'Франция', rarity: 'Rare', flag: { type: 'v', colors: ['#002395', '#ffffff', '#ed2939'] }, eyes: 'normal', hat: 'beret' },
    { id: 'jp', era: 'modern', name: 'Япония', rarity: 'Rare', flag: { type: 'jp' }, eyes: 'happy', hat: 'straw' },
    { id: 'br', era: 'modern', name: 'Бразилия', rarity: 'Rare', flag: { type: 'br' }, eyes: 'happy' },
    { id: 'se', era: 'modern', name: 'Швеция', rarity: 'Rare', flag: { type: 'cross', bg: '#006aa7', fg: '#fecc02' }, eyes: 'normal' },
    { id: 'kz', era: 'modern', name: 'Казахстан', rarity: 'Rare', flag: { type: 'kz' }, eyes: 'serious' },
    { id: 'at', era: 'modern', name: 'Австрия', rarity: 'Rare', flag: { type: 'h', colors: ['#ed2939', '#ffffff', '#ed2939'] }, eyes: 'normal' },
    { id: 'in', era: 'modern', name: 'Индия', rarity: 'Rare', flag: { type: 'in' }, eyes: 'happy' },
    { id: 'gr', era: 'modern', name: 'Греция', rarity: 'Rare', flag: { type: 'gr' }, eyes: 'happy' },
    { id: 'hr', era: 'modern', name: 'Хорватия', rarity: 'Rare', flag: { type: 'hr' }, eyes: 'happy' },
    { id: 'pt', era: 'modern', name: 'Португалия', rarity: 'Rare', flag: { type: 'pt' }, eyes: 'happy' },
    { id: 'ar', era: 'modern', name: 'Аргентина', rarity: 'Rare', flag: { type: 'ar' }, eyes: 'happy' },
    { id: 'cl', era: 'modern', name: 'Чили', rarity: 'Rare', flag: { type: 'cl' }, eyes: 'happy' },
    { id: 'no', era: 'modern', name: 'Норвегия', rarity: 'Epic', flag: { type: 'dcross', bg: '#ba0c2f', out: '#ffffff', fg: '#00205b' }, eyes: 'serious', hat: 'viking' },
    { id: 'gb', era: 'modern', name: 'Британия', rarity: 'Epic', flag: { type: 'uk' }, eyes: 'monocle' },
    { id: 'cn', era: 'modern', name: 'Китай', rarity: 'Epic', flag: { type: 'cn' }, eyes: 'serious' },
    { id: 'ca', era: 'modern', name: 'Канада', rarity: 'Epic', flag: { type: 'ca' }, eyes: 'happy' },
    { id: 'es', era: 'modern', name: 'Испания', rarity: 'Epic', flag: { type: 'es' }, eyes: 'happy' },
    { id: 'lu', era: 'modern', name: 'Люксембург', rarity: 'Epic', flag: { type: 'h', colors: ['#ef3340', '#ffffff', '#00a3e0'] }, eyes: 'happy' },
    { id: 'kp', era: 'modern', name: 'Северная Корея', rarity: 'Epic', flag: { type: 'kp' }, eyes: 'serious' },
    { id: 'plc', era: 'history', name: 'Речь Посполитая', rarity: 'Epic', flag: { type: 'plc' }, eyes: 'serious', hat: 'hussar' },
    { id: 'ch', era: 'modern', name: 'Швейцария', rarity: 'Legendary', flag: { type: 'ch' }, eyes: 'happy' },
    { id: 'va', era: 'modern', name: 'Ватикан', rarity: 'Legendary', flag: { type: 'va' }, eyes: 'happy' },
    { id: 'sm', era: 'modern', name: 'Сан-Марино', rarity: 'Legendary', flag: { type: 'sm' }, eyes: 'happy' },
    { id: 'ru', era: 'modern', name: 'Россия', rarity: 'Mythic', flag: { type: 'h', colors: ['#ffffff', '#0039a6', '#d52b1e'] }, eyes: 'serious', hat: 'ushanka' },
    { id: 'us', era: 'modern', name: 'США', rarity: 'Mythic', flag: { type: 'us' }, eyes: 'sunglasses' },
    { id: 'aq', era: 'modern', name: 'Антарктида', rarity: 'Divine', flag: { type: 'aq' }, eyes: 'happy', hat: 'earmuffs' }
];
const DEFAULT_BALL = { id: 'none', name: 'Нет шара', flag: { type: 'solid', color: '#6b7280' }, eyes: 'normal' };

function drawStar(ctx, cx, cy, r, color = '#ffde00') {
    ctx.fillStyle = color; ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        ctx.lineTo(cx + r * Math.cos((18 + i * 72) * Math.PI / 180), cy - r * Math.sin((18 + i * 72) * Math.PI / 180));
        ctx.lineTo(cx + (r * 0.4) * Math.cos((54 + i * 72) * Math.PI / 180), cy - (r * 0.4) * Math.sin((54 + i * 72) * Math.PI / 180));
    }
    ctx.closePath(); ctx.fill();
}
function drawWings(ctx) {
    ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
    [-1, 1].forEach(dir => {
        ctx.save(); ctx.translate(47, 52); ctx.scale(dir, 1);
        ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(22, 16); ctx.quadraticCurveTo(36, -6, 33, -44); ctx.stroke();
        ctx.strokeStyle = '#111'; ctx.lineWidth = 1.6;
        for (let i = 0; i < 6; i++) {
            const fy = -38 + i * 8, fx = 33 - i * 0.8;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.ellipse(fx + 6, fy, 8, 2.6, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
    });
}
function drawHat(ctx, hat) {
    ctx.strokeStyle = '#111'; ctx.lineWidth = 2.5;
    if (hat === 'ushanka') {
        ctx.fillStyle = '#5c4033';
        ctx.beginPath(); ctx.roundRect(10, 26, 13, 30, 5); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(71, 26, 13, 30, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#6e4e3e'; ctx.beginPath(); ctx.roundRect(14, 6, 66, 22, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#8b634e'; ctx.beginPath(); ctx.roundRect(18, 12, 58, 16, 6); ctx.fill(); ctx.stroke();
        drawStar(ctx, 47, 20, 5.5, '#d52b1e');
    } else if (hat === 'beret') {
        ctx.save(); ctx.translate(45, 16); ctx.rotate(-0.22);
        ctx.fillStyle = '#1b1d26';
        ctx.beginPath(); ctx.ellipse(0, 0, 25, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(2, -13); ctx.stroke();
        ctx.restore();
    } else if (hat === 'straw') {
        ctx.fillStyle = '#e5c158';
        ctx.beginPath(); ctx.moveTo(8, 24); ctx.lineTo(47, 4); ctx.lineTo(86, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#c83e37'; ctx.fillRect(28, 17, 38, 4);
    } else if (hat === 'viking') {
        ctx.fillStyle = '#f5f0e1';
        ctx.beginPath(); ctx.moveTo(21, 18); ctx.quadraticCurveTo(6, 12, 11, 2); ctx.quadraticCurveTo(16, 10, 25, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(73, 18); ctx.quadraticCurveTo(88, 12, 83, 2); ctx.quadraticCurveTo(78, 10, 69, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7f8c8d';
        ctx.beginPath(); ctx.arc(47, 24, 28, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#bdc3c7'; ctx.fillRect(19, 20, 56, 5); ctx.strokeRect(19, 20, 56, 5);
    } else if (hat === 'hussar') {
        ctx.fillStyle = '#95a5a6';
        ctx.beginPath(); ctx.arc(47, 25, 29, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#bdc3c7'; ctx.fillRect(45, 3, 4, 15); ctx.strokeRect(45, 3, 4, 15);
        ctx.beginPath(); ctx.ellipse(47, 25, 31, 5, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#7f8c8d';
        ctx.beginPath(); ctx.roundRect(14, 24, 8, 18, 3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(72, 24, 8, 18, 3); ctx.fill(); ctx.stroke();
    } else if (hat === 'earmuffs') {
        ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(47, 48, 37, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(11, 48, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(83, 48, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    }
    function drawEye(ctx, x, y, r, mood) {
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 2; ctx.beginPath();
    if (mood === 'happy') ctx.arc(x, y + 2, r, Math.PI, 0);
    else ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    if (mood === 'serious') { ctx.beginPath(); ctx.moveTo(x - r, y - 3); ctx.lineTo(x + r, y - 3); ctx.stroke(); }
    }
function drawCountryball(canvas, ball) {
    const ctx = canvas.getContext('2d');
    const w = 94, h = 94;
    ctx.save();
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (ball.hat === 'hussar') drawWings(ctx);
    ctx.save();
    ctx.beginPath(); ctx.arc(w / 2, h / 2 + 4, 35, 0, Math.PI * 2); ctx.clip();
    const f = ball.flag;
    if (f.type === 'h') {
        const step = 70 / f.colors.length;
        f.colors.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, 16 + i * step, w, step + 1); });
    } else if (f.type === 'v') {
        const step = w / f.colors.length;
        f.colors.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(i * step, 0, step + 1, h); });
    } else if (f.type === 'solid') {
        ctx.fillStyle = f.color; ctx.fillRect(0, 0, w, h);
    } else if (f.type === 'plc') {
        ctx.fillStyle = '#d21034'; ctx.fillRect(0, 16, w, 23.3); ctx.fillRect(0, 62.6, w, 23.4);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 39.3, w, 23.3);
        ctx.fillStyle = '#d21034'; ctx.beginPath(); ctx.roundRect(40, 42, 14, 17, [0, 0, 6, 6]); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(43, 45, 3, 5); ctx.fillRect(48, 51, 3, 5);
        ctx.fillStyle = '#ffd700'; ctx.fillRect(42, 39, 10, 3);
    } else if (f.type === 'kr') {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#cd2e3a'; ctx.beginPath(); ctx.arc(47, 51, 13, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#0047a0'; ctx.beginPath(); ctx.arc(47, 51, 13, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#cd2e3a'; ctx.beginPath(); ctx.arc(40.5, 51, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0047a0'; ctx.beginPath(); ctx.arc(53.5, 51, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#111'; ctx.fillRect(23, 29, 7, 3); ctx.fillRect(64, 29, 7, 3); ctx.fillRect(23, 70, 7, 3); ctx.fillRect(64, 70, 7, 3);
    } else if (f.type === 'dz') {
        ctx.fillStyle = '#006233'; ctx.fillRect(0, 0, w / 2, h);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(w / 2, 0, w / 2, h);
        ctx.fillStyle = '#d21034'; ctx.beginPath(); ctx.arc(47, 51, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(51, 51, 11.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#006233'; ctx.beginPath(); ctx.arc(47, 51, 14, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
        ctx.fillStyle = '#d21034'; ctx.beginPath(); ctx.arc(47, 51, 14, Math.PI * 0.65, Math.PI * 1.35); ctx.fill();
        drawStar(ctx, 54, 51, 5.5, '#d21034');
    } else if (f.type === 'tn') {
        ctx.fillStyle = '#e70013'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(47, 51, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e70013'; ctx.beginPath(); ctx.arc(47, 51, 11.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(49.5, 51, 9.2, 0, Math.PI * 2); ctx.fill();
        drawStar(ctx, 51, 51, 5, '#e70013');
    } else if (f.type === 'pt') {
        ctx.fillStyle = '#006600'; ctx.fillRect(0, 0, 38, h);
        ctx.fillStyle = '#ff0000'; ctx.fillRect(38, 0, w - 38, h);
        ctx.fillStyle = '#ffcc00'; ctx.beginPath(); ctx.arc(38, 51, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff0000'; ctx.beginPath(); ctx.roundRect(33, 45, 10, 12, [0, 0, 5, 5]); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(35.5, 47.5, 5, 6);
    } else if (f.type === 'ar') {
        ctx.fillStyle = '#74acdf'; ctx.fillRect(0, 16, w, 23.3); ctx.fillRect(0, 62.6, w, 23.4);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 39.3, w, 23.3);
        ctx.fillStyle = '#f6b40e'; ctx.beginPath(); ctx.arc(47, 51, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f6b40e'; ctx.lineWidth = 1.4;
        for (let i = 0; i < 12; i++) {
            const a = (i * 30) * Math.PI / 180;
            ctx.beginPath(); ctx.moveTo(47 + 7 * Math.cos(a), 51 + 7 * Math.sin(a)); ctx.lineTo(47 + 10.5 * Math.cos(a), 51 + 10.5 * Math.sin(a)); ctx.stroke();
        }
    } else if (f.type === 'cl') {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 16, w, 35);
        ctx.fillStyle = '#d52b1e'; ctx.fillRect(0, 51, w, 35);
        ctx.fillStyle = '#0039a6'; ctx.fillRect(0, 16, 42, 35);
        drawStar(ctx, 27, 35, 7, '#ffffff');
    } else if (f.type === 'kp') {
        ctx.fillStyle = '#024fa2'; ctx.fillRect(0, 16, w, 12); ctx.fillRect(0, 74, w, 12);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 28, w, 46);
        ctx.fillStyle = '#ed1c27'; ctx.fillRect(0, 31, w, 40);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(36, 51, 13, 0, Math.PI * 2); ctx.fill();
        drawStar(ctx, 36, 51, 11.5, '#ed1c27');
    } else if (f.type === 'sm') {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 16, w, 35);
        ctx.fillStyle = '#5eb6e4'; ctx.fillRect(0, 51, w, 35);
        ctx.fillStyle = '#2e8b57'; ctx.beginPath(); ctx.arc(47, 51, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5eb6e4'; ctx.beginPath(); ctx.arc(47, 51, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(43, 48, 2, 6); ctx.fillRect(46, 46, 2, 8); ctx.fillRect(49, 48, 2, 6);
        ctx.fillStyle = '#d4af37'; ctx.fillRect(44, 38, 6, 3);
    }
        else if (f.type === 'rs') {
        ctx.fillStyle = '#c6363c'; ctx.fillRect(0, 16, w, 23.3);
        ctx.fillStyle = '#0c4076'; ctx.fillRect(0, 39.3, w, 23.3);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 62.6, w, 23.4);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(22, 41); ctx.lineTo(34, 41); ctx.lineTo(34, 52); ctx.lineTo(28, 57); ctx.lineTo(22, 52); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#c6363c';
        ctx.beginPath(); ctx.moveTo(23.5, 42.5); ctx.lineTo(32.5, 42.5); ctx.lineTo(32.5, 51.5); ctx.lineTo(28, 55.5); ctx.lineTo(23.5, 51.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(27, 43, 2, 10); ctx.fillRect(24, 46, 8, 2);
        ctx.fillStyle = '#edb92e';
        ctx.beginPath(); ctx.moveTo(23, 41); ctx.lineTo(25, 36); ctx.lineTo(28, 39); ctx.lineTo(31, 36); ctx.lineTo(33, 41); ctx.closePath(); ctx.fill();
    } else if (f.type === 'si') {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 16, w, 23.3);
        ctx.fillStyle = '#003da5'; ctx.fillRect(0, 39.3, w, 23.3);
        ctx.fillStyle = '#ed1c24'; ctx.fillRect(0, 62.6, w, 23.4);
        ctx.fillStyle = '#003da5'; ctx.beginPath(); ctx.roundRect(23, 33, 10, 12, 3); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(24, 43); ctx.lineTo(28, 36); ctx.lineTo(32, 43); ctx.fill();
    } else if (f.type === 'me') {
        ctx.fillStyle = '#c40308'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#d4af37';
        ctx.beginPath(); ctx.moveTo(42, 42); ctx.lineTo(52, 42); ctx.lineTo(57, 51); ctx.lineTo(47, 63); ctx.lineTo(37, 51); ctx.closePath(); ctx.fill();
        ctx.fillRect(42, 38, 4, 4); ctx.fillRect(48, 38, 4, 4); ctx.fillRect(44, 34, 6, 3);
        ctx.fillStyle = '#1e5b96'; ctx.fillRect(43, 47, 8, 7);
        ctx.fillStyle = '#2e8b57'; ctx.fillRect(43, 54, 8, 3);
    } else if (f.type === 'hr') {
        ctx.fillStyle = '#ff0000'; ctx.fillRect(0, 16, w, 23.3);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 39.3, w, 23.3);
        ctx.fillStyle = '#171796'; ctx.fillRect(0, 62.6, w, 23.4);
        ctx.fillStyle = '#0093dd'; ctx.fillRect(41, 35, 12, 4);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#ff0000' : '#ffffff';
                ctx.fillRect(41 + c * 4, 39 + r * 4, 4, 4);
            }
        }
    } else if (f.type === 'cz') {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 16, w, 35);
        ctx.fillStyle = '#d7141a'; ctx.fillRect(0, 51, w, 35);
        ctx.fillStyle = '#11457e';
        ctx.beginPath(); ctx.moveTo(12, 16); ctx.lineTo(47, 51); ctx.lineTo(12, 86); ctx.closePath(); ctx.fill();
    } else if (f.type === 'es') {
        ctx.fillStyle = '#aa151b'; ctx.fillRect(0, 16, w, 18); ctx.fillRect(0, 68, w, 18);
        ctx.fillStyle = '#f1bf00'; ctx.fillRect(0, 34, w, 34);
        ctx.fillStyle = '#aa151b'; ctx.fillRect(26, 44, 10, 13);
        ctx.fillStyle = '#f1bf00'; ctx.fillRect(29, 47, 4, 7);
        ctx.fillStyle = '#7f8c8d'; ctx.fillRect(23, 43, 2, 15); ctx.fillRect(37, 43, 2, 15);
    } else if (f.type === 'aq') {
        ctx.fillStyle = '#3a75c4'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(35, 42); ctx.lineTo(41, 35); ctx.lineTo(52, 34); ctx.lineTo(62, 41);
        ctx.lineTo(64, 53); ctx.lineTo(58, 64); ctx.lineTo(48, 67); ctx.lineTo(39, 63);
        ctx.lineTo(33, 56); ctx.lineTo(29, 50); ctx.lineTo(34, 47); ctx.closePath(); ctx.fill();
    } else if (f.type === 'lv') {
        ctx.fillStyle = '#9e3039'; ctx.fillRect(0, 16, w, 28); ctx.fillRect(0, 58, w, 28);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 44, w, 14);
    } else if (f.type === 'in') {
        ctx.fillStyle = '#ff9933'; ctx.fillRect(0, 16, w, 23.3);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 39.3, w, 23.3);
        ctx.fillStyle = '#138808'; ctx.fillRect(0, 62.6, w, 23.4);
        ctx.strokeStyle = '#000080'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(w/2, 51, 9.5, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = '#000080'; ctx.beginPath(); ctx.arc(w/2, 51, 2, 0, Math.PI*2); ctx.fill();
        ctx.lineWidth = 0.8;
        for (let i = 0; i < 24; i++) {
            const ang = (i * 15) * Math.PI / 180;
            ctx.beginPath(); ctx.moveTo(w/2, 51); ctx.lineTo(w/2 + 9.5 * Math.cos(ang), 51 + 9.5 * Math.sin(ang)); ctx.stroke();
        }
    } else if (f.type === 'kz') {
        ctx.fillStyle = '#00afca'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fec50c';
        for (let y = 22; y <= 76; y += 9) { ctx.fillRect(16, y, 4, 5); ctx.fillRect(20, y + 3, 3, 4); }
        ctx.beginPath(); ctx.arc(51, 49, 10, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#fec50c'; ctx.lineWidth = 1.4;
        for (let i = 0; i < 16; i++) {
            const a = (i * 22.5) * Math.PI / 180;
            ctx.beginPath(); ctx.moveTo(51 + 11 * Math.cos(a), 49 + 11 * Math.sin(a)); ctx.lineTo(51 + 15 * Math.cos(a), 49 + 15 * Math.sin(a)); ctx.stroke();
        }
        ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(51, 56, 13, 0.25, Math.PI - 0.25); ctx.stroke();
    } else if (f.type === 'br') {
        ctx.fillStyle = '#009c3b'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffdf00';
        ctx.beginPath(); ctx.moveTo(w/2, 20); ctx.lineTo(w-14, h/2+4); ctx.lineTo(w/2, h-12); ctx.lineTo(14, h/2+4); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.arc(w/2, h/2+4, 14, 0, Math.PI*2); ctx.clip();
        ctx.fillStyle = '#002776'; ctx.fillRect(30, 35, 34, 34);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(43, 62, 18, -Math.PI*0.72, -Math.PI*0.18); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(42, 54, 1.8, 1.8); ctx.fillRect(49, 57, 1.8, 1.8); ctx.fillRect(54, 53, 1.8, 1.8);
        ctx.restore();
    } else if (f.type === 'gr') {
        for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 === 0 ? '#0d5eaf' : '#ffffff'; ctx.fillRect(0, 16 + i * 7.8, w, 7.9); }
        ctx.fillStyle = '#0d5eaf'; ctx.fillRect(12, 16, 36, 39);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(27, 16, 6, 39); ctx.fillRect(12, 32, 36, 6);
    } else if (f.type === 'ca') {
        ctx.fillStyle = '#d80621'; ctx.fillRect(0, 0, 29, h); ctx.fillRect(w - 29, 0, 29, h);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(29, 0, w - 58, h);
        ctx.fillStyle = '#d80621';
        ctx.beginPath();
        ctx.moveTo(47, 36); ctx.lineTo(49, 43); ctx.lineTo(54, 41); ctx.lineTo(52, 47);
        ctx.lineTo(57, 48); ctx.lineTo(51, 53); ctx.lineTo(52, 56); ctx.lineTo(48, 56);
        ctx.lineTo(48, 63); ctx.lineTo(46, 63); ctx.lineTo(46, 56); ctx.lineTo(42, 56);
        ctx.lineTo(43, 53); ctx.lineTo(37, 48); ctx.lineTo(42, 47); ctx.lineTo(40, 41);
        ctx.lineTo(45, 43); ctx.closePath(); ctx.fill();
    } else if (f.type === 'tr') {
        ctx.fillStyle = '#e30a17'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(38, 51, 13, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#e30a17'; ctx.beginPath(); ctx.arc(42, 51, 10.5, 0, Math.PI*2); ctx.fill();
        drawStar(ctx, 56, 51, 6, '#ffffff');
    } else if (f.type === 'jp') {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#bc002d'; ctx.beginPath(); ctx.arc(w/2, h/2 + 4, 14, 0, Math.PI*2); ctx.fill();
    } else if (f.type === 'cross') {
        ctx.fillStyle = f.bg; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = f.fg; ctx.fillRect(32, 0, 10, h); ctx.fillRect(0, 44, w, 10);
    } else if (f.type === 'dcross') {
        ctx.fillStyle = f.bg; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = f.out; ctx.fillRect(30, 0, 14, h); ctx.fillRect(0, 42, w, 14);
        ctx.fillStyle = f.fg; ctx.fillRect(33, 0, 8, h); ctx.fillRect(0, 45, w, 8);
    } else if (f.type === 'cn') {
        ctx.fillStyle = '#de2910'; ctx.fillRect(0, 0, w, h);
        drawStar(ctx, 27, 31, 8);
        drawStar(ctx, 39, 22, 2.8); drawStar(ctx, 43, 29, 2.8); drawStar(ctx, 42, 37, 2.8); drawStar(ctx, 37, 43, 2.8);
    } else if (f.type === 'ch') {
        ctx.fillStyle = '#d52b1e'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(42, 26, 10, 34); ctx.fillRect(30, 38, 34, 10);
    } else if (f.type === 'va') {
        ctx.fillStyle = '#ffe000'; ctx.fillRect(0, 0, w/2, h);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(w/2, 0, w/2, h);
        ctx.fillStyle = '#d4af37'; ctx.beginPath(); ctx.arc(63, 54, 7, 0, Math.PI*2); ctx.fill();
    } else if (f.type === 'us') {
        for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 === 0 ? '#b22234' : '#ffffff'; ctx.fillRect(0, 12 + i * 11, w, 11); }
        ctx.fillStyle = '#3c3b6e'; ctx.fillRect(0, 0, w * 0.52, h * 0.54);
    } else if (f.type === 'uk') {
        ctx.fillStyle = '#012169'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(w,h); ctx.moveTo(w,0); ctx.lineTo(0,h); ctx.stroke();
        ctx.strokeStyle = '#c8102e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(w,h); ctx.moveTo(w,0); ctx.lineTo(0,h); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(w/2-7, 0, 14, h); ctx.fillRect(0, h/2-3, w, 14);
        ctx.fillStyle = '#c8102e'; ctx.fillRect(w/2-4, 0, 8, h); ctx.fillRect(0, h/2, w, 8);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.arc(w/2, h/2 + 14, 37, 0, Math.PI); ctx.fill();
    ctx.restore();
    ctx.lineWidth = f.type === 'me' ? 4.5 : 3;
    ctx.strokeStyle = f.type === 'me' ? '#d4af37' : '#111';
    ctx.beginPath(); ctx.arc(w / 2, h / 2 + 4, 35, 0, Math.PI * 2); ctx.stroke();
    if (f.type === 'me') { ctx.lineWidth = 1.5; ctx.strokeStyle = '#111'; ctx.beginPath(); ctx.arc(w / 2, h / 2 + 4, 36.5, 0, Math.PI * 2); ctx.stroke(); }
    if (ball.hat) drawHat(ctx, ball.hat);
    if (ball.eyes === 'sunglasses') {
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect(26, 38, 20, 13, 3); ctx.roundRect(49, 38, 20, 13, 3); ctx.fill(); ctx.fillRect(45, 41, 5, 3);
    } else {
    drawEye(ctx, 36, 45, 8, ball.eyes); drawEye(ctx, 58, 45, 8, ball.eyes);
    if (ball.eyes === 'monocle') { ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(58, 45, 10, 0, Math.PI*2); ctx.stroke(); }
    }
    ctx.restore();
    }
