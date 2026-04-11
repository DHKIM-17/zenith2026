/**
 * Zenith 2026 Baseball Stats Logic
 * Calculates Batting Average (AVG), On-base Percentage (OBP), Slugging Percentage (SLG), OPS
 */

// Initial Sample Data (extracted from earlier Google Sheet info)
const initialData = [
  { id: 1, name: "홍길동 (ex)", g: 6, pa: 18, ab: 15, h: 5, db: 2, tr: 0, hr: 1, bb: 3, e: 0, rbi: 4, sb: 2 },
  { id: 2, name: "류현서", g: 1, pa: 0, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 0, e: 0, rbi: 0, sb: 0 },
  { id: 3, name: "박수환", g: 4, pa: 8, ab: 7, h: 1, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 1, sb: 0 },
  { id: 4, name: "반수민", g: 2, pa: 7, ab: 5, h: 1, db: 0, tr: 0, hr: 0, bb: 2, e: 0, rbi: 0, sb: 0 },
  { id: 5, name: "유서준", g: 1, pa: 1, ab: 1, h: 1, db: 0, tr: 0, hr: 0, bb: 0, e: 0, rbi: 0, sb: 0 },
  { id: 6, name: "유재경", g: 4, pa: 10, ab: 9, h: 7, db: 3, tr: 0, hr: 3, bb: 0, e: 0, rbi: 7, sb: 0 },
  { id: 7, name: "이상윤", g: 3, pa: 6, ab: 4, h: 3, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 8, name: "이영진", g: 3, pa: 8, ab: 7, h: 0, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 9, name: "이유준", g: 4, pa: 12, ab: 7, h: 2, db: 0, tr: 0, hr: 0, bb: 3, e: 0, rbi: 0, sb: 1 },
  { id: 10, name: "최윤범", g: 4, pa: 6, ab: 5, h: 0, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 11, name: "윤종훈", g: 4, pa: 9, ab: 5, h: 1, db: 0, tr: 0, hr: 1, bb: 4, e: 0, rbi: 2, sb: 0 },
  { id: 12, name: "김태우", g: 0, pa: 0, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 0, e: 0, rbi: 0, sb: 0 },
  { id: 13, name: "송준영", g: 1, pa: 1, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 14, name: "김도현", g: 0, pa: 0, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 0, e: 0, rbi: 0, sb: 0 },
  { id: 15, name: "최태인", g: 2, pa: 5, ab: 4, h: 2, db: 0, tr: 0, hr: 1, bb: 1, e: 0, rbi: 2, sb: 0 },
  { id: 16, name: "이석민", g: 2, pa: 4, ab: 3, h: 0, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 17, name: "서준원", g: 1, pa: 2, ab: 2, h: 0, db: 0, tr: 0, hr: 0, bb: 0, e: 0, rbi: 0, sb: 0 },
  { id: 18, name: "최호은", g: 1, pa: 1, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 19, name: "이영환", g: 2, pa: 4, ab: 2, h: 1, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 },
  { id: 20, name: "홍성준", g: 2, pa: 4, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 3, e: 0, rbi: 0, sb: 1 },
  { id: 21, name: "임진", g: 1, pa: 1, ab: 1, h: 1, db: 0, tr: 0, hr: 0, bb: 0, e: 0, rbi: 0, sb: 0 },
  { id: 22, name: "이준엽", g: 2, pa: 4, ab: 3, h: 1, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 1, sb: 1 },
  { id: 23, name: "이준형", g: 1, pa: 1, ab: 0, h: 0, db: 0, tr: 0, hr: 0, bb: 1, e: 0, rbi: 0, sb: 0 }
];

// App State
let players = [];
let currentSort = { column: 'ops', direction: 'desc' };

// 구글 앱스 스크립트 기반 백엔드 연동 주소
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxzBkhI1OoPvvM_KgrYrrE33MM7JZ7CTAt-rexNG-a5dAVzpGPEphYgeVaaRCtqv5so/exec";

function showLoading(show) {
  const overlay = document.getElementById('loading-overlay');
  if (show) overlay.classList.remove('hidden');
  else overlay.classList.add('hidden');
}

// Initialize App
async function init() {
  await loadData();
  renderTable();
  updateTopCards();
  updateDatalist();
  setupEventListeners();
}

