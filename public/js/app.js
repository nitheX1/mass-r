/**
 * ── UTILITIES & HELPERS ──────────────────────────────────────────────────
 */
const getPeople = () => (typeof PEOPLE !== 'undefined' ? PEOPLE : []);

async function sha256(str) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) { return null; }
}

function fmtMs(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0 ? `${h}s ${m}dk` : m > 0 ? `${m}dk ${sec}sn` : `${sec}sn`;
}

function fmtDate(ts) {
  return new Date(ts).toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
}

/**
 * ── EMS_DataCore - SECURE DATA MANAGEMENT ──────────────────────────────────
 */
const EMS_DataCore = {
  _key: 'LS_EMS_SECURE_TERMINAL_2026_X',
  _crypt: function(t) { return t.split('').map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ this._key.charCodeAt(i % this._key.length))).join(''); },
  encrypt: function(t) { try { return btoa(encodeURIComponent(this._crypt(t))); } catch(e) { return null; } },
  decrypt: function(e) { try { return this._crypt(decodeURIComponent(atob(e))); } catch(t) { return null; } },

  save: function (key, data) {
    try {
      const json = JSON.stringify(data);
      localStorage.setItem(`_ems_${key}`, this.encrypt(json));
      this.updateChecksum(key, json);
    } catch(e) { console.error("Save error:", e); }
  },

  load: function (key) {
    const enc = localStorage.getItem(`_ems_${key}`);
    if (!enc) return null;
    const dec = this.decrypt(enc);
    if (!dec || !this.verifyChecksum(key, dec)) return null;
    try { return JSON.parse(dec); } catch(e) { return null; }
  },

  updateChecksum: function (key, raw) {
    let sum = 0; for (let i=0; i<raw.length; i++) sum += raw.charCodeAt(i);
    localStorage.setItem(`_ems_chk_${key}`, this.encrypt(`${raw.length}_${sum}`));
  },

  verifyChecksum: function (key, raw) {
    const stored = localStorage.getItem(`_ems_chk_${key}`);
    if (!stored) return true;
    let sum = 0; for (let i=0; i<raw.length; i++) sum += raw.charCodeAt(i);
    return this.decrypt(stored) === `${raw.length}_${sum}`;
  }
};

/**
 * ── SYSTEM LOGGING & WEBHOOKS ─────────────────────────────────────────────
 */
const SystemLogs = {
  LOG_WEBHOOK: 'https://discordapp.com/api/webhooks/1490494680528584814/Io0gIMgOZDbmWkjrerEm9lWtvAPla2G26JyfyZmUfMNFxbboli9PlzfKUTLOTJozdusR',
  ANN_WEBHOOK: 'https://discordapp.com/api/webhooks/1490450948483711056/wd61FcWweFgojembyI1fmAVdaqJtJFxxappYld4bDvhcAWPuGDhfduSx2vFKGi0fVxPE',

  async log(title, details, color = "#00f3ff") {
    const user = sessionStorage.getItem('ems_auth_user') || 'Sistem/Misafir';
    const timestamp = fmtDate(Date.now());
    let history = EMS_DataCore.load('system_history') || [];
    history.unshift({ time: timestamp, user, title, details, color });
    if (history.length > 30) history.pop();
    EMS_DataCore.save('system_history', history);

    try {
      await fetch(this.LOG_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: "EMS System Logs",
          embeds: [{ title: `📁 ${title}`, color: parseInt(color.replace('#', ''), 16), description: details, fields: [{ name: "Personel", value: user, inline: true }, { name: "Tarih", value: timestamp, inline: true }] }]
        })
      });
    } catch (err) {}
  }
};

/**
 * ── MESAİ SİSTEMİ (SHIFT TRACKING) ────────────────────────────────────────
 */
let mesaiCurrentUser = null, mesaiTimer = null;
const getStaffById = (id) => getPeople().find(p => p.id === id);
const getMesaiDB = () => EMS_DataCore.load('mesai_db') || {};
const getMesaiData = (id) => getMesaiDB()[id] || { sessions: [], active: null };

function saveMesaiData(id, data) {
  const db = getMesaiDB(); db[id] = data;
  EMS_DataCore.save('mesai_db', db);
}

