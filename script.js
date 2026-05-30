const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
let clockInterval = null;
let angleX = 0, angleY = 0, angleZ = 0;

const imgReloj = new Image();
imgReloj.src = 'CBnJt88WYAEgkkA.jpg';

function getCoords() {
    return {
        x1: parseInt(document.getElementById('x1').value) || 0,
        y1: parseInt(document.getElementById('y1').value) || 0,
        x2: parseInt(document.getElementById('x2').value) || 0,
        y2: parseInt(document.getElementById('y2').value) || 0,
        r: parseInt(document.getElementById('radius').value) || 0,
        sep: parseInt(document.getElementById('separacion').value) || 10,
        cx: canvas.width / 2,
        cy: canvas.height / 2
    };
}

function toCanvas(x, y) {
    const { cx, cy } = getCoords();
    return { x: cx + x, y: cy - y };
}

function dibujarPlanoCartesiano() {
    const { cx, cy, sep } = getCoords();
    const w = canvas.width;
    const h = canvas.height;

    ctx.beginPath();
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= w; i += sep) {
        ctx.moveTo(i, 0); ctx.lineTo(i, h);
        ctx.moveTo(0, i); ctx.lineTo(w, i);
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
    ctx.moveTo(0, cy); ctx.lineTo(w, cy);
    ctx.stroke();

    ctx.fillStyle = 'black';
    ctx.font = '12px Arial';
    ctx.fillText('Y', cx + 5, 15);
    ctx.fillText('X', w - 15, cy - 5);
    ctx.fillText('-X', 5, cy - 5);
}

function clearCanvas() {
    if (clockInterval) clearInterval(clockInterval);
    angleX = 0; angleY = 0; angleZ = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dibujarPlanoCartesiano();
}

function rotate3D(x, y, z, ax, ay, az) {
    let radX = ax * Math.PI / 180;
    let y1 = y * Math.cos(radX) - z * Math.sin(radX);
    let z1 = y * Math.sin(radX) + z * Math.cos(radX);
    y = y1; z = z1;

    let radY = ay * Math.PI / 180;
    let x2 = x * Math.cos(radY) + z * Math.sin(radY);
    let z2 = -x * Math.sin(radY) + z * Math.cos(radY);
    x = x2; z = z2;

    let radZ = az * Math.PI / 180;
    let x3 = x * Math.cos(radZ) - y * Math.sin(radZ);
    let y3 = x * Math.sin(radZ) + y * Math.cos(radZ);
    x = x3; y = y3;

    return { x, y, z };
}

function drawStar() {
    const { cx, cy, sep } = getCoords();
    const limit = cx; 
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.beginPath();

    for (let i = 0; i <= limit; i += sep) {
        let points = [
            {x: i, y: 0, z: 0}, {x: 0, y: -(limit - i), z: 0},
            {x: -i, y: 0, z: 0}, {x: 0, y: -(limit - i), z: 0},
            {x: i, y: 0, z: 0}, {x: 0, y: (limit - i), z: 0},
            {x: -i, y: 0, z: 0}, {x: 0, y: (limit - i), z: 0}
        ];

        for (let j = 0; j < points.length; j += 2) {
            let p1 = rotate3D(points[j].x, points[j].y, points[j].z, angleX, angleY, angleZ);
            let p2 = rotate3D(points[j+1].x, points[j+1].y, points[j+1].z, angleX, angleY, angleZ);
            ctx.moveTo(cx + p1.x, cy - p1.y);
            ctx.lineTo(cx + p2.x, cy - p2.y);
        }
    }
    ctx.stroke();
}

function refreshFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dibujarPlanoCartesiano();
    drawStar();
}

function drawStaticStar() {
    angleX = 0; angleY = 0; angleZ = 0;
    refreshFrame();
}

function rotateX() {
    angleX += 5;
    refreshFrame();
}

function rotateY() {
    angleY += 5;
    refreshFrame();
}

function rotateZ() {
    angleZ += 5;
    refreshFrame();
}

function drawPointBtn() {
    const c = getCoords();
    const p = toCanvas(c.x1, c.y1);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'red';
    ctx.fill();
}

function drawLineBtn() {
    const c = getCoords();
    const p1 = toCanvas(c.x1, c.y1);
    const p2 = toCanvas(c.x2, c.y2);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawRectangleBtn() {
    const c = getCoords();
    const p = toCanvas(c.x1, c.y1);
    const width = c.x2 - c.x1;
    const height = -(c.y2 - c.y1);
    ctx.fillStyle = 'blue';
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;
    ctx.fillRect(p.x, p.y, width, height);
    ctx.strokeRect(p.x, p.y, width, height);
}

function drawCircleBtn() {
    const c = getCoords();
    const p = toCanvas(c.x1, c.y1);
    ctx.beginPath();
    ctx.arc(p.x, p.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = 'green';
    ctx.strokeStyle = 'green';
    ctx.fill();
    ctx.stroke();
}

function drawTriangleBtn() {
    const c = getCoords();
    const p1 = toCanvas(c.x1, c.y1);
    const p2 = toCanvas(c.x2, c.y2);
    const p3 = toCanvas(c.x1, c.y2);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();
    ctx.fillStyle = 'orange';
    ctx.strokeStyle = 'orange';
    ctx.fill();
    ctx.stroke();
}

function drawPolygonBtn() {
    const points = [
        toCanvas(0, 100), toCanvas(95, 31), toCanvas(59, -81),
        toCanvas(-59, -81), toCanvas(-95, 31)
    ];
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.closePath();
    ctx.fillStyle = 'green';
    ctx.strokeStyle = 'green';
    ctx.fill();
    ctx.stroke();
}

function drawTextBtn() {
    const p = toCanvas(getCoords().x1, getCoords().y1);
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText("Texto en plano", p.x, p.y);
}

function drawImageBtn() {
    const p = toCanvas(getCoords().x1, getCoords().y1);
    ctx.drawImage(imgReloj, p.x, p.y, 100, 100);
}

function startClock() {
    if (clockInterval) clearInterval(clockInterval);
    let minInicio = parseInt(document.getElementById('startMin').value) || 0;
    let segInicio = parseInt(document.getElementById('startSeg').value) || 0;
    let totalSegundos = (minInicio * 60) + segInicio;

    clockInterval = setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        dibujarPlanoCartesiano();
        const { cx, cy } = getCoords();
        const size = 600;
        if (imgReloj.complete) {
            ctx.drawImage(imgReloj, cx - size / 2, cy - size / 2, size, size);
        }
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(200, 200, 200, 0.3)';
        for (let i = 0; i < 360; i += 1) {
            let rad = i * Math.PI / 180;
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + (size / 2) * Math.cos(rad), cy + (size / 2) * Math.sin(rad));
        }
        ctx.stroke();
        let s = totalSegundos % 60;
        let m = Math.floor(totalSegundos / 60) % 60;
        const angleSec = (s * 6 - 90) * Math.PI / 180;
        const angleMin = (m * 6 - 90) * Math.PI / 180;
        drawHand(cx, cy, angleMin, size * 0.3, 'black', 6);
        drawHand(cx, cy, angleSec, size * 0.4, 'red', 2);
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fillStyle = 'black';
        ctx.fill();
        totalSegundos++;
    }, 1000);
}

function drawHand(x, y, angle, len, color, width) {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * Math.cos(angle), y + len * Math.sin(angle));
    ctx.stroke();
}

window.onload = dibujarPlanoCartesiano;