function updateDatalist() {
  const datalist = document.getElementById('player-list');
  if (datalist) {
    datalist.innerHTML = '';
    players.forEach(p => {
      const option = document.createElement('option');
      option.value = p.name;
      datalist.appendChild(option);
    });
  }
}

// Load from LocalStorage or GAS
async function loadData() {
  if (GAS_WEB_APP_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
    const stored = localStorage.getItem('zenith2026_stats_v3');
    if (stored) {
      players = JSON.parse(stored);
    } else {
      players = [...initialData];
      saveData();
    }
    return;
  }

  showLoading(true);
  try {
    const res = await fetch(GAS_WEB_APP_URL);
    const data = await res.json();
    
    // 백엔드 에러 캐치 (시트이름 다름 등)
    if (data && data.error) {
      throw new Error(data.error);
    }
    
    players = data; // 가져온 데이터로 교체
  } catch (e) {
    console.error(e);
    alert('데이터를 불러오지 못했습니다: ' + e.message);
    players = []; // 에러 시 최소한 안전한 빈 화면 렌더링
  } finally {
    showLoading(false);
  }
}

// Save to LocalStorage (Fallback only)
function saveData() {
  if (GAS_WEB_APP_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
    localStorage.setItem('zenith2026_stats_v3', JSON.stringify(players));
  }
}

// Calculation Utilities
function calcStats(player) {
  // Parsing inputs to Int
  const ab = parseInt(player.ab) || 0;
  const h = parseInt(player.h) || 0;
  const db = parseInt(player.db) || 0; // 2B
  const tr = parseInt(player.tr) || 0; // 3B
  const hr = parseInt(player.hr) || 0;
  const pa = parseInt(player.pa) || 0;
  const bb = parseInt(player.bb) || 0;

  // 1B = H - 2B - 3B - HR
  const singles = h - db - tr - hr;
  const totalBases = singles + (db * 2) + (tr * 3) + (hr * 4);

  const avg = ab > 0 ? (h / ab) : 0;
  const obp = pa > 0 ? ((h + bb) / pa) : 0;
  const slg = ab > 0 ? (totalBases / ab) : 0;
  const ops = obp + slg;

  return {
    ...player,
    avg: avg,
    obp: obp,
    slg: slg,
    ops: ops
  };
}

// Format number (e.g. 0.333)
function formatRate(num, isOps = false) {
  if (isNaN(num)) return '.000';
  let formatted = num.toFixed(3);
  // Remove leading zero except for OPS which often shows leading zero
  if (!isOps && formatted.startsWith('0.')) {
    formatted = formatted.substring(1);
  } else if (!isOps && formatted === '0.000') {
    formatted = '.000';
  }
  return formatted;
}

function renderTopList(elementId, playersArray, metricName, formatFn, unit = '') {
  const listEl = document.getElementById(elementId);
  listEl.innerHTML = '';
  
  // Get up to 3 players
  const topPlayers = playersArray.slice(0, 3);
  
  if (topPlayers.length === 0) {
    listEl.innerHTML = '<li>데이터가 없습니다.</li>';
    return;
  }

  topPlayers.forEach((p, index) => {
    const rank = index + 1;
    let rankBadge = rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉';
    const li = document.createElement('li');
    li.className = `rank-${rank}`;
    li.innerHTML = `
      <div class="rank-player">
        <span class="rank-badge">${rankBadge}</span>
        <span>${p.name}</span>
      </div>
      <div class="rank-val">${formatFn ? formatFn(p[metricName]) : p[metricName]}${unit}</div>
    `;
    listEl.appendChild(li);
  });
}