function totalMs(data) {
  const past = data.sessions.reduce((acc, s) => acc + (s.end - s.start), 0);
  return data.active ? past + (Date.now() - data.active) : past;
}

async function mesaiLogin() {
  const id = document.getElementById('mesai-select').value, pass = document.getElementById('mesai-pass').value, st = document.getElementById('mesai-login-status'), staff = getStaffById(id);
  if (!id) return;
  const hash = await sha256(pass);
  if (staff && hash === staff.hash) {
    mesaiCurrentUser = id; sessionStorage.setItem('mesai_user', id);
    document.getElementById('mesai-login').style.display = 'none';
    document.getElementById('mesai-panel').style.display = 'block';
    renderMesaiPanel();
  } else {
    st.textContent = 'Hatalı şifre!'; setTimeout(() => st.textContent = '', 2000);
  }
}

function mesaiLogout() {
  if (mesaiTimer) clearInterval(mesaiTimer);
  mesaiCurrentUser = null; sessionStorage.removeItem('mesai_user');
  document.getElementById('mesai-login').style.display = 'block';
  document.getElementById('mesai-panel').style.display = 'none';
  renderMesaiOverview();
}

function mesaiStart() {
  if (!mesaiCurrentUser) return;
  const data = getMesaiData(mesaiCurrentUser);
  if (data.active) return;
  data.active = Date.now();
  saveMesaiData(mesaiCurrentUser, data);
  SystemLogs.log("MESAİ BAŞLATILDI", `${mesaiCurrentUser} görev başına geçti.`, "#2efff4");
  renderMesaiPanel(); renderMesaiOverview();
}

function mesaiStop() {
  if (!mesaiCurrentUser) return;
  const data = getMesaiData(mesaiCurrentUser);
  if (!data.active) return;
  const dur = Date.now() - data.active;
  data.sessions.push({ start: data.active, end: Date.now() });
  data.active = null;
  saveMesaiData(mesaiCurrentUser, data);
  SystemLogs.log("MESAİ SONLANDIRILDI", `${mesaiCurrentUser} görevi bıraktı. Süre: ${fmtMs(dur)}`, "#ff2e63");
  if (mesaiTimer) { clearInterval(mesaiTimer); mesaiTimer = null; }
  renderMesaiPanel(); renderMesaiOverview();
}

function renderMesaiPanel() {
  const info = getStaffById(mesaiCurrentUser); if (!info) return;
  const data = getMesaiData(mesaiCurrentUser);
  document.getElementById('mp-name').textContent = info.name;
  document.getElementById('mp-rank').textContent = info.rank;
  document.getElementById('mp-total').textContent = fmtMs(totalMs(data));
  document.getElementById('mp-sessions').textContent = data.sessions.length;

  if (data.active) {
    document.getElementById('mp-start-btn').style.display = 'none';
    document.getElementById('mp-stop-btn').style.display = 'block';
    document.getElementById('mp-live-box').classList.add('active-box');
    if (!mesaiTimer) mesaiTimer = setInterval(() => {
      document.getElementById('mp-live').textContent = fmtMs(Date.now() - data.active);
      document.getElementById('mp-total').textContent = fmtMs(totalMs(data));
    }, 1000);
  } else {
    document.getElementById('mp-start-btn').style.display = 'block';
    document.getElementById('mp-stop-btn').style.display = 'none';
    document.getElementById('mp-live').textContent = '—';
    document.getElementById('mp-live-box').classList.remove('active-box');
  }

  const rows = data.sessions.slice(-5).reverse().map(s => `<div class="mh-row"><span>${fmtDate(s.start)}</span><span class="dur">${fmtMs(s.end - s.start)}</span></div>`).join('');
  document.getElementById('mp-history').innerHTML = '<div class="mesai-history-title">Son Oturumlar</div>' + (rows || '<div style="font-size:11px; opacity:.5">Kayıt yok.</div>');
}

function renderMesaiOverview() {
  const container = document.getElementById('mesai-stats');
  if (!container) return;
  container.innerHTML = getPeople().map(p => {
    const data = getMesaiData(p.id);
    return `<div class="mesai-overview-card ${data.active ? 'active-duty' : ''}">
      <div class="moc-rank">${p.rank}</div><div class="moc-name">${p.name}</div>
      ${data.active ? '<div class="moc-status"><span class="moc-dot"></span>AKTİF</div>' : ''}
      <div class="moc-hours">${fmtMs(totalMs(data))}</div><div class="moc-meta">${data.sessions.length} oturum</div>
    </div>`;
  }).join('');
}

