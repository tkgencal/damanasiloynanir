// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Render declarative 8x8 Turkish Checkers boards
  document.querySelectorAll('[data-board]').forEach(renderBoard);
});

function renderBoard(el) {
  const preset = el.getAttribute('data-board');
  const grid = document.createElement('div');
  grid.className = 'dama-board';
  grid.setAttribute('role', 'img');

  const pieces = {}; // key: "r,c" (row 0 = top/rank 8, col 0 = a)
  const highlights = {}; // key: "r,c" -> { cls, label }

  if (preset === 'initial') {
    for (let c = 0; c < 8; c++) {
      pieces[`1,${c}`] = { color: 'black' };
      pieces[`2,${c}`] = { color: 'black' };
      pieces[`5,${c}`] = { color: 'white' };
      pieces[`6,${c}`] = { color: 'white' };
    }
  } else if (preset === 'movement') {
    pieces['4,3'] = { color: 'white' };
    highlights['3,3'] = { cls: 'hl', label: '↑' };
    highlights['4,2'] = { cls: 'hl', label: '←' };
    highlights['4,4'] = { cls: 'hl', label: '→' };
    highlights['5,3'] = { cls: 'hl-capture', label: '✕' };
  } else if (preset === 'l-capture') {
    pieces['5,2'] = { color: 'white' };
    pieces['4,2'] = { color: 'black' };
    pieces['3,3'] = { color: 'black' };
    pieces['2,4'] = { color: 'black' };
    highlights['4,2'] = { cls: 'hl-capture' };
    highlights['3,3'] = { cls: 'hl-capture' };
    highlights['2,4'] = { cls: 'hl-capture' };
    highlights['3,2'] = { cls: 'hl-step', label: '1' };
    highlights['3,4'] = { cls: 'hl-step', label: '2' };
    highlights['1,4'] = { cls: 'hl', label: '3' };
  } else if (preset === 'flying-king') {
    pieces['5,3'] = { color: 'white', king: true };
    pieces['2,3'] = { color: 'black' };
    pieces['1,6'] = { color: 'black' };
    highlights['2,3'] = { cls: 'hl-capture' };
    highlights['1,6'] = { cls: 'hl-capture' };
    ['4,3', '3,3'].forEach(k => (highlights[k] = { cls: 'hl-step' }));
    highlights['1,3'] = { cls: 'hl', label: '1' };
    ['1,4', '1,5'].forEach(k => (highlights[k] = { cls: 'hl-step' }));
    highlights['1,7'] = { cls: 'hl', label: '2' };
  } else if (preset === 'opening') {
    ['6,0','6,1','6,2','6,3','6,4','6,5','6,6','6,7','5,0','5,1','5,2','5,5','5,6','5,7','4,3','4,4'].forEach(k => (pieces[k] = { color: 'white' }));
    ['1,0','1,1','1,2','1,3','1,4','1,5','1,6','1,7','2,0','2,1','2,2','2,5','2,6','2,7','3,3','3,4'].forEach(k => (pieces[k] = { color: 'black' }));
    ['4,3','4,4','3,3','3,4'].forEach(k => (highlights[k] = { cls: 'hl' }));
    ['5,3','5,4','2,3','2,4'].forEach(k => (highlights[k] = { cls: 'hl-step' }));
  } else if (preset === 'sacrifice') {
    pieces['5,3'] = { color: 'white' };
    pieces['5,4'] = { color: 'white' };
    pieces['4,3'] = { color: 'white' };
    pieces['3,3'] = { color: 'black' };
    pieces['3,5'] = { color: 'black' };
    pieces['2,6'] = { color: 'black' };
    highlights['4,3'] = { cls: 'hl-step', label: 'F' };
    highlights['3,3'] = { cls: 'hl-capture' };
    highlights['3,5'] = { cls: 'hl-capture' };
    highlights['2,6'] = { cls: 'hl-capture' };
    highlights['1,6'] = { cls: 'hl', label: '★' };
  } else if (preset === 'endgame') {
    pieces['1,1'] = { color: 'black', king: true };
    pieces['3,1'] = { color: 'white', king: true };
    pieces['1,4'] = { color: 'white', king: true };
    highlights['0,1'] = { cls: 'hl-step' };
    highlights['1,0'] = { cls: 'hl-step' };
    highlights['2,1'] = { cls: 'hl' };
    highlights['1,2'] = { cls: 'hl' };
    highlights['1,3'] = { cls: 'hl' };
  }

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = document.createElement('div');
      const isLight = (r + c) % 2 === 0;
      sq.className = `sq ${isLight ? 'light' : 'dark'}`;
      const key = `${r},${c}`;

      if (highlights[key]) {
        sq.classList.add(highlights[key].cls);
        if (highlights[key].label && !pieces[key]) {
          sq.textContent = highlights[key].label;
        }
      }

      if (pieces[key]) {
        const p = document.createElement('div');
        p.className = `piece ${pieces[key].color}${pieces[key].king ? ' king' : ''}`;
        sq.appendChild(p);
      }

      grid.appendChild(sq);
    }
  }

  el.innerHTML = '';
  el.appendChild(grid);
}