function updateTopCards() {
  if (players.length === 0) return;

  const allPlayers = players.map(calcStats);
  const maxGames = Math.max(...allPlayers.map(p => parseInt(p.g) || 0));
  const minRequiredGames = maxGames / 2;

  // 가장 많이 경기를 뛴 사람의 절반 이상을 뛴 선수만 대상
  const validPlayers = allPlayers.filter(p => (parseInt(p.g) || 0) >= minRequiredGames);
  
  // Top AVG
  let avgSorted = [...validPlayers].sort((a,b) => b.avg - a.avg);
  renderTopList('top-avg-list', avgSorted, 'avg', (val) => formatRate(val));

  // Top Hits (H)
  let hSorted = [...validPlayers].sort((a,b) => b.h - a.h);
  renderTopList('top-h-list', hSorted, 'h', null, '개');

  // Top HR
  let hrSorted = [...validPlayers].filter(p => (parseInt(p.hr) || 0) > 0).sort((a,b) => b.hr - a.hr);
  renderTopList('top-hr-list', hrSorted, 'hr', null, '개');

  // Top OPS
  let opsSorted = [...validPlayers].sort((a,b) => b.ops - a.ops);
  renderTopList('top-ops-list', opsSorted, 'ops', (val) => formatRate(val, true));

  // Top RBI (타점)
  let rbiSorted = [...validPlayers].sort((a,b) => (parseInt(b.rbi)||0) - (parseInt(a.rbi)||0));
  renderTopList('top-rbi-list', rbiSorted, 'rbi', null, '타점');
}

// Render Table
function renderTable(searchTerm = '') {
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = '';
  
  // Calculate stats and filter
  let displayPlayers = players.map(calcStats).filter(p => p.name.includes(searchTerm));

  // Sort logic
  displayPlayers.sort((a, b) => {
    const isZeroGa = parseInt(a.g) === 0;
    const isZeroGb = parseInt(b.g) === 0;

    if (isZeroGa && !isZeroGb) return 1;
    if (!isZeroGa && isZeroGb) return -1;

    let valA = a[currentSort.column];
    let valB = b[currentSort.column];
    
    if (typeof valA === 'string') {
      return currentSort.direction === 'asc' 
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    } else {
      return currentSort.direction === 'asc' 
        ? valA - valB 
        : valB - valA;
    }
  });

  displayPlayers.forEach(p => {
    const isZeroG = parseInt(p.g) === 0;
    const colorStyle = isZeroG ? 'style="color: var(--accent-blue);"' : '';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.name}</td>
      <td class="highlight-col" ${colorStyle}>${formatRate(p.avg)}</td>
      <td>${formatRate(p.obp)}</td>
      <td>${formatRate(p.slg)}</td>
      <td class="highlight-col" ${colorStyle}>${formatRate(p.ops, true)}</td>
      <td>${p.g}</td>
      <td>${p.pa}</td>
      <td>${p.ab}</td>
      <td>${p.h}</td>
      <td>${p.db}</td>
      <td>${p.tr}</td>
      <td>${p.hr}</td>
      <td>${p.bb}</td>
      <td>${p.e}</td>
      <td>${p.rbi}</td>
      <td>${p.sb}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Event Listeners
function setupEventListeners() {
  // Modal toggles
  const modal = document.getElementById('record-modal');
  document.getElementById('add-record-btn').addEventListener('click', () => {
    modal.classList.add('show');
  });

  document.querySelector('.close-btn').addEventListener('click', closeAndResetModal);
  document.getElementById('cancel-btn').addEventListener('click', closeAndResetModal);

  // Search
  document.getElementById('search-input').addEventListener('input', (e) => {
    renderTable(e.target.value);
  });

  // Table Sorting
  document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      if (currentSort.column === col) {
        currentSort.direction = currentSort.direction === 'desc' ? 'asc' : 'desc';
      } else {
        currentSort.column = col;
        currentSort.direction = 'desc'; // default high to low for stats
      }
      renderTable(document.getElementById('search-input').value);
    });
  });

  // Calculator form preview hook
  const statInputs = document.querySelectorAll('#record-form input[type="number"]');
  statInputs.forEach(input => {
    input.addEventListener('input', updateCalculatorPreview);
  });
  
  // Update preview when picking a name from datalist
  document.getElementById('player-name').addEventListener('input', updateCalculatorPreview);

  // Submit Form
  document.getElementById('record-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const hInput = parseInt(document.getElementById('stat-h').value) || 0;
    const abInput = parseInt(document.getElementById('stat-ab').value) || 0;

    // Check logic visually
    if (hInput > abInput) {
      alert("안타가 타수보다 클 수 없습니다. 올바른 기록을 입력하세요.");
      return;
    }

    const inputName = document.getElementById('player-name').value.trim();
    
    const payload = {
      name: inputName,
      g: parseInt(document.getElementById('stat-g').value) || 0,
      pa: parseInt(document.getElementById('stat-pa').value) || 0,
      ab: abInput,
      h: hInput,
      db: parseInt(document.getElementById('stat-db').value) || 0,
      tr: parseInt(document.getElementById('stat-tr').value) || 0,
      hr: parseInt(document.getElementById('stat-hr').value) || 0,
      bb: parseInt(document.getElementById('stat-bb').value) || 0,
      rbi: parseInt(document.getElementById('stat-rbi').value) || 0,
      sb: parseInt(document.getElementById('stat-sb').value) || 0,
      e: parseInt(document.getElementById('stat-e').value) || 0
    };

    if (GAS_WEB_APP_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
      // GAS 업로드 로직 (DB 통신)
      showLoading(true);
      try {
        await fetch(GAS_WEB_APP_URL, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        // 통신 완료 후 최신 전체 명단을 다시 불러옵니다.
        await loadData();
      } catch (e) {
        console.error(e);
        alert('구글 시트 연동에 실패했습니다.');
      } finally {
        showLoading(false);
      }
    } else {
      // LocalStorage 로컬 단독 로직 (기존 레거시)
      const existingPlayerIndex = players.findIndex(p => p.name === inputName);

      if (existingPlayerIndex >= 0) {
        players[existingPlayerIndex].g += payload.g;
        players[existingPlayerIndex].pa += payload.pa;
        players[existingPlayerIndex].ab += payload.ab;
        players[existingPlayerIndex].h += payload.h;
        players[existingPlayerIndex].db += payload.db;
        players[existingPlayerIndex].tr += payload.tr;
        players[existingPlayerIndex].hr += payload.hr;
        players[existingPlayerIndex].bb += payload.bb;
        players[existingPlayerIndex].rbi += payload.rbi;
        players[existingPlayerIndex].sb += payload.sb;
        players[existingPlayerIndex].e += payload.e;
      } else {
         payload.id = Date.now();
         players.push(payload);
      }
      saveData();
    }

    renderTable();
    updateTopCards();
    updateDatalist();
    closeAndResetModal();
  });
}