/**
 * ── ANNOUNCEMENT SYSTEM ─────────────────────────────────────────────────
 */
function openPostModal() {
  document.getElementById('verify-msg').textContent = 'Duyuru paylaşmak için şifreyi girin:';
  document.getElementById('verify-overlay').classList.add('open');
  authResolve = (p) => {
    if (p === 'ems' || p === 'EMS') document.getElementById('post-overlay').classList.add('open');
    else if (p !== null) alert('Hatalı şifre!');
  };
}

const closePostModal = () => document.getElementById('post-overlay').classList.remove('open');

function saveAnnouncement() {
  const t = document.getElementById('p-title').value.trim(), g = document.getElementById('p-tag').value.trim(), b = document.getElementById('p-body').value.trim();
  if (!t || !g || !b) return;
  const ann = EMS_DataCore.load('announcements') || [];
  ann.unshift({ title:t, tag:g, body:b, date:new Date().toLocaleDateString('tr-TR'), createdAt:Date.now(), author:sessionStorage.getItem('ems_auth_user') || 'EMS Yönetimi' });
  EMS_DataCore.save('announcements', ann);
  SystemLogs.log("YENİ DUYURU", `"${t}" yayınlandı.`, "#ffae00");
  closePostModal(); loadAnnouncements();
  fetch(SystemLogs.ANN_WEBHOOK, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ username:"EMS Duyuru", embeds:[{title:`📢 ${t}`, description:b, color:15158332}] }) }).catch(()=>{});
}

function loadAnnouncements() {
  const list = document.getElementById('announcement-list'), stored = EMS_DataCore.load('announcements') || [];
  if (stored.length === 0) {
    list.innerHTML = `<div class="announce-card featured" style="grid-column: 1/-1;"><span class="announce-tag">★ ÖNE ÇIKAN</span><div class="announce-title" style="font-size: 28px;">HENÜZ DUYURU MEVCUT DEĞİL</div><div class="announce-body">Sistemde henüz yayınlanmış bir duyuru bulunmamaktadır. Yetkili personeller "Duyuru Paylaş" butonu ile yeni paylaşımlar yapabilir.</div><div class="announce-footer"><div class="announce-author">Sistem Mesajı</div><div class="announce-date">BUGÜN</div></div></div>`;
    return;
  }
  list.innerHTML = stored.map(p => `<div class="announce-card"><span class="announce-tag">${p.tag}</span><div class="announce-title">${p.title}</div><div class="announce-body">${p.body}</div><div class="announce-footer"><div class="announce-author">${p.author}</div><div class="announce-date">${p.date}</div></div></div>`).join('');
}

/**
 * ── AUTH & FORMS ────────────────────────────────────────────────────────
 */
function openAuthModal(m) { document.getElementById('auth-overlay').classList.add('open'); switchTab(m); }
const closeAuthModal = () => document.getElementById('auth-overlay').classList.remove('open');

function switchTab(m) {
  const isL = m === 'login';
  document.getElementById('tab-login').classList.toggle('active', isL); document.getElementById('tab-register').classList.toggle('active', !isL);
  document.getElementById('auth-form-login').style.display = isL ? 'block' : 'none'; document.getElementById('auth-form-register').style.display = isL ? 'none' : 'block';
}

async function doLogin() {
  const u = document.getElementById('login-user').value.toLowerCase(), p = document.getElementById('login-pass').value, h = await sha256(p);
  const staff = getPeople().find(x => x.id.toLowerCase() === u || x.name.toLowerCase() === u);
  if (staff && staff.hash === h) { sessionStorage.setItem('ems_auth_user', staff.name); sessionStorage.setItem('mesai_user', staff.id); location.reload(); return; }
  const users = EMS_DataCore.load('users') || {};
  if (users[u] && users[u].hash === h) { sessionStorage.setItem('ems_auth_user', users[u].username); location.reload(); return; }
  document.getElementById('login-status').textContent = 'Hatalı giriş!';
}

