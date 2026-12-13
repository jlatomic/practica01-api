const http = require('http');

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sopa de letras — José Luis Sirera</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 50% 30%, #1e293b, #0f172a 70%);
    font-family: 'Segoe UI', system-ui, sans-serif;
  }
  #grid {
    display: grid;
    grid-template-columns: repeat(18, 1fr);
    gap: 4px;
    padding: 16px;
  }
  .cell {
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
    border-radius: 6px;
    background: rgba(148, 163, 184, 0.08);
    color: #64748b;
    transition: color .25s, background .25s, transform .25s;
    user-select: none;
  }
  .cell.locked {
    color: #f8fafc;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    box-shadow: 0 0 12px rgba(139, 92, 246, .7);
    transform: scale(1.08);
  }
  .cell.space.locked {
    background: transparent;
    box-shadow: none;
    color: transparent;
  }
  .cell.pop { animation: pop .35s ease; }
  @keyframes pop {
    0%   { transform: scale(1.08); }
    50%  { transform: scale(1.45); }
    100% { transform: scale(1.08); }
  }
  @media (max-width: 720px) {
    .cell { width: 22px; height: 22px; font-size: 12px; border-radius: 4px; }
    #grid { gap: 2px; padding: 8px; }
  }
</style>
</head>
<body>
  <div id="grid"></div>
  <script>
    const NAME = "Estamos rama develop";
    const COLS = 20;
    const ROWS = 5;
    const NAME_ROW = Math.floor(ROWS / 2);
    const startCol = Math.floor((COLS - NAME.length) / 2);

    const ALPHABET = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ";
    const grid = document.getElementById('grid');
    const cells = [];

    // Mapa de posiciones objetivo del nombre
    const target = {};
    for (let i = 0; i < NAME.length; i++) {
      target[NAME_ROW * COLS + startCol + i] = NAME[i];
    }

    const randomLetter = () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)];

    // Crear celdas
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const el = document.createElement('div');
        el.className = 'cell';
        el.textContent = randomLetter();
        grid.appendChild(el);
        cells.push(el);
      }
    }

    // Sopa: las celdas no bloqueadas cambian de letra continuamente
    (function shuffle() {
      for (const el of cells) {
        if (!el.classList.contains('locked')) el.textContent = randomLetter();
      }
      setTimeout(shuffle, 90);
    })();

    // Orden de bloqueo: las letras del nombre de izquierda a derecha
    const order = [];
    for (let i = 0; i < NAME.length; i++) {
      order.push(NAME_ROW * COLS + startCol + i);
    }

    function run() {
      let step = 0;
      (function lockNext() {
        if (step >= order.length) {
          setTimeout(reset, 2500);
          return;
        }
        const idx = order[step];
        const el = cells[idx];
        const ch = target[idx];
        el.classList.add('locked');
        if (ch === ' ') {
          el.classList.add('space');
          el.textContent = '';
        } else {
          el.textContent = ch;
          el.classList.add('pop');
          setTimeout(() => el.classList.remove('pop'), 400);
        }
        step++;
        setTimeout(lockNext, 220);
      })();
    }

    function reset() {
      for (const el of cells) el.classList.remove('locked', 'space', 'pop');
      setTimeout(run, 400);
    }

    setTimeout(run, 800);
  </script>
</body>
</html>`;


// Despliegue directo desde PC
// http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
//   res.end(html);
// }).listen(8001, () => {
//   console.log('Servidor en http://localhost:8001');
// });
// End Despliegue directo desde PC



// Despliegue desde Vercel válido también para local.
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

// 1. Solo arrancamos el servidor localmente (para que sigas usando node name1.js)
if (process.env.NODE_ENV !== 'production') {
  server.listen(8001, () => {
    console.log('Servidor en http://localhost:8001');
  });
}

// 2. Exportamos el servidor para que Vercel lo use en la nube
module.exports = server;