function updateCalculatorPreview() {
  const inputName = document.getElementById('player-name').value.trim();
  const existingPlayer = players.find(p => p.name === inputName);

  const abInput = parseInt(document.getElementById('stat-ab').value) || 0;
  const paInput = parseInt(document.getElementById('stat-pa').value) || 0;
  const hInput = parseInt(document.getElementById('stat-h').value) || 0;
  const dbInput = parseInt(document.getElementById('stat-db').value) || 0;
  const trInput = parseInt(document.getElementById('stat-tr').value) || 0;
  const hrInput = parseInt(document.getElementById('stat-hr').value) || 0;
  const bbInput = parseInt(document.getElementById('stat-bb').value) || 0;

  const dummyPlayer = {
    ab: abInput + (existingPlayer ? parseInt(existingPlayer.ab)||0 : 0),
    pa: paInput + (existingPlayer ? parseInt(existingPlayer.pa)||0 : 0),
    h: hInput + (existingPlayer ? parseInt(existingPlayer.h)||0 : 0),
    db: dbInput + (existingPlayer ? parseInt(existingPlayer.db)||0 : 0),
    tr: trInput + (existingPlayer ? parseInt(existingPlayer.tr)||0 : 0),
    hr: hrInput + (existingPlayer ? parseInt(existingPlayer.hr)||0 : 0),
    bb: bbInput + (existingPlayer ? parseInt(existingPlayer.bb)||0 : 0),
  };

  const calculated = calcStats(dummyPlayer);
  
  document.getElementById('preview-avg').textContent = formatRate(calculated.avg);
  document.getElementById('preview-obp').textContent = formatRate(calculated.obp);
  document.getElementById('preview-slg').textContent = formatRate(calculated.slg);
  document.getElementById('preview-ops').textContent = formatRate(calculated.ops, true);
}

function closeAndResetModal() {
  document.getElementById('record-modal').classList.remove('show');
  document.getElementById('record-form').reset();
  updateCalculatorPreview(); // reset previews
}

// Start app
window.addEventListener('scroll', () => {
  const header = document.querySelector('.app-header');
  if (window.scrollY > 0) {
    header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
  } else {
    header.style.boxShadow = 'none';
  }
});

init();