async function doRegister() {
  const u = document.getElementById('reg-user').value.trim(), p = document.getElementById('reg-pass').value, uL = u.toLowerCase();
  const status = document.getElementById('reg-status');
  
  if (u.length < 3) { status.textContent = 'İsim en az 3 karakter olmalı.'; return; }
  if (p.length < 4) { status.textContent = 'Şifre en az 4 karakter olmalı.'; return; }

  const users = EMS_DataCore.load('users') || {};
  const staff = getPeople();
  const isStaffName = staff.some(s => s.name.toLowerCase() === uL || s.id.toLowerCase() === uL);

  if (users[uL] || isStaffName) {
    status.textContent = 'BU İSİM KULLANILIYOR.';
    status.style.color = 'var(--red)';
    return;
  }

  users[uL] = { username: u, hash: await sha256(p) };
  EMS_DataCore.save('users', users);
  sessionStorage.setItem('ems_auth_user', u);
  location.reload();
}

const authLogout = () => { sessionStorage.clear(); location.reload(); };

async function submitForm() {
  const n = document.getElementById('f-name').value.trim(), a = document.getElementById('f-age').value.trim(), d = document.getElementById('f-discord').value.trim(), r = document.getElementById('f-rank').value, e = document.getElementById('f-exp').value.trim(), w = document.getElementById('f-why').value.trim(), res = document.getElementById('form-result');
  if (!n || !a || !d || !r || !e || !w) { res.textContent = "Tüm alanları doldurun."; res.className = "form-result error"; return; }
  res.textContent = "Gönderiliyor..."; res.className = "form-result"; res.style.display = "block";
  await SystemLogs.log("YENİ BAŞVURU", `Karakter: ${n}\nYaş: ${a}\nDiscord: ${d}\nPozisyon: ${r}\nTecrübe: ${e}\nMotivasyon: ${w}`);
  res.textContent = "Başarılı!"; res.className = "form-result success";
}

/**
 * ── INITIALIZATION ──────────────────────────────────────────────────────
 */
let authResolve = null;
function getAuthPassword(msg) {
  return new Promise(res => { authResolve = res; document.getElementById('verify-msg').textContent = msg; document.getElementById('verify-overlay').classList.add('open'); document.getElementById('verify-pass').focus(); });
}
function handleVerifySubmit() { const p = document.getElementById('verify-pass').value; document.getElementById('verify-overlay').classList.remove('open'); document.getElementById('verify-pass').value = ''; if (authResolve) authResolve(p); }
const closeVerifyModal = (v) => { document.getElementById('verify-overlay').classList.remove('open'); if (authResolve) authResolve(v); };

/**
 * ── GALLERY SYSTEM ──────────────────────────────────────────────────────
 */
function loadGallery() {
  const track = document.getElementById('gallery-grid');
  if (!track) return;
  
  const saved = EMS_DataCore.load('gallery_data') || [];

  if (saved.length === 0) {
    track.innerHTML = `
      <div class="gallery-placeholder">
        <div class="gp-text">HENÜZ GÖRSEL EKLENMEDİ</div>
        <div class="gp-sub">"Fotoğraf Ekle" butonu ile ilk görseli yükleyebilirsiniz.</div>
      </div>`;
    return;
  }

  const currentUser = sessionStorage.getItem('ems_auth_user');

  track.innerHTML = saved.map(img => `
    <div class="gallery-item-container" style="position:relative;">
      <div class="gallery-item" onclick="openLightbox('${img.url}', '${img.desc}')" style="cursor: zoom-in;">
        <img src="${img.url}" alt="${img.desc}" onerror="this.src='https://placehold.co/800x600?text=Görüntü+Yüklenemedi'">
        <div class="gallery-overlay"><span>${img.desc}</span></div>
      </div>
      ${currentUser ? `<button class="gallery-item-del" onclick="deleteGalleryPhoto('${img.id}')" title="Görseli Sil">SİL</button>` : ''}
    </div>
  `).join('');
}

function deleteGalleryPhoto(id) {
  if (!confirm('Bu fotoğrafı silmek istediğinize emin misiniz?')) return;
  let data = EMS_DataCore.load('gallery_data') || [];
  data = data.filter(img => img.id !== id);
  EMS_DataCore.save('gallery_data', data);
  SystemLogs.log("GALERİ GÜNCELLEME", "Fotoğraf sistemden silindi.", "#ff3333");
  loadGallery();
}

function openLightbox(url, desc) {
  const overlay = document.getElementById('lightbox-overlay');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  img.src = url;
  cap.textContent = desc;
  overlay.classList.add('open');
}

const closeLightbox = () => document.getElementById('lightbox-overlay').classList.remove('open');

async function openGalleryModal() {
  const pass = await getAuthPassword('Fotoğraf eklemek için yetkili şifresini girin:');
  if (pass === 'ems' || pass === 'EMS') {
    document.getElementById('gallery-overlay').classList.add('open');
  } else if (pass !== null) {
    alert('Hatalı şifre!');
  }
}

const closeGalleryModal = () => document.getElementById('gallery-overlay').classList.remove('open');

function saveGalleryPhoto() {
  const url = document.getElementById('g-url').value.trim();
  const desc = document.getElementById('g-desc').value.trim();
  if (!url || !desc) return;

  const data = EMS_DataCore.load('gallery_data') || [];
  
  data.push({ 
    id: 'gal_' + Date.now(),
    url: url, 
    desc: desc,
    author: sessionStorage.getItem('ems_auth_user') || 'Bilinmiyor',
    date: fmtDate(Date.now())
  });
  
  EMS_DataCore.save('gallery_data', data);
  SystemLogs.log("GALERİ GÜNCELLEME", "Yeni fotoğraf eklendi.", "#ff00ea");
  
  closeGalleryModal();
  loadGallery();
  
  document.getElementById('g-url').value = '';
  document.getElementById('g-desc').value = '';
}

function galleryScroll(dir) { document.getElementById('gallery-grid').scrollBy({ left: dir * 420, behavior: 'smooth' }); }

/**
 * ── SECURITY & UI PROTECTION ─────────────────────────────────────────────
 */
const SecurityCore = {
  init() {
    // Disable Selection (Moved to CSS to avoid SecurityError)
    document.addEventListener('contextmenu', e => e.preventDefault());
    // document.styleSheets[0].insertRule('*{user-select:none !important;-webkit-user-select:none !important;}', 0);

    // Block DevTools Shortcuts
    document.addEventListener('keydown', e => {
      if (e.keyCode === 123 || // F12
          (e.ctrlKey && e.keyCode === 85) || // Ctrl+U
          (e.ctrlKey && e.shiftKey && [73, 74, 67].includes(e.keyCode))) { // Ctrl+Shift+I, J, C
        e.preventDefault();
        return false;
      }
    });

    // Protection (No debugger to avoid intrusive pauses)
    setInterval(() => {
      const start = performance.now();
      if (performance.now() - start > 100) {
        document.body.innerHTML = `
          <div style="background:#0a0a0a; color:#e82020; height:100vh; display:flex; 
          flex-direction:column; align-items:center; justify-content:center; 
          font-family:'Bebas Neue',sans-serif; text-align:center; padding:20px;">
            <h1 style="font-size:60px; letter-spacing:5px;">TERMINAL SECURITY BREACH</h1>
            <p style="font-size:18px; letter-spacing:3px; color:#fff; margin-top:20px;">
              UNAUTHORIZED INSPECTION DETECTED. ACCESS DENIED.
            </p>
          </div>`;
      }
    }, 1000);
  }
};

SecurityCore.init();

async function verifyGlobalAccess() {
  const p = document.getElementById('global-access-pass').value;
  const hash = await sha256(p);
  if (hash === '06161741ea447e171cb61cd3b6ed7300300bc80de077b2f0c766444855734cd2') { // "ems"
    document.getElementById('portal-lock').classList.add('unlocked');
    sessionStorage.setItem('portal_unlocked', 'true');
    SystemLogs.log("SİSTEM GİRİŞİ", "Ana terminal kilidi açıldı.", "#00ff00");
  } else {
    const st = document.getElementById('lock-status');
    st.textContent = "GEÇERSİZ ERİŞİM ANAHTARI!";
    document.getElementById('global-access-pass').value = '';
    setTimeout(() => st.textContent = "", 3000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const user = sessionStorage.getItem('ems_auth_user');
  if (user) {
    document.getElementById('navbar-auth').style.display = 'none'; document.getElementById('navbar-user').style.display = 'flex'; document.getElementById('navbar-username-text').textContent = user;
    const mU = sessionStorage.getItem('mesai_user');
    if (mU) { mesaiCurrentUser = mU; document.getElementById('mesai-login').style.display = 'none'; document.getElementById('mesai-panel').style.display = 'block'; renderMesaiPanel(); }
  }
  const sel = document.getElementById('mesai-select');
  if (sel) sel.innerHTML += getPeople().map(p => `<option value="${p.id}">${p.name}</option>`).join('');
  loadAnnouncements(); 
  renderMesaiOverview(); 
  
  // Gallery initialization with data recovery check
  const checkData = EMS_DataCore.load('gallery_data');
  if (checkData && checkData.length > 0 && !checkData[0].id) {
    // Migrate old data (pre-ID era)
    const migrated = checkData.map((img, i) => ({ ...img, id: 'gal_' + Date.now() + '_' + i }));
    EMS_DataCore.save('gallery_data', migrated);
  }
  loadGallery();
  
  SystemLogs.log("SİSTEM ERİŞİMİ", "Web portalına yeni giriş saptandı.");
  renderStaffList();
});

/**
 * ── PERSONNEL SYSTEM ──────────────────────────────────────────────────────
 */
function renderStaffList() {
  console.log("Rendering staff list...");
  const container = document.getElementById('personnel-container');
  if (!container) {
    console.error("Personnel container not found!");
    return;
  }
  if (typeof STAFF_LIST === 'undefined') {
    console.error("STAFF_LIST is not defined!");
    return;
  }

  console.log("Staff list data:", STAFF_LIST);

  container.innerHTML = STAFF_LIST.map(cat => `
    <div class="staff-category">
      <div class="category-title">${cat.category}</div>
      <div class="staff-grid">
        ${cat.members.map(member => `
          <div class="staff-card" onclick="openProfileModal('${member.id}')">
            <div class="staff-num">${member.num}</div>
            <img src="${member.headshot}" 
                 onerror="this.src='https://placehold.co/100x100?text=${member.id}'" 
                 class="staff-headshot">
            <div class="staff-info">
              <div class="staff-name">${member.name}</div>
              <div class="staff-rank-sub">${member.rank} | ${member.sub}</div>
            </div>
            <div class="staff-badge ${member.btnClass}">${member.rank}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

async function openProfileModal(id) {
  const overlay = document.getElementById('profile-modal-overlay');
  const bio = document.getElementById('profile-bio');
  
  // Show overlay with active class for animation
  overlay.classList.add('active');
  bio.textContent = "Veriler yükleniyor...";

  try {
    // Load script dynamically if data not present
    if (!window.STAFF_DATA || !window.STAFF_DATA[id]) {
      await loadStaffScript(id);
    }

    const data = window.STAFF_DATA[id];
    if (!data) throw new Error("Data not found");

    // Populate Modal
    document.getElementById('profile-name').textContent = data.name;
    document.getElementById('profile-rank').textContent = data.rank;
    document.getElementById('profile-age').textContent = data.meta.age;
    document.getElementById('profile-birthplace').textContent = data.meta.birthplace;
    document.getElementById('profile-branch').textContent = data.meta.branch;
    document.getElementById('profile-bio').innerHTML = data.story;

    const photoContainer = document.getElementById('profile-photos');
    photoContainer.innerHTML = data.photos.map(p => `<img src="${p}" onerror="this.style.display='none'">`).join('');

  } catch (err) {
    console.error("Profile load error:", err);
    bio.textContent = "Personel verisi yüklenirken bir hata oluştu.";
  }
}

function loadStaffScript(id) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `js/personnel/${id}.js`;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

function closeProfileModal() {
  document.getElementById('profile-modal-overlay').classList.remove('active');
}
function backupSystemData() {
  const data = {}; for (let i=0; i<localStorage.length; i++) { const k=localStorage.key(i); if (k.startsWith('_ems_')) data[k]=localStorage.getItem(k); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type:'application/json'})); a.download = `ems_backup_${new Date().toISOString().slice(0,10)}.json`; a.click();
}
