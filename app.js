// ================================================================ version
// Page versions (this file is read from the Ammorack Drive folder on every load):
// 1.0  first page, inside the script
// 1.1  board background blue #1F5A9E
// 1.2  version label in the top bar
// 1.3  ⋯ menu with archived cards (RESTORE); cards moved into a Waiting list get the Waiting label
// 1.4  phone: Trello-style columns (80% wide, next one peeks), short top bar with search behind 🔍, zoom button
// 1.5  SAVED, page version and ⋯ pushed to the right edge of the top bar
// 1.6  live updates: checks the Sheet every 10 s and when the page comes back into view; more space between columns on the phone;
//      add card: type and press Enter (works with the phone keyboard), the box stays open for the next card;
//      refresh is invisible: no redraw when nothing changed, scroll positions kept, changed cards flash softly once
// 1.7  the page remembers where you are (page, open card or part, scroll) on each device;
//      if the phone reloads the page, it opens again at the same place, not on the board
// 1.8  Components: one card per model with its versions inside (Models tab), pictures on the cards
//      (ADD PICTURE from the phone or computer, LINK from a web address); the page shrinks every picture first
// 1.8.1 picture errors name the card
// 1.9  column ⋯ menu: RENAME, MOVE LEFT, MOVE RIGHT (Board and Components); drag a column by its header on the computer
// 1.9.1 click (or tap) a column name to rename it, as in Trello
// 1.9.2 the script gets waiting pictures in one run (with the weserv.nl fallback); status in the Models tab
// 1.10 column names show as typed (no capitals). Drag cards between columns on Board and Components; on the phone hold a card, then drag
// 1.10.1 column ⋯ menu: DELETE (a list's cards go to Archived cards; a Components column must be empty)
// 1.11 Batch 1: card ⋯ menu (MOVE, COPY, ARCHIVE; right-click on the computer), mark complete, due colours, list menu (add at top, sort,
//      move all, copy list, archive all, archive list), Archived panel with CARDS / LISTS, RESTORE and DELETE, UNDO, keyboard shortcuts,
//      Components: delete a card, delete or move a version. Needs Code.gs 29 Nov 2026 12:30 for DELETE and archived lists
// 1.12 Batch 3: FILTER bar (labels, due, open checklist), email cards from the Gmail label Job (✉ on the card), repeating cards (REPEAT, ↻),
//      phone + key for a new Inbox card. Needs Code.gs 29 Nov 2026 13:10 and a one-time run of setupTriggers
// 1.13 Batch 2 + A–Z: column ⋯ SORT CARDS A–Z NOW / ALWAYS; top ⋯ SORT COLUMNS A–Z NOW / ALWAYS (Settings tab); templates; several checklists with
// 1.14 Card window like Trello: big window in the middle (full screen on the phone), list key at the top, + ADD / DATES / CHECKLIST / ATTACHMENT keys,
//      labels and due date only when set, start/due/time/repeat/reminder in the DATES box, comments and activity on the right (SHOW DETAILS), cover key 🖼.
// 1.14.1 CARTS: click a column name to rename it (Settings cartname_<supplier>; the lines keep their supplier).
// 1.14.2 CARTS: shop colour bar on top of each column (Mouser blue, Farnell green, RS dark red, others neutral).
// 1.15 Link chips like Trello: shop icon + page name for links in descriptions, checklists, comments, attachments; cart lines show icon + full
//      product name (description) with the stock number and note below. New links get their page title from Code.gs linkTitle (Code.gs 13:45).
// 1.16 CARTS: + ADD ITEM in each column (paste a shop link or type a part number, qty, note); line ⋯ EDIT NAME / NOTE, MOVE TO SHOP, DELETE (undo).
//      Needs Code.gs 13:55 (updateCart).
// 1.16.1 CARTS: double-click a quantity (tap on the phone) to type it; 0 deletes the line.
// 1.16.2 CARTS: lines with a link but no name get the page name automatically (once per page load); Code.gs 20:15 linkTitle has 2 fallbacks.
// 1.16.3 Board, Components and Carts keep each column's scroll when they redraw (the Carts list jumped after − / + / a typed quantity).
// 1.17 Board cards like Trello: the circle shows only on hover (always when complete), complete = green tick + dim title,
//      archive icon at the right of a complete card on hover (always on touch screens). Green is the one colour-rule exception.
// 1.18 CARTS: all columns the same width, drag columns (header) and lines (between columns), column ⋯ RENAME / MOVE / DELETE (empty only),
//      + ADD COLUMN. Column order in Settings cart_cols.
//      progress, drag order, MAKE CARD; attachments (Drive "Ammorack Files", links), cover; start date, due time, reminder email;
//      comments EDIT / DELETE; **bold** and - lists; card Activity. Needs Code.gs 29 Nov 2026 14:30 and setupTriggers run again
// 1.18.1 PHONE: a drag can no longer get stuck. The page waits to redraw until the drag ends (a redraw removed the dragged card,
//   so the phone never told the page that the finger was lifted). A left-over drag is cleared by the next touch.
//   A save with no answer from Google for 30 s shows an error and reloads, so SAVING… cannot stay forever.
// 1.18.2 A new card (or any change) no longer disappears until the next refresh: a reload that was already on its way
//   when you made the change is thrown away, and the page reads again after the save.
// 1.19 LABELS editor (top ⋯ menu > Labels, or EDIT LABELS in a card's label box): up to 9 labels, name and colour for each,
//   drag ⠿ to change the number key. Stored in Settings key "labels" (JSON). A new name changes that label on every card.
//   The "auto" label (first: Waiting) is added by Waiting lists. Point-at-a-card keys are now ONLY 1-9 (no Space, C, D, M, N, < >).
// 1.19.1 CLICKS: a click with a small hand movement (under 10 px) no longer starts a drag and loses the click (cards did not open,
//   ticks did nothing). A double-click counts as one click for tick, archive, labels, opening a card and closing the window
//   (before, the 2nd click undid the tick, or closed the card window at once). A reload now waits until all saves are written.
// 1.20 FASTER START: the last board is kept on this device and shows at once; new data comes in the background.
//   With Code.gs 04:10 the page code (app.js) is also kept on the device. ⋯ menu shows the load times.
// 1.21 PHONE LAYOUT like Trello's phone app: one-line top bar (BOARD ▾ opens the pages), one column in the middle that
//   snaps on a swipe, round ticks always shown, labels as colour bars (tap a bar: names on/off), "+ Add card" link.
//   Also: a left-over floating card (drag ghost) is removed on the next touch, every redraw and after each drop.
// 1.21.1 PHONE LOOK BACK TO THE COMPUTER LOOK (Michele 11:29): label names in the chips, computer colours and card style,
//   dark text on the chips as before 1.19, the four tabs again. Kept: round tick always shown on the phone, the drag-ghost clean-up, BOARD ▾ code (button not shown).
// 1.22 PHONE ZOOM (option A, Michele 11:33): a column is 72% of the screen, in the middle, card text 14 px as on the computer.
// 1.23 FOR THE APP (PWA) AND LESS GLITCHES: new data from Google is put on the screen only when you have not touched or
//   scrolled for 2.5 s, and the board is not redrawn at all when nothing visible changed. ?view=carts and ?new=1 in the
//   address (app shortcuts) open that page or a new card in Inbox. Works the same in the Apps Script page and in the app.
// 1.23.1 PHONE: the page can no longer be pinched wider than the screen (the closed side panel showed on the right). Index.html change.
// 1.24 FASTER UPDATES BETWEEN DEVICES: the page checks every 4 s (was 10 s), also when the window gets the focus;
//      a failed check no longer stops the checks (before, one lost call on the phone stopped them until a reload).
//      With Code.gs 30 Nov 15:40, getStamp also changes at once on every save from any device.
// 1.25 CARD WINDOW (option A, OK 1 Dec 03:31): the Labels row is always there with every label; tap = on or off
//      (off = faded colour); ✎ = label editor. Keys: + ADD ▾ (DATES, CHECKLIST) and 📎 ATTACHMENT. A label change only
//      redraws the label row, so the window no longer jumps (before, the first label added a row above the description).
// 1.26 ARCHIVE KEY in the card window top bar, between 🖼 and ⋯ (away from ×, Michele 3 Dec 14:11). One tap archives the
//      card and closes the window; the "Card archived." message has UNDO. Board cards only.
// 1.27 SHARP CARD COVERS: the cover copy is 1600 px on its longest side (was 640 px, blocky in the card window on a sharp
//      screen). Old 640 px covers are made again the first time the card is opened, when the card has one picture attached.
// 1.35 CART NAMES (23 Dec): Mouser refuses programs that read its pages, so Mouser links never got a name. They now get it
//      from Mouser's Search API (MOUSER KEY button under + ADD ITEM, once). Links like /ProductDetail/587-… are understood,
//      and two unknown links of the same shop are no longer added together as one line.
// 1.33 NO JUMPS (16 Dec): an action on an open card (label, move, tick, …) or new data from Google redraws the card
//      window and the board; both now stay exactly where they were (Chrome's scroll anchoring off, scroll put back
//      after the phone lays the page out). Before, the window could move after each action on the phone.
// 1.32 PHONE UPDATES (13 Dec): the phone app was still running an old page (label SAVED without a time = before 1.28,
//      whose open add-card box stopped all checks). Now a new version is fetched straight from GitHub (no old copy
//      from the browser cache), looked for when the app comes back into view and every 10 min, and the open page
//      reloads itself to it. Watchdog: a board not checked for 90 s while in view is checked at once.
// 1.31 TEXT EDITOR (mockup 2 picked 12 Dec 18:48): the description is edited in a real editor (bold, italic, underline,
//      red/green/blue/normal colour, bullet list, clear) with the toolbar on the Description line. Line dots of 1.30 removed.
// 1.30 DESCRIPTION FORMATTING (option B OK 12 Dec 18:38): B / red / green / blue / ✕ keys next to Description while
//      editing (select text, tap; same again takes it off; Ctrl/⌘ B). In the normal view each line has three colour dots:
//      one tap colours the whole line, tap again clears. Stored as plain text: **bold**, [red]…[/red], [green]…, [blue]….
// 1.29 CARD WINDOW (12 Dec): the description editor fills the window and grows with the text (no scrolling inside the
//      box); comments and activity newest first also within the same minute.
// 1.28 TRUSTED SYNC (OK 8 Dec 15:15): the checks for new data no longer stop while the add-card box is open (an open box
//      could keep a phone on an old board for a day). A change counts as seen only when the new board has arrived,
//      one read at a time with a time limit, so a lost or late answer cannot leave or bring back an old board.
//      Writes go through an outbox kept on the device: with no signal they wait and go out by themselves, also after
//      the app was closed, and a new card is never sent twice. State label: SAVING n… / NOT SAVED · n / CHECKING… /
//      SAVED hh:mm / OFFLINE / ERROR, all grey; tap = try now. Adding a card whose title is already on the board asks first.
const PAGE_VERSION = '1.35', PAGE_DATE = '23 Dec 2026 00:40';

// ================================================================ server link
// On Google: google.script.run. In a local test page: window.FAKE_API.
const RUN = (fn, ...args) => new Promise((ok, fail) => {
  if (window.google && google.script && google.script.run) {
    google.script.run.withSuccessHandler(ok).withFailureHandler(fail)[fn](...args);
  } else if (window.FAKE_API) {
    setTimeout(() => { try { ok(window.FAKE_API(fn, ...args)); } catch (e) { fail(e); } }, 60);
  } else fail(new Error('No server'));
});
// the same, but it gives up after ms (the phone can lose a call when it sleeps; a late answer is ignored)
const RUNT = (ms, fn, ...args) => new Promise((ok, fail) => {
  let done = false; const t = setTimeout(() => { if (!done) { done = true; fail(new Error('no answer from Google')); } }, ms);
  RUN(fn, ...args).then(r => { if (!done) { done = true; clearTimeout(t); ok(r); } }, e => { if (!done) { done = true; clearTimeout(t); fail(e); } });
});
// ---- writes (page 1.28): an outbox on this device. Writes go one after another, in the order they were made.
// A write that fails because there is no signal (or Google does not answer) stays in the outbox, also when the app
// is closed, and goes out again by itself. A new card, item, comment… is sent again only after a check that Google
// does not have it already (the first try can arrive late), so a retry cannot make a second copy.
// A write that Google refuses (an error in Code.gs) is not tried again: you get a message and the board reloads.
const OUT_KEY = 'ammo-out';
let outbox = [], pending = 0, outBusy = false, outWait = false, outT = null, outDelay = 0;
let edits = 0;   // counts every change made on this page; a reload that started before a change must not overwrite it
let loadAfterSave = false;
// calls that make a new row with an id made on this page: where to find that id
const ADD_ID = { addCard: a => a[0].card_id, addItem: a => a[0].item_id, addComment: a => a[0].comment_id, addActivity: a => a[0].act_id,
  addList: a => a[0].list_id, addCategory: a => a[0].category_id, addModel: a => a[0].model_id, addPart: a => a[0].part_id,
  addToCart: a => a[0].line_id, addAttachment: a => a[0].att_id };
// calls that are never sent twice (files and pictures: big, and Google makes the id)
const NO_RETRY = { uploadFile: 1, saveCover: 1, savePicture: 1, removePicture: 1, fetchPicture: 1, importPictures: 1 };
const netErr = e => !navigator.onLine || e instanceof TypeError ||
  /network|failed to fetch|load failed|HTTP 0|no answer from Google|timed? ?out|connection|Google answered 5\d\d/i.test(String(e && e.message || e));
function keepOut(){
  try { localStorage.setItem(OUT_KEY, JSON.stringify(outbox.filter(j => !NO_RETRY[j.fn]).map(j => ({ fn: j.fn, args: j.args, tries: j.tries })))); } catch (_) {}
}
function save(fn, ...args){
  edits++;
  return new Promise(ok => {
    outbox.push({ fn, args, tries: 0, ok });
    pending = outbox.length; keepOut(); setState(); sendOut();
  });
}
function sendOut(){
  if (outBusy || outWait || !outbox.length) return;
  outBusy = true;
  const j = outbox[0];
  // a retried new row: ask Google first if it already has it
  const id = j.tries > 0 && ADD_ID[j.fn] ? (() => { try { return ADD_ID[j.fn](j.args); } catch (_) { return ''; } })() : '';
  const check = id ? RUNT(60000, 'getData').then(d => JSON.stringify(d).indexOf(JSON.stringify(String(id))) >= 0) : Promise.resolve(false);
  check.then(there => there ? null : RUNT(30000, j.fn, ...j.args).then(r => ({ r })))
    .then(res => {
      outbox.shift(); outDelay = 0; pending = outbox.length; keepOut();
      if (j.ok) j.ok(res ? res.r : undefined);
      done();
    }, e => {
      if (netErr(e) && !NO_RETRY[j.fn]) {
        // no signal or no answer: keep it, try again later (5 s, 10 s, 20 s … at most every minute)
        j.tries++; keepOut();
        outDelay = Math.min(60000, outDelay ? outDelay * 2 : 5000);
        if (/no answer from Google/.test(String(e && e.message || e))) outDelay = Math.max(outDelay, 40000);   // it may still arrive
        outWait = true; clearTimeout(outT); outT = setTimeout(() => { outWait = false; sendOut(); }, outDelay);
        outBusy = false; setState(); return;
      }
      outbox.shift(); pending = outbox.length; keepOut();
      toast('Not saved: ' + String(e && e.message || e).replace(/^Error: /, '') + '. Reloading.');
      if (j.ok) j.ok(undefined);
      loadAfterSave = true; done();
    });
  function done(){
    outBusy = false; setState();
    if (outbox.length) sendOut();
    else if (loadAfterSave) { loadAfterSave = false; load(); }
  }
}
// try the outbox now (signal back, app back in view, tap on the state label)
function retryOut(){ if (!outWait) return; clearTimeout(outT); outWait = false; outDelay = 0; sendOut(); }
window.addEventListener('online', retryOut);
// writes left from the last time (no signal when the app was closed): send them now
try { const o = JSON.parse(localStorage.getItem(OUT_KEY) || '[]');
  if (Array.isArray(o) && o.length) { o.forEach(j => outbox.push({ fn: j.fn, args: j.args, tries: Math.max(1, j.tries || 0), ok: null })); pending = outbox.length; loadAfterSave = true; setTimeout(sendOut, 0); }
} catch (_) {}
// the state label at the top right: SAVING n… / NOT SAVED · n / CHECKING… / SAVED hh:mm / OFFLINE / ERROR (all grey)
let lastGood = 0, netDown = false, loadErr = false, checking = false, wantStamp = null, loadedStamp = null;
const hhmm = t => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
function setState(){
  const s = document.getElementById('state'); if (!s) return;
  let t, tip;
  if (pending && outWait) { t = `NOT SAVED · ${pending}`; tip = 'No signal. The changes are kept on this device and go out by themselves. Tap to try now.'; }
  else if (pending) { t = pending > 1 ? `SAVING ${pending}…` : 'SAVING…'; tip = 'Changes on the way to Google'; }
  else if (loadErr) { t = 'ERROR'; tip = 'The board could not be read. Tap to try again.'; }
  else if (netDown) { t = 'OFFLINE'; tip = lastGood ? 'Board last checked at ' + hhmm(lastGood) + '. Tap to try again.' : 'Tap to try again.'; }
  else if (checking || !lastGood) { t = 'CHECKING…'; tip = 'Getting the newest board from Google'; }
  else { t = 'SAVED ' + hhmm(lastGood); tip = 'All changes are in the Sheet. Board checked with Google at ' + hhmm(lastGood) + '. Tap to check now.'; }
  s.classList.toggle('err', t === 'ERROR');
  if (s.textContent !== t) s.textContent = t;
  s.title = tip;
}
// load times, shown at the bottom of the ⋯ menu (seconds since the page frame started)
function showTimes(){
  const T = window.AMMO_T || {}, el = document.getElementById('m-time'); if (!el) return;
  const sec = ms => ms == null ? '–' : (ms / 1000).toFixed(1) + ' s';
  const parts = [];
  if (T.srv != null) parts.push(`Google page ${sec(T.srv)}`);
  parts.push(`code ${sec(T.jsMs)} (${T.js || '?'})`);
  if (T.board) parts.push(`board ${sec(T.boardMs)} (from device)`);
  parts.push(`new data ${sec(T.dataMs)}` + (T.dataTrip != null ? ` (${sec(T.dataTrip)} call${T.dataCached ? ', cache' : ''})` : ''));
  el.textContent = `v${PAGE_VERSION} · LOAD: ` + parts.join(' · ');
  try { const h = JSON.parse(localStorage.getItem('ammo-times') || '[]'); h.push(Object.assign({ at: new Date().toISOString().slice(0, 16) }, T)); localStorage.setItem('ammo-times', JSON.stringify(h.slice(-20))); } catch (_) {}
}
function toast(t){ const el = document.getElementById('toast'); el.textContent = t; el.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => el.style.display = 'none', 4000); }

// ================================================================ helpers
const MAIL = 'https://mail.google.com/mail/?authuser=info@michelesignorini.com#search/';
let S = null, view = 'board', open = null, query = '';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const truthy = v => v === true || String(v).toUpperCase() === 'TRUE';
const short = t => /^https?:\/\//.test(t) ? t.replace(/^https?:\/\/(www\.)?/, '').split('?')[0].slice(0, 46) + '…' : t;
const labelsOf = c => String(c.labels || '').split(',').map(s => s.trim()).filter(Boolean);
const byOrder = (a, b) => Number(a.order || 0) - Number(b.order || 0);
// Trello markdown links [text](url "x") become plain urls, then urls become links
// link chips (page 1.15): shop icon + name, like Trello's link previews
const hostOf = u => (/^https?:\/\/([^\/?#]+)/i.exec(String(u || '')) || [])[1] || '';
const fav = u => { const h = hostOf(u); return h ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(h)}&sz=32` : ''; };
const chip = (u, name) => `<a class="lchip2" href="${esc(u)}" target="_blank" rel="noopener"><img src="${fav(u)}" alt="" onerror="this.style.display='none'">${esc(name || short(u))}</a>`;
function richText(s){
  const L = [];
  s = String(s || '').replace(/\[([^\]]*)\]\((https?:[^)\s]+)[^)]*\)/g, (m, a, u) => { L.push([u, a]); return '\u0001' + (L.length - 1) + '\u0002'; })
    .replace(/‌/g, '').replace(/^[ \t]*[-*] /gm, '• ');
  return esc(s).replace(/\[(red|green|blue)\]([^\n]*?)\[\/\1\]/g, '<span class="tc-$1">$2</span>').replace(/\[i\]([^\n]*?)\[\/i\]/g, '<i>$1</i>')
               .replace(/\[u\]([^\n]*?)\[\/u\]/g, '<u>$1</u>').replace(/\[\/?(?:red|green|blue|i|u)\]/g, '')
               .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/\*\*/g, '').replace(/(https?:\/\/[^\s<\u0001]+)/g, u => chip(u.replace(/&amp;/g, '&')))
               .replace(/([\w.+-]+@[\w-]+\.[\w.]+)/g, e => `<a href="${MAIL}${encodeURIComponent(e)}" target="_blank">${e}</a>`)
               .replace(/\u0001(\d+)\u0002/g, (m, i) => chip(L[i][0], L[i][1]));
}
// ---- description editor (page 1.31): a real text editor (what you see is what is saved). Still stored as plain
// text in the Sheet: **bold**, [i]…[/i], [u]…[/u], [red]…[/red], [green]…[/green], [blue]…[/blue], "- " lists.
const TCOL = ['red', 'green', 'blue'];
const THEX = { red: '#F08A80', green: '#7DD69A', blue: '#8DBBF5' };
// stored text -> editor HTML (one <div> per line; links stay as text so they can be edited)
function edHtml(text){
  return String(text || '').split('\n').map(l => {
    let h = esc(l.replace(/^([ \t]*)[-*] /, '$1• '));
    h = h.replace(/\[(red|green|blue)\]([^\n]*?)\[\/\1\]/g, (m, c, t) => `<font color="${THEX[c]}">${t}</font>`)
         .replace(/\[i\]([^\n]*?)\[\/i\]/g, '<i>$1</i>').replace(/\[u\]([^\n]*?)\[\/u\]/g, '<u>$1</u>')
         .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    return `<div>${h || '<br>'}</div>`;
  }).join('');
}
// editor HTML -> stored text
const rgbOf = c => { if (!c) return ''; const d = document.createElement('i'); d.style.color = c; document.body.appendChild(d); const r = getComputedStyle(d).color; d.remove(); return r; };
let TRGB = null;
function colName(el){
  const c = el.getAttribute && (el.getAttribute('color') || el.style.color); if (!c) return null;
  if (!TRGB) { TRGB = {}; TCOL.forEach(k => TRGB[rgbOf(THEX[k])] = k); }
  return TRGB[rgbOf(c)] || '';
}
function edText(root){
  const lines = []; let cur = [];
  const nl = () => { lines.push(cur); cur = []; };
  const walk = (n, f) => {
    if (n.nodeType === 3) { if (n.nodeValue) cur.push(Object.assign({ t: n.nodeValue.replace(/ /g, ' ') }, f)); return; }
    if (n.nodeType !== 1) return;
    const tag = n.tagName;
    if (tag === 'BR') { nl(); return; }
    const block = /^(DIV|P|LI|H\d|BLOCKQUOTE|PRE)$/.test(tag);
    if (block && cur.length) nl();
    const g = Object.assign({}, f), fw = n.style && n.style.fontWeight;
    if (tag === 'B' || tag === 'STRONG' || fw === 'bold' || Number(fw) >= 600) g.b = true;
    if (tag === 'I' || tag === 'EM' || (n.style && n.style.fontStyle === 'italic')) g.i = true;
    if (tag === 'U' || (n.style && /underline/.test(n.style.textDecoration || ''))) g.u = true;
    const cn = colName(n); if (cn !== null) g.c = cn;
    n.childNodes.forEach(k => walk(k, g));
    if (block && cur.length) nl();
  };
  root.childNodes.forEach(k => walk(k, {}));
  if (cur.length) nl();
  const out = lines.map(runs => {
    const m = [];   // merge neighbours with the same look
    runs.forEach(r => { const l = m[m.length - 1]; if (l && l.b === r.b && l.i === r.i && l.u === r.u && l.c === r.c) l.t += r.t; else m.push(Object.assign({}, r)); });
    return m.map(r => {
      if (!r.t.trim()) return r.t;
      const lead = r.t.match(/^\s*/)[0], tail = r.t.match(/\s*$/)[0]; let t = r.t.trim().replace(/\*\*/g, '*​*');
      if (r.b) t = `**${t}**`; if (r.i) t = `[i]${t}[/i]`; if (r.u) t = `[u]${t}[/u]`; if (r.c) t = `[${r.c}]${t}[/${r.c}]`;
      return lead + t + tail;
    }).join('').replace(/^([ \t]*)• /, '$1- ');
  });
  while (out.length && !out[out.length - 1].trim()) out.pop();
  return out.join('\n');
}
// toolbar keys
function fmtDesc(kind){
  const ed = $('f-desc'); if (!ed) return;
  ed.focus();
  document.execCommand('styleWithCSS', false, false);
  if (kind === 'bold' || kind === 'italic' || kind === 'underline') document.execCommand(kind);
  else if (THEX[kind]) document.execCommand('foreColor', false, THEX[kind]);
  else if (kind === 'plain') document.execCommand('foreColor', false, rgbOf('var(--fig)') || '#E8EDF2');
  else if (kind === 'clear') document.execCommand('removeFormat');
  else if (kind === 'list') {
    const sel = getSelection(); if (!sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    [...ed.childNodes].forEach(n => { if (n.nodeType === 3 && n.nodeValue.trim()) { const d = document.createElement('div'); n.replaceWith(d); d.appendChild(n); } });
    const rows = [...ed.children].filter(d => r.intersectsNode(d));
    const all = rows.length && rows.every(d => d.textContent.startsWith('• '));
    rows.forEach(d => {
      if (all) { const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT); let t, left = 2;
        while (left && (t = w.nextNode())) { const k = Math.min(left, t.nodeValue.length); t.nodeValue = t.nodeValue.slice(k); left -= k; } }
      else if (!d.textContent.startsWith('• ')) { if (d.firstChild && d.firstChild.nodeName === 'BR') d.firstChild.remove(); d.insertBefore(document.createTextNode('• '), d.firstChild); }
    });
  }
  fmtState(); fitDesc();
}
function fmtState(){
  const tb = $('fmtbar'); if (!tb) return;
  tb.querySelectorAll('[data-k=bold],[data-k=italic],[data-k=underline]').forEach(k => { let on = false; try { on = document.queryCommandState(k.dataset.k); } catch (_) {} k.classList.toggle('on', on); });
}
document.addEventListener('selectionchange', () => { if (document.activeElement && document.activeElement.id === 'f-desc') fmtState(); });
// after a save: bare web links in the text get their page title ([title](url)); fix(newText) stores it
function fillTitles(text, fix){
  const bare = [], t = String(text || '');
  t.replace(/\[[^\]]*\]\(https?:[^)\s]+[^)]*\)/g, m => ' '.repeat(m.length)).replace(/https?:\/\/[^\s)]+/g, (u, i) => { bare.push([u.replace(/[.,;:!?'"]+$/, ''), i]); return u; });
  if (!bare.length) return;
  Promise.all(bare.map(([u]) => RUN('linkTitle', u).catch(() => ''))).then(ts => {
    let out = t;
    for (let k = bare.length - 1; k >= 0; k--) { const [u, i] = bare[k], ti = String(ts[k] || '').replace(/[\[\]]/g, ''); if (ti) out = out.slice(0, i) + `[${ti}](${u})` + out.slice(i + u.length); }
    if (out !== t) fix(out);
  });
}
const refreshCard = id => { render(); if (open && open.type === 'card' && open.id === id) cardPanel(id); };
const hit = (...f) => !query || f.join(' ').toLowerCase().includes(query);
// put new HTML in a page, keeping the scroll of the page and of each column (page 1.16.3: no jump after − / + / typing)
let SOFT = false;   // true while new data from Google is drawn: then an unchanged column area is not drawn again
function setKeep(el, h){
  if (SOFT && el.__h === h) return;
  el.__h = h;
  const left = el.scrollLeft, tops = [...el.querySelectorAll('.col')].map(c => { const b = c.querySelector('.cards'); return b ? b.scrollTop : 0; });
  el.innerHTML = h;
  el.scrollLeft = left;
  const put = () => { el.scrollLeft = left; el.querySelectorAll('.col').forEach((c, i) => { const b = c.querySelector('.cards'); if (b && tops[i]) b.scrollTop = tops[i]; }); };
  put();
  // page 1.33: again after the phone has laid the new columns out, unless you scrolled meanwhile
  const t0 = lastInput; requestAnimationFrame(() => { if (lastInput === t0 && !DR) put(); });
}
function col(title, n, inner, foot, attrs){
  // Board lists and Components columns get the ⋯ menu and a draggable header
  const m = /data-(list|cat|sup)="([^"]*)"/.exec(attrs || ''), kind = m && m[1], id = m && m[2];
  const menu = kind ? `<button class="cm" data-act="colmenu" data-kind="${kind}" data-id="${id}" aria-label="Column menu">⋯</button>` : '';
  return `<div class="col" ${attrs || ''}><div class="hdr"${kind ? ' draggable="true"' : ''}>${esc(title)}<span class="n">${n}</span></div>${menu}<div class="cards">${inner}</div>${foot || ''}</div>`;
}

// ---- columns: rename and order (Board lists and Components categories)
const nameCmp = (a, b) => String(a || '').localeCompare(String(b || ''), undefined, { numeric: true, sensitivity: 'base' });
const colsKey = kind => 'sortcols_' + (kind === 'list' ? 'board' : 'parts');
const colsAlways = kind => truthy((S.settings || {})[colsKey(kind)]);
const colRows = kind => { const r = (kind === 'list' ? S.lists : S.categories).slice();
  return colsAlways(kind) ? r.sort((a, b) => nameCmp(a.name, b.name)) : r.sort(byOrder); };
function sortColsNow(kind){
  const rows = (kind === 'list' ? S.lists : S.categories).slice().sort((a, b) => nameCmp(a.name, b.name));
  rows.forEach((x, i) => x.order = i + 1); reCols(kind);
  save('setOrder', kind === 'list' ? 'Lists' : 'Categories', rows.map(x => colIdOf(kind, x)));
}
function setColsAlways(kind, on){
  (S.settings = S.settings || {})[colsKey(kind)] = on; save('setSetting', colsKey(kind), on);
  if (on) sortColsNow(kind); else reCols(kind);
}
// Components: cards of a column in A–Z order (the order is saved, so it stays when the sort is turned off)
function sortModels(catId){
  const ms = models().filter(m => m.category_id === catId).sort((a, b) => nameCmp(a.name, b.name));
  ms.forEach((x, i) => { const o = i + 1;
    if (x.virtual) { const p = S.parts.find(q => 'v:' + q.part_id === x.model_id); if (p && Number(p.order) !== o) { p.order = o; save('updatePart', p.part_id, { order: o }); } return; }
    const r = S.models.find(q => q.model_id === x.model_id); if (r && Number(r.order) !== o) { r.order = o; save('updateModel', r.model_id, { order: o }); } });
  renderParts();
}
const colIdOf = (kind, r) => kind === 'list' ? r.list_id : r.category_id;
const colRow = (kind, id) => colRows(kind).find(r => colIdOf(kind, r) === id);
const reCols = kind => kind === 'list' ? renderBoard() : renderParts();
function moveCol(kind, id, to){
  if (colsAlways(kind)) { toast('Sorted A–Z. Turn it off in ⋯ (top right) to move columns.'); return; }
  const rows = colRows(kind), from = rows.findIndex(r => colIdOf(kind, r) === id);
  if (from < 0) return;
  to = Math.max(0, Math.min(rows.length - 1, to));
  if (to === from) return;
  const [r] = rows.splice(from, 1); rows.splice(to, 0, r);
  rows.forEach((x, i) => x.order = i + 1);
  reCols(kind); saveUI();
  save('setOrder', kind === 'list' ? 'Lists' : 'Categories', rows.map(x => colIdOf(kind, x)));
}
let colMenuEl = null;
function closeColMenu(){ if (colMenuEl) { colMenuEl.remove(); colMenuEl = null; } }
// a small menu at a button (rect) or at a mouse point ({x, y}); its content can change in place (sub menus, forms)
function popMenu(html, at, data){
  closeColMenu();
  colMenuEl = document.createElement('div'); colMenuEl.className = 'cmenu';
  Object.assign(colMenuEl.dataset, data || {});
  colMenuEl.innerHTML = html;
  document.body.appendChild(colMenuEl);
  placeMenu(at);
  return colMenuEl;
}
function placeMenu(at){
  if (!colMenuEl) return;
  if (at) colMenuEl._at = at; else at = colMenuEl._at;
  const w = colMenuEl.offsetWidth, h = colMenuEl.offsetHeight;
  let x = at.right !== undefined ? at.right - w : at.x, y = at.bottom !== undefined ? at.bottom + 4 : at.y;
  x = Math.max(6, Math.min(x, innerWidth - w - 6));
  if (y + h > innerHeight - 6) y = Math.max(6, (at.top !== undefined ? at.top - h - 4 : innerHeight - h - 6));
  colMenuEl.style.left = x + 'px'; colMenuEl.style.top = y + 'px';
}
const setMenu = html => { if (colMenuEl) { colMenuEl.innerHTML = html; placeMenu(); } };
const sortItems = (kind, id) => { const r = colRow(kind, id) || {};
  return `<button data-act="colsortnow" data-kind="${kind}" data-id="${esc(id)}">SORT CARDS A–Z NOW</button><button data-act="colalways" data-kind="${kind}" data-id="${esc(id)}">${truthy(r.auto_sort) ? '☑' : '☐'} ALWAYS SORT CARDS A–Z</button><hr>`; };
function listMenuHtml(id){
  const b = (act, t, extra) => `<button data-act="${act}" data-kind="list" data-id="${esc(id)}" ${extra || ''}>${t}</button>`;
  return sortItems('list', id) + b('colrename', 'RENAME') + b('colmove', '◀ MOVE LEFT', 'data-d="-1"') + b('colmove', 'MOVE RIGHT ▶', 'data-d="1"') + '<hr>'
    + b('lm-top', 'ADD CARD AT TOP') + b('lm-tpl', 'NEW FROM TEMPLATE ▸') + b('lm-sort', 'SORT BY ▸') + b('lm-moveall', 'MOVE ALL CARDS TO ▸') + b('lm-copy', 'COPY LIST') + '<hr>'
    + b('lm-archall', 'ARCHIVE ALL CARDS') + b('coldelete', 'ARCHIVE LIST');
}
function openColMenu(btn){
  const k = btn.dataset.kind, id = btn.dataset.id;
  const html = k === 'list' ? listMenuHtml(id)
    : k === 'sup' ? `<button data-act="colrename" data-kind="sup" data-id="${esc(id)}">RENAME</button>`
      + `<button data-act="colmove" data-d="-1" data-kind="sup" data-id="${esc(id)}">◀ MOVE LEFT</button>`
      + `<button data-act="colmove" data-d="1" data-kind="sup" data-id="${esc(id)}">MOVE RIGHT ▶</button>`
      + `<button data-act="coldelete" data-kind="sup" data-id="${esc(id)}">DELETE COLUMN</button>`
    : sortItems(k, id) + `<button data-act="colrename" data-kind="${k}" data-id="${esc(id)}">RENAME</button>`
    + `<button data-act="colmove" data-d="-1" data-kind="${k}" data-id="${esc(id)}">◀ MOVE LEFT</button>`
    + `<button data-act="colmove" data-d="1" data-kind="${k}" data-id="${esc(id)}">MOVE RIGHT ▶</button>`
    + `<button data-act="coldelete" data-kind="${k}" data-id="${esc(id)}">DELETE</button>`;
  popMenu(html, btn.getBoundingClientRect());
}
function renameCol(kind, id){
  const row = colRow(kind, id); if (!row) return;
  const colEl = document.querySelector(`.col[data-${kind}="${CSS.escape(id)}"]`); if (!colEl) return;
  const h = colEl.querySelector('.hdr'); h.classList.add('edit'); h.removeAttribute('draggable');
  h.innerHTML = `<input value="${esc(row.name)}" enterkeyhint="done">`;
  const inp = h.querySelector('input'); inp.focus(); inp.select();
  let done = false;
  const finish = keep => {
    if (done) return; done = true;
    const v = inp.value.trim();
    if (keep && v && v !== row.name) {
      row.name = v;
      save(kind === 'list' ? 'updateList' : 'updateCategory', id, { name: v });
    }
    reCols(kind);
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finish(true); } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); } });
  inp.addEventListener('blur', () => finish(true));
}

// ---- delete a column. Board list: its cards go to Archived cards (RESTORE brings them back).
// Components column: only when it is empty, because parts have no archive.
function deleteCol(kind, id){
  const row = colRow(kind, id); if (!row) return;
  if (kind === 'list') {      // ARCHIVE LIST: the list and its cards leave the board together; RESTORE or UNDO brings them back
    const cs = S.cards.filter(c => c.list_id === id);
    S.cards = S.cards.filter(c => c.list_id !== id); S.lists = S.lists.filter(l => l !== row);
    renderBoard();
    save('updateList', id, { archived: true });
    undoable(`List "${row.name}" archived.`, () => { S.lists.push(row); S.cards.push(...cs); renderBoard(); save('updateList', id, { archived: false }); });
  } else {
    const n = models().filter(m => m.category_id === id).length;
    if (n) { toast(`"${row.name}" has ${n} cards. Drag them to another column first, then delete it.`); return; }
    if (!window.confirm(`Delete the empty column "${row.name}"?`)) return;
    S.categories = S.categories.filter(k => k !== row);
    renderParts();
    save('updateCategory', id, { archived: true });
  }
}

// ---- drag a column by its header (computer only; on the phone use ⋯ MOVE)
let colDrag = null;
document.addEventListener('dragstart', e => {
  const h = e.target.closest && e.target.closest('.col>.hdr[draggable]'); if (!h) return;
  const c = h.parentElement, kind = c.dataset.list !== undefined ? 'list' : c.dataset.sup !== undefined ? 'sup' : 'cat';
  colDrag = { kind, id: kind === 'list' ? c.dataset.list : kind === 'sup' ? c.dataset.sup : c.dataset.cat };
  c.classList.add('cdrag'); e.dataTransfer.effectAllowed = 'move';
  try { e.dataTransfer.setData('text/plain', 'col'); } catch (_) {}
});
const clearColDrop = () => document.querySelectorAll('.col.dropL,.col.dropR,.col.cdrag').forEach(x => x.classList.remove('dropL', 'dropR', 'cdrag'));
document.addEventListener('dragend', () => { if (colDrag) { colDrag = null; clearColDrop(); } });
document.addEventListener('dragover', e => {
  if (!colDrag) return;
  const c = e.target.closest && e.target.closest(colDrag.kind === 'list' ? '.col[data-list]' : colDrag.kind === 'sup' ? '.col[data-sup]' : '.col[data-cat]'); if (!c) return;
  e.preventDefault();
  document.querySelectorAll('.col.dropL,.col.dropR').forEach(x => x.classList.remove('dropL', 'dropR'));
  const r = c.getBoundingClientRect();
  c.classList.add(e.clientX < r.left + r.width / 2 ? 'dropL' : 'dropR');
});
document.addEventListener('drop', e => {
  if (!colDrag) return;
  const c = e.target.closest && e.target.closest(colDrag.kind === 'list' ? '.col[data-list]' : colDrag.kind === 'sup' ? '.col[data-sup]' : '.col[data-cat]');
  const d = colDrag; colDrag = null;
  if (!c) { clearColDrop(); return; }
  e.preventDefault();
  const right = c.classList.contains('dropR'); clearColDrop();
  const tid = d.kind === 'list' ? c.dataset.list : d.kind === 'sup' ? c.dataset.sup : c.dataset.cat; if (tid === d.id) return;
  if (d.kind === 'sup') { const cols = cartCols(), from = cols.indexOf(d.id); let to = cols.indexOf(tid) + (right ? 1 : 0); if (from < to) to--; supMove(d.id, to); return; }
  const rows = colRows(d.kind), from = rows.findIndex(r => colIdOf(d.kind, r) === d.id);
  let to = rows.findIndex(r => colIdOf(d.kind, r) === tid) + (right ? 1 : 0);
  if (from < to) to--;
  moveCol(d.kind, d.id, to);
});

// ================================================================ load
// what the board shows of a card: used to see what another device changed
const cardKey = c => [c.title, c.list_id, c.order, c.labels, c.description, c.due].join('\u0001');
let lastJson = '';
// load (page 1.28): one read at a time, with a time limit. A read that fails is tried again at the next check
// (the check only counts a change as seen once the new board has arrived). Nothing is read while a write is
// still waiting in the outbox, so the board never hides a change made on this device.
let loadBusy = null, loadAgain = false;
function load(){
  if (DR || TP) { loadAfterDrag = true; return Promise.resolve(false); }   // a card is being dragged: reload after
  if (pending > 0) { loadAfterSave = true; return Promise.resolve(false); }   // read when the writes are done
  if (loadBusy) { loadAgain = true; return loadBusy; }
  const e0 = edits, tq = performance.now();
  checking = true; setState();
  loadBusy = RUNT(60000, 'getData').then(d => {
    netDown = false; loadErr = false;
    const T = window.AMMO_T || (window.AMMO_T = {});
    if (T.dataMs == null) { T.dataMs = Math.round(performance.now() - (T.t0 || 0)); T.dataTrip = Math.round(performance.now() - tq); T.dataCached = !!d.cached; showTimes(); }
    delete d.cached;
    // a change was made on this page while the Sheet was read: this answer is too old. Read again.
    if (edits !== e0 || pending > 0) { loadAgain = true; return true; }
    if (DR) { loadAfterDrag = true; return true; }      // the answer came during a drag: read again after the drag
    // you are touching, scrolling or typing: keep the new data and put it on the screen when you stop
    if (S && (userActive() || typing() || colMenuEl)) { held = { d, e0 }; waitIdle(); return true; }
    useData(d);
    return true;
  }).catch(e => {
    // no signal: say OFFLINE and keep the board. Google refused: say ERROR. The next check tries again.
    if (netErr(e)) netDown = true;
    else { loadErr = true; toast('Could not load: ' + String(e && e.message || e).replace(/^Error: /, '')); }
    return false;
  }).then(ok => {
    loadBusy = null; checking = false; setState();
    if (loadAgain) { loadAgain = false; setTimeout(load, 300); }
    return ok;
  });
  return loadBusy;
}
window.addEventListener('online', () => load());
// the last touch, scroll, click or key on the page
let lastAct = 0, lastInput = 0, held = null, idleT = null;
['touchstart', 'touchmove', 'pointerdown', 'wheel', 'keydown'].forEach(t => document.addEventListener(t, () => { lastAct = lastInput = Date.now(); }, { capture: true, passive: true }));
document.addEventListener('scroll', () => { lastAct = Date.now(); }, { capture: true, passive: true });
const userActive = () => Date.now() - lastAct < 2500 || DR || TP || CLD || LBD;
// a text box is in use (card description, comment, rename…). The add-card box and search do not count:
// a redraw keeps what is typed in them.
const typing = () => { const a = document.activeElement;
  return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable) && a.id !== 'newcard' && a.id !== 'q'; };
function waitIdle(){
  clearTimeout(idleT);
  idleT = setTimeout(() => {
    if (!held) return;
    if (userActive() || typing() || colMenuEl) { waitIdle(); return; }
    const h = held; held = null;
    if (edits !== h.e0 || pending > 0) { load(); return; }   // you changed something meanwhile: read again
    useData(h.d);
  }, 800);
}
function useData(d){
    const json = JSON.stringify(Object.assign({}, d, { loaded: '' }));
    lastGood = Date.now(); loadedStamp = wantStamp;
    if (json === lastJson && S) { setState(); return; }      // nothing new: the screen is not touched
    lastJson = json;
    try { localStorage.setItem(DATA_KEY, JSON.stringify(d)); } catch (_) {}   // the next start shows this at once
    // cards that look different from what is on screen now (changed on another device or by Claude)
    const before = {}; if (S) S.cards.forEach(c => before[c.card_id] = cardKey(c));
    const first = !S;
    d.cards.forEach(c => c.order = Number(c.order || 0));
    const changed = first ? [] : d.cards.filter(c => before[c.card_id] !== cardKey(c)).map(c => c.card_id);
    // keep every scroll position, so the refresh cannot be seen
    const keep = { cols: {}, left: {}, panel: $('drb').scrollTop };
    ['board', 'parts', 'carts'].forEach(v => { const el = $(v); keep.left[v] = el.scrollLeft;
      el.querySelectorAll('.col').forEach((cEl, i) => { const b = cEl.querySelector('.cards'); if (b) keep.cols[v + i] = b.scrollTop; }); });
    S = d;
    S.attachments = S.attachments || []; S.activity = S.activity || []; S.settings = S.settings || {};
    S.categories = S.categories.filter(k => !truthy(k.archived));   // deleted columns stay in the Sheet, marked archived
    { const live = new Set(S.lists.map(l => l.list_id)); S.cards = S.cards.filter(c => live.has(c.list_id)); }   // cards of an archived list stay hidden with it
    SOFT = !first; try { render(); } finally { SOFT = false; } setState();
    ['board', 'parts', 'carts'].forEach(v => { const el = $(v); el.scrollLeft = keep.left[v];
      el.querySelectorAll('.col').forEach((cEl, i) => { const b = cEl.querySelector('.cards'); if (b && keep.cols[v + i] != null) b.scrollTop = keep.cols[v + i]; }); });
    if (first) restoreUI();
    else if (open && open.type !== 'bom' && open.type !== 'archived') { openPanel(open.type, open.id); $('drb').scrollTop = keep.panel; }
    changed.forEach(id => { const el = document.querySelector(`.card[data-id="${CSS.escape(id)}"]`); if (el) el.classList.add('flash'); });
    if (first) launch();
}

let renderLater = false, loadAfterDrag = false;
// after a drag: do the redraw or reload that waited for it
function afterDrag(){
  setTimeout(clearGhosts, 0);
  if (loadAfterDrag) { loadAfterDrag = false; renderLater = false; load(); }
  else if (renderLater) { renderLater = false; render(); }
}
function render(){
  if (!S) return;
  if (DR) { renderLater = true; return; }   // never redraw under a drag: it removes the dragged card
  clearGhosts();

  if (view === 'board') renderBoard();
  if (view === 'parts') renderParts();
  if (view === 'carts') renderCarts();
  if (view === 'cal') renderCal();
  dots();
}

// ================================================================ board
let composer = null, composerFocus = false;   // list id with the add-card box open; focus it at the next draw
function renderBoard(){
  const lists = colRows('list');
  let h = '';
  lists.forEach(l => {
    const cards = S.cards.filter(c => c.list_id === l.list_id).sort(truthy(l.auto_sort) ? (a, b) => nameCmp(a.title, b.title) : byOrder);
    const shown = cards.filter(c => hit(c.title, c.description, c.labels) && passFilter(c));
    let inner = shown.map(cardHtml).join('');
    if (l.list_id === 'inbox' && !cards.length) inner = `<div class="card hint">Emails you label <b>Job</b> in Gmail will arrive here as cards.</div>`;
    const foot = composer === l.list_id
      ? `<form class="composer" data-l="${l.list_id}" autocomplete="off"><input id="newcard" enterkeyhint="done" placeholder="Card title, then Enter"><div class="row"><button class="key" type="submit">ADD CARD</button><button class="key sm" type="button" data-act="nocomposer">×</button></div></form>`
      : `<button class="key add" data-act="composer" data-l="${l.list_id}"><span class="t-d">+ ADD CARD</span><span class="t-m">+ Add card</span></button>`;
    h += col(l.name.replace('🚀', ''), filterOn() || query ? `${shown.length} / ${cards.length}` : cards.length, inner, foot, `data-list="${l.list_id}"`);
  });
  h += `<div class="addcol"><button class="key add" data-act="addlist">+ ADD LIST</button></div>`;
  // a redraw keeps what is typed in the add-card box, and the phone keyboard only comes up when the box was in use
  const old = $('newcard'), had = !!old && document.activeElement === old, typed = old ? old.value : '';
  setKeep($('board'), h);
  if (composer) { const t = $('newcard'); if (t) { if (t !== old) t.value = typed; if (had || composerFocus) t.focus(); } }
  composerFocus = false;
  drawFilter();
  needPics(S.cards.filter(c => c.cover_id).map(c => c.cover_id));
}
const ARC_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><path d="M10 12h4"/></svg>';
function cardHtml(c){
  const labs = labelsOf(c);
  const items = S.checklist.filter(i => i.card_id === c.card_id);
  const dn = items.filter(i => truthy(i.done)).length;
  const ncom = S.comments.filter(x => x.card_id === c.card_id).length;
  const m = [], done = truthy(c.complete), ds = dueState(c);
  if (c.start) m.push(`<span title="Start">▶ ${esc(dueText(c.start))}</span>`);
  if (c.due) m.push(`<span class="due ${ds}">◷ ${esc(dueText(c.due))}${c.due_time ? ' ' + esc(c.due_time) : ''}</span>`);
  const natt = (S.attachments || []).filter(a => a.card_id === c.card_id).length;
  if (natt) m.push('📎 ' + natt);
  if (c.description) m.push('≡');
  if (items.length) m.push(`<span class="${dn === items.length ? 'done' : ''}">☑ ${dn}/${items.length}</span>`);
  if (ncom) m.push('✎ ' + ncom);
  if (c.repeat) m.push('<span class="rep" title="Repeats ' + esc(c.repeat) + '">↻</span>');
  if (c.email) { const f = /^From:\s*([^\n<]*)/m.exec(c.description || ''); m.push('✉ ' + esc(f && f[1].replace(/"/g, '').trim() || 'Email')); }
  const tpl = truthy(c.template);
  return `<div class="card${done ? ' done' : ''}" draggable="true" data-open="card" data-id="${esc(c.card_id)}">${c.cover_id ? `<div class="cov">${imgTag(c.cover_id)}</div>` : ''}${labs.length || tpl ? `<div class="labs" data-act="labtext">${labs.map(n => `<span class="chip" style="${chipSt(n)}">${esc(n)}</span>`).join('')}${tpl ? '<span class="chip tpl">TEMPLATE</span>' : ''}</div>` : ''}`
    + `<div class="trow"><span class="ok${done ? ' on' : ''}" data-act="complete" data-id="${esc(c.card_id)}" title="Mark complete"></span><span class="tt">${esc(short(c.title))}</span>${done ? `<button class="arc" data-act="arcard" data-id="${esc(c.card_id)}" title="Archive card" aria-label="Archive card">${ARC_ICON}</button>` : ''}</div>${m.length ? `<div class="meta">${m.join('')}</div>` : ''}</div>`;
}
// due: red when past, yellow for today and tomorrow, plain when done
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
function dueState(c){
  if (!c.due) return '';
  if (truthy(c.complete)) return 'done';
  const d = new Date(String(c.due).slice(0, 10) + 'T00:00:00'); if (isNaN(d)) return '';
  const days = Math.round((d - today0()) / 864e5);
  return days < 0 ? 'over' : days <= 1 ? 'soon' : '';
}
// ---- filter bar (Board): labels (a card needs all the chosen labels), due (any chosen), open checklist
let FILT = { labels: [], due: [], open: false };
try { FILT = Object.assign(FILT, JSON.parse(localStorage.getItem('ammo-filter') || '{}')); } catch (_) {}
const filterOn = () => FILT.labels.length || FILT.due.length || FILT.open;
function passFilter(c){
  if (!filterOn()) return true;
  const labs = labelsOf(c);
  if (FILT.labels.some(n => !labs.includes(n))) return false;
  if (FILT.due.length) {
    const st = dueState(c), d = c.due ? Math.round((new Date(String(c.due).slice(0, 10) + 'T00:00:00') - today0()) / 864e5) : null;
    const ok = FILT.due.some(k => k === 'none' ? !c.due : k === 'over' ? st === 'over' : k === 'week' ? d !== null && d >= 0 && d <= 6 && st !== 'done' : false);
    if (!ok) return false;
  }
  if (FILT.open) { const its = S.checklist.filter(i => i.card_id === c.card_id); if (!its.some(i => !truthy(i.done))) return false; }
  return true;
}
function drawFilter(){
  $('fltbtn').classList.toggle('on', !!filterOn());
  const bar = $('fbar'); if (!document.body.classList.contains('filtering')) { bar.innerHTML = ''; return; }
  const k = (on, act, v, t) => `<button class="key sm ${on ? 'on' : ''}" data-act="${act}" data-v="${esc(v)}">${esc(t)}</button>`;
  const all = S.cards.length, shown = S.cards.filter(c => passFilter(c) && hit(c.title, c.description, c.labels)).length;
  bar.innerHTML = `<span class="grp">LABEL ${LABS().map(l => k(FILT.labels.includes(l.name), 'fl-label', l.name, l.name)).join('')}</span>`
    + `<span class="grp">DUE ${k(FILT.due.includes('over'), 'fl-due', 'over', 'Overdue')}${k(FILT.due.includes('week'), 'fl-due', 'week', 'This week')}${k(FILT.due.includes('none'), 'fl-due', 'none', 'No date')}</span>`
    + `<span class="grp">${k(FILT.open, 'fl-open', '1', 'Open checklist')}</span>`
    + `<span class="cnt">${shown} of ${all} cards</span><button class="key sm" data-act="fl-clear" data-v="">×</button>`;
}
function setFilter(f){ FILT = f; try { localStorage.setItem('ammo-filter', JSON.stringify(FILT)); } catch (_) {} renderBoard(); }
// ---- repeating cards: ticking one complete makes the next copy (next due date, checklist unticked); the repeat moves to the copy
const REPEATS = [['', 'none'], ['weekly', 'weekly'], ['monthly', 'monthly'], ['quarterly', 'every 3 months'], ['yearly', 'yearly']];
function nextDue(due, rep){
  const d = due ? new Date(String(due).slice(0, 10) + 'T00:00:00') : today0(); if (isNaN(d)) return '';
  if (rep === 'weekly') d.setDate(d.getDate() + 7);
  if (rep === 'monthly') d.setMonth(d.getMonth() + 1);
  if (rep === 'quarterly') d.setMonth(d.getMonth() + 3);
  if (rep === 'yearly') d.setFullYear(d.getFullYear() + 1);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function repeatCard(c){
  const n = copyCard(c, c.title, c.list_id, { check: true, labels: true, desc: true }, true); if (!n) return;
  n.due = nextDue(c.due, c.repeat); n.repeat = c.repeat;
  save('updateCard', n.card_id, { due: n.due, repeat: n.repeat });
  c.repeat = ''; save('updateCard', c.card_id, { repeat: '' });
  toast('Next one made: due ' + dueText(n.due));
}
const dueText = v => { const d = new Date(String(v).slice(0, 10) + 'T00:00:00'); return isNaN(d) ? String(v).slice(0, 10) : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); };
// ---- card history (Activity tab)
const nowText = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`; };
const listName = id => { const l = S.lists.find(x => x.list_id === id); return l ? l.name : 'a closed list'; };
function logAct(cardId, text){
  const a = { act_id: uid('v'), card_id: cardId, date: nowText(), text };
  (S.activity = S.activity || []).push(a); save('addActivity', { act_id: a.act_id, card_id: cardId, text });
}
function addCard(listId, title, top){
  title = title.trim(); if (!title) return null;
  const os = S.cards.filter(c => c.list_id === listId).map(c => Number(c.order) || 0);
  const order = top ? (os.length ? Math.min(...os) - 1 : 1) : Math.max(0, ...os) + 1;
  const c = { card_id: uid('k'), list_id: listId, title, description: '', labels: isWaiting(listId) && waitLabel() ? waitLabel() : '', order, due: '', email: '' };
  const full = Object.assign({ created: new Date().toISOString().slice(0, 16).replace('T', ' ') }, c);
  S.cards.push(full);
  save('addCard', Object.assign({}, c));
  logAct(full.card_id, 'created in ' + listName(listId));
  return full;
}
// Enter (or ADD CARD) adds the card under the others and keeps the box open for the next one.
// Only that column is touched, so the phone keyboard stays up.
document.addEventListener('submit', e => {
  const f = e.target.closest('form.composer'); if (!f) return;
  e.preventDefault();
  const inp = f.querySelector('input');
  // the same title is already on the board: say where, and add it only after ADD ANYWAY (or Enter again)
  const same = sameCard(inp.value);
  if (same && f.dataset.dup !== normTitle(inp.value)) { showDup(f, same, inp.value); inp.focus(); return; }
  clearDup(f);
  const c = addCard(f.dataset.l, inp.value);
  inp.value = ''; inp.focus();
  if (!c) return;
  const colEl = f.closest('.col'), box = colEl.querySelector('.cards');
  const hint = box.querySelector('.hint'); if (hint) hint.remove();
  box.insertAdjacentHTML('beforeend', cardHtml(c));
  box.scrollTop = box.scrollHeight;
  colEl.querySelector('.hdr .n').textContent = S.cards.filter(x => x.list_id === c.list_id).length;
});
// duplicate check for the add-card box (page 1.28)
const normTitle = t => String(t || '').toLowerCase().replace(/\s+/g, ' ').trim();
function sameCard(title){
  const n = normTitle(title); if (!n) return null;
  return S.cards.find(c => normTitle(c.title) === n) || null;
}
function showDup(f, c, title){
  clearDup(f);
  f.dataset.dup = normTitle(title);
  f.querySelector('input').insertAdjacentHTML('afterend', `<div class="dupnote">Already on the board:<br><b>"${esc(c.title)}"</b> in ${esc(listName(c.list_id).replace('🚀', '').trim())}<div class="row"><button class="key" type="button" data-act="dup-add">ADD ANYWAY</button><button class="key sm" type="button" data-act="dup-cancel">CANCEL</button></div></div>`);
}
// the + quick add and NEW CARD AT TOP ask in a small box instead
function dupOK(title){ const c = sameCard(title); return !c || window.confirm(`Already on the board: "${c.title}" in ${listName(c.list_id).replace('🚀', '').trim()}.\n\nAdd it again?`); }
function clearDup(f){ delete f.dataset.dup; const d = f.querySelector('.dupnote'); if (d) d.remove(); }
document.addEventListener('input', e => { if (e.target.id === 'newcard') { const f = e.target.closest('form.composer'); if (f && f.dataset.dup !== undefined && normTitle(e.target.value) !== f.dataset.dup) clearDup(f); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="dup-add"],[data-act="dup-cancel"]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const f = b.closest('form.composer'); if (!f) return;
  const inp = f.querySelector('input');
  if (b.dataset.act === 'dup-add') f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  else { clearDup(f); inp.value = ''; inp.focus(); }
}, true);
function moveCard(id, listId, beforeId, quiet){
  const c = S.cards.find(x => x.card_id === id); if (!c) return;
  const from = c.list_id;
  const snap = quiet ? null : snapCards([from, listId]);
  const others = S.cards.filter(x => x.list_id === listId && x.card_id !== id).sort(byOrder);
  let at = beforeId ? others.findIndex(x => x.card_id === beforeId) : -1;
  if (at < 0) at = others.length;
  others.splice(at, 0, c);
  c.list_id = listId;
  others.forEach((x, i) => x.order = i + 1);
  render();
  save('moveCard', id, listId, others.map(x => x.card_id));
  if (from !== listId) { waitingRule(c, from); logAct(id, `moved ${listName(from)} → ${listName(listId)}`); }
  if (snap) undoable('Card moved.', () => restoreCards(snap));
}
// ---- undo: a snapshot of the cards in some lists, and a way to put them back
const snapCards = listIds => S.cards.filter(c => listIds.includes(c.list_id)).map(c => ({ id: c.card_id, list_id: c.list_id, order: c.order, labels: c.labels }));
function restoreCards(snap){
  snap.forEach(x => { const c = S.cards.find(k => k.card_id === x.id); if (!c) return;
    if ((c.labels || '') !== (x.labels || '')) save('updateCard', x.id, { labels: x.labels || '' });
    Object.assign(c, { list_id: x.list_id, order: x.order, labels: x.labels }); });
  const lists = [...new Set(snap.map(x => x.list_id))];
  lists.forEach(l => { const ids = S.cards.filter(c => c.list_id === l).sort(byOrder).map(c => c.card_id);
    snap.filter(x => x.list_id === l).forEach(x => save('moveCard', x.id, l, ids)); });
  render(); if (open && open.type === 'card') cardPanel(open.id);
}
let UNDO = null;
function undoable(msg, fn){
  UNDO = fn;
  const el = $('toast');
  el.innerHTML = `<span>${esc(msg)}</span><button class="key sm" data-act="undo">UNDO</button>`; el.style.display = 'flex';
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.style.display = 'none'; UNDO = null; }, 6000);
}
function runUndo(){
  if (!UNDO) return; const f = UNDO; UNDO = null;
  $('toast').style.display = 'none'; f(); toast('Undone');
}
// ---- card actions
function archiveCard(c){
  const was = Object.assign({}, c);
  S.cards = S.cards.filter(x => x !== c);
  if (open && open.type === 'card' && open.id === c.card_id) closePanel();
  render(); save('updateCard', c.card_id, { archived: true }); logAct(c.card_id, 'archived');
  undoable('Card archived.', () => { S.cards.push(Object.assign(c, was)); render(); save('updateCard', c.card_id, { archived: false }); logAct(c.card_id, 'restored'); });
}
function toggleComplete(c){
  c.complete = !truthy(c.complete);
  save('updateCard', c.card_id, { complete: c.complete }); logAct(c.card_id, c.complete ? 'marked complete' : 'marked not complete');
  if (c.complete && c.repeat) repeatCard(c);
  render(); if (open && open.type === 'card' && open.id === c.card_id) cardPanel(c.card_id);
}
function toggleLabel(c, n){
  let labs = labelsOf(c);
  labs = labs.includes(n) ? labs.filter(x => x !== n) : labs.concat(n);
  c.labels = labs.join(', '); render();
  if (open && open.type === 'card' && open.id === c.card_id) { const r = $('cd-labs'); if (r) r.innerHTML = labRowHtml(c); else cardPanel(c.card_id); }
  save('updateCard', c.card_id, { labels: c.labels });
}
function moveCardTo(id, listId, pos){
  const first = S.cards.filter(c => c.list_id === listId && c.card_id !== id).sort(byOrder)[0];
  moveCard(id, listId, pos === 'top' && first ? first.card_id : null);
}
// copy a card (and, if wanted, its checklist, labels and description) to the bottom of a list
function copyCard(c, name, listId, keep, quiet){
  const n = addCard(listId, name || c.title); if (!n) return null;
  const patch = {};
  if (keep.labels && c.labels) patch.labels = n.labels = c.labels;
  if (keep.desc && c.description) patch.description = n.description = c.description;
  if (c.due) patch.due = n.due = c.due;
  if (Object.keys(patch).length) save('updateCard', n.card_id, patch);
  if (keep.check) S.checklist.filter(i => i.card_id === c.card_id).sort(byOrder).forEach((i, k) => {
    const it = { item_id: uid('i'), card_id: n.card_id, text: i.text, done: false, order: k + 1, checklist: i.checklist || '' };
    S.checklist.push(it); save('addItem', Object.assign({}, it)); });
  if (keep.att) (S.attachments || []).filter(a => a.card_id === c.card_id).forEach(a => {
    const b = { att_id: uid('a'), card_id: n.card_id, name: a.name, url: a.url, file_id: a.file_id || '', kind: a.kind || '' };
    S.attachments.push(b); save('addAttachment', Object.assign({}, b)); });
  logAct(n.card_id, `copied from "${c.title}"`);
  if (!quiet) { render(); toast('Card copied'); }
  return n;
}
function cardMenuHtml(id){
  const c = S.cards.find(x => x.card_id === id) || {};
  return `<button data-act="cm-move" data-id="${esc(id)}">MOVE…</button><button data-act="cm-copy" data-id="${esc(id)}">COPY CARD…</button><button data-act="cm-tpl" data-id="${esc(id)}">${truthy(c.template) ? 'NOT A TEMPLATE' : 'MAKE TEMPLATE'}</button><button data-act="cm-archive" data-id="${esc(id)}">ARCHIVE</button>`;
}
const listOptions = sel => S.lists.slice().sort(byOrder).map(l => `<option value="${esc(l.list_id)}" ${l.list_id === sel ? 'selected' : ''}>${esc(l.name)}</option>`).join('');
function cardMoveForm(c){
  return `<div class="mh">MOVE CARD</div><div class="mf"><select id="mv-list">${listOptions(c.list_id)}</select>`
    + `<div class="keys"><button class="key sm" data-act="cm-moveto" data-pos="top" data-id="${esc(c.card_id)}">TOP</button><button class="key sm" data-act="cm-moveto" data-pos="bottom" data-id="${esc(c.card_id)}">BOTTOM</button></div></div>`;
}
function cardCopyForm(c){
  return `<div class="mh">COPY CARD</div><div class="mf"><input type="text" id="cp-name" value="${esc(c.title)}"><select id="cp-list">${listOptions(c.list_id)}</select>`
    + `<label><input type="checkbox" id="cp-check" checked> Checklist</label><label><input type="checkbox" id="cp-labels" checked> Labels</label><label><input type="checkbox" id="cp-desc" checked> Description</label>`
    + `<div class="keys"><button class="key sm" data-act="cm-copydo" data-id="${esc(c.card_id)}">COPY</button></div></div>`;
}
function openCardMenu(c, at, form){
  popMenu(form === 'move' ? cardMoveForm(c) : cardMenuHtml(c.card_id), at, { card: c.card_id });
}
// ---- list actions
function sortList(listId, by){
  const snap = snapCards([listId]);
  const key = by === 'name' ? c => String(c.title).toLowerCase() : by === 'due' ? c => c.due ? String(c.due).slice(0, 10) : '9999' : c => String(c.created || c.card_id);
  const cs = S.cards.filter(c => c.list_id === listId).sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
  if (!cs.length) return;
  cs.forEach((c, i) => c.order = i + 1);
  render(); save('moveCard', cs[0].card_id, listId, cs.map(c => c.card_id));
  undoable('List sorted.', () => restoreCards(snap));
}
function moveAll(from, to){
  if (from === to) return;
  const cs = S.cards.filter(c => c.list_id === from).sort(byOrder); if (!cs.length) return;
  const snap = snapCards([from, to]);
  const base = Math.max(0, ...S.cards.filter(c => c.list_id === to).map(c => Number(c.order) || 0));
  cs.forEach((c, i) => { c.list_id = to; c.order = base + i + 1; });
  const ids = S.cards.filter(c => c.list_id === to).sort(byOrder).map(c => c.card_id);
  cs.forEach(c => { save('moveCard', c.card_id, to, ids); waitingRule(c, from); });
  render();
  undoable(`${cs.length} cards moved.`, () => restoreCards(snap));
}
function archiveAll(listId){
  const cs = S.cards.filter(c => c.list_id === listId); if (!cs.length) return;
  if (!window.confirm(`Archive all ${cs.length} cards in this list?`)) return;
  S.cards = S.cards.filter(c => c.list_id !== listId); render();
  cs.forEach(c => save('updateCard', c.card_id, { archived: true }));
  undoable(`${cs.length} cards archived.`, () => { S.cards.push(...cs); render(); cs.forEach(c => save('updateCard', c.card_id, { archived: false })); });
}
function copyList(listId){
  const row = S.lists.find(l => l.list_id === listId); if (!row) return;
  const name = window.prompt('Name of the copy', row.name + ' (copy)'); if (!name || !name.trim()) return;
  const l = { list_id: uid('l'), name: name.trim(), order: Math.max(0, ...S.lists.map(x => Number(x.order))) + 1 };
  S.lists.push(l); save('addList', Object.assign({}, l));
  S.cards.filter(c => c.list_id === listId).sort(byOrder).forEach(c => copyCard(c, c.title, l.list_id, { check: true, labels: true, desc: true, att: true }, true));
  moveCol('list', l.list_id, colRows('list').findIndex(r => r.list_id === listId) + 1);
  render(); toast('List copied');
}
// a card that goes into a Waiting list gets the Waiting label; it loses it when it leaves
// ---- labels: [{ name, color, auto }] in the order of their number keys (1 to 9)
const LAB_PAL = ['#F23B2F', '#E8772E', '#F2B246', '#3FA34D', '#2BA39A', '#3B82D6', '#7E5BD6', '#D6488F', '#8C6A4A', '#6A839B'];
const OLD_COL = { red: '#F23B2F', yellow: '#F2B246', amber: '#F2B246', grey: '#6A839B', gray: '#6A839B', green: '#3FA34D', blue: '#3B82D6' };
function LABS(){
  let a = null; try { a = JSON.parse((S.settings || {}).labels || 'null'); } catch (_) {}
  if (Array.isArray(a) && a.length) return a.filter(l => l && l.name).slice(0, 9);
  // first time: the Labels tab of the Sheet
  return (S.labels || []).filter(l => l.name).slice(0, 9).map(l => ({ name: String(l.name),
    color: OLD_COL[String(l.color || '').toLowerCase()] || (/^#[0-9a-f]{6}$/i.test(l.color || '') ? l.color : /^urgent$/i.test(l.name) ? '#F23B2F' : /^waiting$/i.test(l.name) ? '#F2B246' : '#6A839B'), auto: /^waiting$/i.test(l.name) }));
}
function setLABS(a){ (S.settings = S.settings || {}).labels = JSON.stringify(a); save('setSetting', 'labels', S.settings.labels); }
const labColor = n => { const l = LABS().find(x => x.name === n); return l ? l.color : '#9AA6B0'; };
// dark text on the label colour, as on the old chips (white only on a very dark colour)
const inkOn = hex => { const v = parseInt(String(hex).slice(1), 16), r = v >> 16 & 255, g = v >> 8 & 255, b = v & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.3 ? '#141A1F' : '#FFFFFF'; };
const chipSt = n => { const c = labColor(n); return `background:${c};color:${inkOn(c)}`; };
// a label that is off: its colour, faded, with light text
const offSt = n => { const c = labColor(n); return /^#[0-9a-f]{6}$/i.test(c) ? `background:${c}38;color:var(--cap);box-shadow:inset 0 0 0 1px ${c}80` : 'opacity:.5'; };
// the card window's label row: every label, tap = on or off; ✎ opens the label editor
function labRowHtml(c){
  const on = labelsOf(c), L = LABS(), names = L.map(l => l.name).concat(on.filter(n => !L.some(l => l.name === n)));
  return names.map((n, i) => { const is = on.includes(n);
    return `<button class="key sm lchip lt${is ? ' on' : ''}" style="${is ? chipSt(n) : offSt(n)}" data-act="cd-ltog" data-n="${esc(n)}" aria-pressed="${is}"${i < L.length ? ` title="Key ${i + 1}"` : ''}>${esc(n)}</button>`; }).join('')
    + `<button class="key sm" data-act="editlabels" title="Edit labels">✎</button>`;
}
const waitLabel = () => { const l = LABS().find(x => x.auto); return l ? l.name : ''; };
const isWaiting = listId => { const l = S.lists.find(x => x.list_id === listId); return !!l && /waiting/i.test(l.name); };
function waitingRule(c, from){
  let labs = labelsOf(c);
  const was = labs.join(', ');
  const W = waitLabel();
  if (!W) return;
  if (isWaiting(c.list_id)) { if (!labs.includes(W)) labs.push(W); }
  else if (from && isWaiting(from)) labs = labs.filter(x => x !== W);
  if (labs.join(', ') !== was) { c.labels = labs.join(', '); render(); if (open && open.id === c.card_id) cardPanel(c.card_id); save('updateCard', c.card_id, { labels: c.labels }); }
}

// ---- drag cards between columns: Board cards and Components cards
// Computer: drag with the mouse. Phone: hold a card for a moment, then drag it.
const DK = {
  card:  { item: '.card[draggable]', col: '.col[data-list]', colId: c => c.dataset.list, drop: (id, to, before) => moveCard(id, to, before) },
  model: { item: '.pt[draggable]',   col: '.col[data-cat]',  colId: c => c.dataset.cat,  drop: (id, to, before) => moveModel(id, to, before) },
  line:  { item: '.line[draggable]', col: '.col[data-sup]',  colId: c => c.dataset.sup,  drop: (id, to) => moveLine(id, to) }
};
const DRAGGABLE = '.card[draggable],.pt[draggable],.line[draggable]';
function moveLine(id, to){
  const l = S.carts.find(x => x.line_id === id); if (!l || l.supplier === to) { renderCarts(); return; }
  const from = l.supplier; l.supplier = to; save('updateCart', id, { supplier: to }); renderCarts();
  undoable(`Moved to ${supName(to)}.`, () => { l.supplier = from; save('updateCart', id, { supplier: from }); renderCarts(); });
}
let DR = null, noClick = 0;
const phEl = document.createElement('div'); phEl.className = 'ph';
function nextItem(el, k){
  let n = el.nextElementSibling;
  while (n && !(n.matches(k.item) && !n.classList.contains('drag'))) n = n.nextElementSibling;
  return n;
}
function dragBegin(el){
  const kind = el.matches('.pt') ? 'model' : el.matches('.line') ? 'line' : 'card', k = DK[kind], colEl = el.closest(k.col), n = nextItem(el, k);
  DR = { kind, id: el.dataset.id, el, from: colEl ? k.colId(colEl) : null, next: n ? n.dataset.id : null };
  phEl.style.height = el.offsetHeight + 'px';
  el.classList.add('drag');
}
function dragOver(y, target){
  const k = DK[DR.kind], colEl = target && target.closest && target.closest(k.col); if (!colEl) return false;
  const box = colEl.querySelector('.cards'); if (!box) return false;
  const after = [...box.querySelectorAll(k.item + ':not(.drag)')].find(c => { const r = c.getBoundingClientRect(); return y < r.top + r.height / 2; });
  const files = box.querySelector('.files');
  if (after) box.insertBefore(phEl, after); else if (files) box.insertBefore(phEl, files); else box.appendChild(phEl);
  return true;
}
function dragEnd(drop){
  if (!DR) return;
  const d = DR; DR = null;
  try { dragDrop(d, drop); } finally { afterDrag(); }
}
function dragDrop(d, drop){
  const k = DK[d.kind];
  d.el.classList.remove('drag');
  const colEl = drop && phEl.parentNode ? phEl.closest(k.col) : null;
  const n = colEl ? nextItem(phEl, k) : null;
  phEl.remove();
  if (!colEl) return;
  const to = k.colId(colEl), before = n ? n.dataset.id : null;
  if (to === d.from && before === d.next) return;     // dropped where it was
  k.drop(d.id, to, before);
}
// mouse
// a click with a small hand movement starts a drag in the browser, and the click is lost. So: remember where the button went
// down; when a drag ends within 12 px of that point, quickly, the page does the click itself.
let MD = null, LD = null;
document.addEventListener('mousedown', e => { MD = { x: e.clientX, y: e.clientY, t: e.target, at: Date.now() }; LD = null; }, true);
document.addEventListener('dragover', e => { LD = { x: e.clientX, y: e.clientY }; }, true);
document.addEventListener('dragend', () => {
  const m = MD, l = LD; MD = null; LD = null;
  if (!m || Date.now() - m.at > 900) return;
  if (l && Math.abs(l.x - m.x) + Math.abs(l.y - m.y) >= 12) return;
  setTimeout(() => { if (m.t && m.t.isConnected) m.t.click(); }, 0);
});
document.addEventListener('dragstart', e => {
  const el = e.target.closest && e.target.closest(DRAGGABLE); if (!el) return;
  if (DR) dragEnd(false);   // a left-over drag
  dragBegin(el); e.dataTransfer.effectAllowed = 'move';
  try { e.dataTransfer.setData('text/plain', DR.id); } catch (_) {}
});
document.addEventListener('dragend', () => { if (DR && !DR.ghost) dragEnd(false); });
document.addEventListener('dragover', e => { if (DR && !DR.ghost && dragOver(e.clientY, e.target)) e.preventDefault(); });
document.addEventListener('drop', e => { if (!DR || DR.ghost) return; e.preventDefault(); dragEnd(true); });
// touch: hold 0.4 s without moving, then drag; near the screen edge the page scrolls
let TP = null, TT = null;
const holdCancel = () => { if (TP) { clearTimeout(TP.timer); TP = null; } };
// the touch events go to the element under the finger at the start. If a redraw removes it, the events stop at that
// element and never reach the document. So the handlers sit on that element too (each event is used once).
function tgOff(){ if (TT) { TT.removeEventListener('touchmove', onTM); TT.removeEventListener('touchend', onTE); TT.removeEventListener('touchcancel', onTC); TT = null; } }
function tgOn(t){ tgOff(); TT = t; t.addEventListener('touchmove', onTM, { passive: false }); t.addEventListener('touchend', onTE); t.addEventListener('touchcancel', onTC); }
const once = e => { if (e.__amk) return false; e.__amk = 1; return true; };
document.addEventListener('touchstart', e => {
  holdCancel();
  if (DR && DR.ghost) touchFinish(false);     // a drag that lost its finger: clear it
  clearGhosts();
  if (e.touches.length !== 1 || DR) return;
  const el = e.target.closest && e.target.closest(DRAGGABLE); if (!el) return;
  const t = e.touches[0];
  tgOn(e.target);
  TP = { el, id: el.dataset.id, x: t.clientX, y: t.clientY, timer: setTimeout(holdStart, 400) };
}, { passive: true });
function holdStart(){
  const p = TP; TP = null; if (!p) return;
  if (!p.el.isConnected) p.el = document.querySelector(`[draggable][data-id="${CSS.escape(p.id || '')}"]`);   // redrawn during the hold
  if (!p.el || !p.el.isConnected) return;
  const r = p.el.getBoundingClientRect();
  const g = p.el.cloneNode(true); g.classList.add('ghost');
  Object.assign(g.style, { width: r.width + 'px', left: r.left + 'px', top: r.top + 'px' });
  dragBegin(p.el);
  document.body.appendChild(g);
  Object.assign(DR, { ghost: g, dx: p.x - r.left, dy: p.y - r.top, x: p.x, y: p.y, box: p.el.closest('.board') });
  try { if (navigator.vibrate) navigator.vibrate(15); } catch (_) {}
  touchMoveTo(p.x, p.y);
  DR.raf = requestAnimationFrame(edgeScroll);
}
function touchMoveTo(x, y){
  DR.x = x; DR.y = y;
  DR.ghost.style.left = (x - DR.dx) + 'px'; DR.ghost.style.top = (y - DR.dy) + 'px';
  dragOver(y, document.elementFromPoint(x, y));
}
function edgeScroll(){
  if (!DR || !DR.ghost) return;
  const E = 44; let moved = false;
  if (DR.box) {
    if (DR.x < E) { DR.box.scrollLeft -= 10; moved = true; }
    else if (DR.x > innerWidth - E) { DR.box.scrollLeft += 10; moved = true; }
  }
  const under = document.elementFromPoint(DR.x, DR.y), cards = under && under.closest && under.closest('.col') && under.closest('.col').querySelector('.cards');
  if (cards) { const r = cards.getBoundingClientRect();
    if (DR.y < r.top + E) { cards.scrollTop -= 8; moved = true; } else if (DR.y > r.bottom - E) { cards.scrollTop += 8; moved = true; } }
  if (moved) dragOver(DR.y, document.elementFromPoint(DR.x, DR.y));
  DR.raf = requestAnimationFrame(edgeScroll);
}
// a floating copy of a card with no drag going on is left over: remove it (each touch, each redraw, after a drop)
function clearGhosts(){ if (!DR || !DR.ghost) document.querySelectorAll('.ghost').forEach(g => { if (g.parentNode === document.body) g.remove(); }); }
function touchFinish(drop){
  if (!DR) return;
  cancelAnimationFrame(DR.raf); if (DR.ghost) DR.ghost.remove();
  document.querySelectorAll('body > .ghost').forEach(g => g.remove());
  noClick = Date.now();
  dragEnd(drop);
}
function onTM(e){
  if (!once(e)) return;
  if (TP) { const t = e.touches[0]; if (Math.abs(t.clientX - TP.x) + Math.abs(t.clientY - TP.y) > 10) holdCancel(); return; }
  if (DR && DR.ghost) { e.preventDefault(); const t = e.touches[0]; touchMoveTo(t.clientX, t.clientY); }
}
function onTE(e){ if (!once(e)) return; holdCancel(); tgOff(); if (DR && DR.ghost) { e.preventDefault(); touchFinish(true); } }
function onTC(e){ if (!once(e)) return; holdCancel(); tgOff(); if (DR && DR.ghost) touchFinish(false); }
document.addEventListener('touchmove', onTM, { passive: false });
document.addEventListener('touchend', onTE);
document.addEventListener('touchcancel', onTC);
// the phone locked or the app was switched during a drag: drop nothing
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { holdCancel(); if (DR && DR.ghost) touchFinish(false); } });
document.addEventListener('contextmenu', e => { if (DR || TP || (e.target.closest && e.target.closest(DRAGGABLE) && 'ontouchstart' in window)) e.preventDefault(); });

// ================================================================ components
// ---- models: one card per model, its versions are the Parts rows with that model_id.
// A part without a model shows as its own card (a 'v:' model) until it gets one.
function models(){
  const real = (S.models || []).map(m => Object.assign({}, m));
  const known = {}; real.forEach(m => known[m.model_id] = 1);
  const lone = S.parts.filter(p => !p.model_id || !known[p.model_id]).map(p => ({ model_id: 'v:' + p.part_id, virtual: true,
    category_id: p.category_id, order: p.order, name: p.part_number, manufacturer: p.manufacturer, note: '' }));
  return real.concat(lone);
}
const modelOf = id => models().find(m => m.model_id === id);
// move a Components card to a column; beforeId = the card it goes in front of (null: at the end)
function moveModel(id, catId, beforeId){
  const m0 = modelOf(id); if (!m0) return;
  realModel(m0).then(m => {
    if (!m) return;
    const others = models().filter(x => x.category_id === catId && x.model_id !== m.model_id).sort(byOrder);
    let at = beforeId ? others.findIndex(x => x.model_id === beforeId) : -1;
    if (at < 0) at = others.length;
    others.splice(at, 0, m);
    versions(m).forEach(p => { if (p.category_id !== catId) { p.category_id = catId; save('updatePart', p.part_id, { category_id: catId }); } });
    m.category_id = catId;
    others.forEach((x, i) => {
      const o = i + 1;
      if (x.virtual) { const p = S.parts.find(q => 'v:' + q.part_id === x.model_id); if (p && Number(p.order) !== o) { p.order = o; save('updatePart', p.part_id, { order: o }); } return; }
      const r = x === m ? m : (S.models || []).find(q => q.model_id === x.model_id); if (!r) return;
      if (r === m) { r.order = o; save('updateModel', r.model_id, { category_id: catId, order: o }); return; }
      if (Number(r.order) !== o) { r.order = o; save('updateModel', r.model_id, { order: o }); }
    });
    renderParts();
  });
}
const versions = m => m.virtual ? S.parts.filter(p => 'v:' + p.part_id === m.model_id) : S.parts.filter(p => p.model_id === m.model_id).sort(byOrder);
const supTags = p => [['Mouser', p.mouser_pn || p.mouser_url], ['Farnell', p.farnell_pn || p.farnell_url], ['RS', p.rs_pn || p.rs_url], [p.other_supplier, p.other_pn || p.other_url]].filter(x => x[0] && x[1]).map(x => x[0]);

// ---- pictures: kept in memory and on this device, so they load once
const PIC = {};
function picSrc(id){ if (!id) return ''; if (PIC[id]) return PIC[id]; try { const v = localStorage.getItem('ammo-pic-' + id); if (v) return PIC[id] = v; } catch (_) {} return ''; }
let picBusy = false;
function needPics(ids){
  ids = [...new Set(ids.filter(id => id && !picSrc(id)))];
  if (!ids.length || picBusy) return;
  picBusy = true;
  RUN('getPictures', ids).then(r => {
    Object.keys(r).forEach(id => { if (!r[id]) return; PIC[id] = r[id];
      try { localStorage.setItem('ammo-pic-' + id, r[id]); } catch (_) {}   // full storage: it stays in memory only
      document.querySelectorAll(`img[data-pic="${CSS.escape(id)}"]`).forEach(im => im.src = r[id]); });
  }).catch(() => {}).then(() => { picBusy = false; });
}
const imgTag = id => `<img draggable="false" data-pic="${esc(id)}" src="${picSrc(id) || 'data:image/gif;base64,R0lGODlhAQABAAAAACw='}" alt="">`;

function renderParts(){
  const cats = colRows('cat'), all = models();
  let h = '', want = [];
  cats.forEach(cat => {
    const ms = all.filter(m => m.category_id === cat.category_id).sort(truthy(cat.auto_sort) ? (a, b) => nameCmp(a.name, b.name) : byOrder);
    const shown = ms.filter(m => hit(cat.name, m.name, m.manufacturer, m.note,
      ...versions(m).map(p => [p.part_number, p.manufacturer, p.description, p.mouser_pn, p.farnell_pn, p.rs_pn, p.other_pn, p.notes].join(' '))));
    if (query && !shown.length) return;
    let inner = (cat.note ? `<div class="pnote">${esc(cat.note)}</div>` : '') + shown.map(m => {
      const vs = versions(m), one = vs.length === 1 ? vs[0] : null;
      const tags = [...new Set(vs.flatMap(supTags))];
      if (m.thumb_id) want.push(m.thumb_id);
      return `<div class="pt" draggable="true" data-open="model" data-id="${esc(m.model_id)}">${m.thumb_id ? `<div class="im">${imgTag(m.thumb_id)}</div>` : ''}<div class="pn">${esc(m.name)}</div>`
        + `<div class="mf">${esc([m.manufacturer || (one && one.manufacturer), one && one.description].filter(Boolean).join(' · '))}</div>`
        + (vs.length > 1 ? `<div class="nv">${vs.length} VERSIONS</div>` : '')
        + (tags.length ? `<div class="sp">${tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : '') + `</div>`;
    }).join('');
    if (!ms.length) inner += `<div class="card hint">No parts yet.</div>`;
    if (cat.files) inner += `<div class="files">${String(cat.files).split('\n').map(f => `<div>FILE · ${esc(f)}</div>`).join('')}</div>`;
    h += col(cat.name, ms.length, inner, `<button class="key add" data-act="addmodel" data-c="${esc(cat.category_id)}">+ ADD CARD</button>`, `data-cat="${esc(cat.category_id)}"`);
  });
  if (!query) h += `<div class="addcol"><button class="key add" data-act="addcat">+ ADD CATEGORY</button></div>`;
  setKeep($('parts'), h);
  needPics(want);
  importNext();
}

// ================================================================ carts
const SUPPLIERS = ['Mouser', 'Farnell', 'RS', 'TME'];
// Carts columns, left to right (page 1.18): Settings cart_cols = JSON list of supplier keys; lines of any other supplier add a column at the end
function cartCols(){
  let a = null; try { a = JSON.parse((S.settings || {}).cart_cols || 'null'); } catch (_) {}
  const cols = Array.isArray(a) ? a.slice() : SUPPLIERS.slice();
  S.carts.forEach(l => { if (l.supplier && !cols.includes(l.supplier)) cols.push(l.supplier); });
  return cols;
}
function setCartCols(cols){ (S.settings = S.settings || {}).cart_cols = JSON.stringify(cols); save('setSetting', 'cart_cols', S.settings.cart_cols); renderCarts(); }
function supMove(k, to){
  const cols = cartCols(), from = cols.indexOf(k); if (from < 0) return;
  to = Math.max(0, Math.min(cols.length - 1, to)); if (to === from) return;
  cols.splice(from, 1); cols.splice(to, 0, k); setCartCols(cols);
}
function supDelete(k){
  const n = S.carts.filter(l => l.supplier === k).length;
  if (n) { toast(`"${supName(k)}" has ${n} lines. Move or delete them first.`); return; }
  if (!window.confirm(`Delete the empty column "${supName(k)}"?`)) return;
  setCartCols(cartCols().filter(x => x !== k));
}
function supAdd(){
  const nm = window.prompt('Name of the new column'); if (!nm || !nm.trim()) return;
  const k = nm.trim(), cols = cartCols();
  if (cols.some(x => x.toLowerCase() === k.toLowerCase() || supName(x).toLowerCase() === k.toLowerCase())) { toast('There is already a column with that name.'); return; }
  cols.push(k); setCartCols(cols);
  setTimeout(() => { const el = $('carts'); el.scrollLeft = el.scrollWidth; }, 50);
}
// shop colour bar on top of each cart column (RS dark red, so it is not the Urgent red)
const SUPSITE = { Mouser: 'https://www.mouser.co.uk', Farnell: 'https://uk.farnell.com', RS: 'https://uk.rs-online.com', TME: 'https://www.tme.eu' };
const SUPCOL = { Mouser: '#2B5CC8', Farnell: '#3D7A55', RS: '#8E1B24' };
// Carts column names: only the shown name changes (Settings cartname_<supplier>), the cart lines keep their supplier
const supName = s => String((S.settings || {})['cartname_' + s] || '') || (s === 'Farnell' ? 'Farnell UK' : s);
function renameSup(s){
  const colEl = document.querySelector(`.col[data-sup="${CSS.escape(s)}"]`); if (!colEl) return;
  const h = colEl.querySelector('.hdr'); h.classList.add('edit');
  h.innerHTML = `<input value="${esc(supName(s))}" enterkeyhint="done">`;
  const inp = h.querySelector('input'); inp.focus(); inp.select();
  let done = false;
  const finish = keep => { if (done) return; done = true;
    const v = inp.value.trim();
    if (keep && v !== supName(s)) { (S.settings = S.settings || {})['cartname_' + s] = v; save('setSetting', 'cartname_' + s, v); }
    renderCarts(); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finish(true); } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); } });
  inp.addEventListener('blur', () => finish(true));
}
// ---- names of cart lines (page 1.35). Mouser blocks every program that reads its pages, so a Mouser link gets its name
// from Mouser's own Search API (key in Settings: mouser_key, typed once with the MOUSER KEY button). Other shops: Code.gs linkTitle.
const nameTried = {};
let mkeyBad = false;
const mouserKey = () => String((S.settings || {}).mouser_key || '').trim();
const isMouser = u => /(^|\.)mouser\./i.test(hostOf(u));
const badTitle = t => /^(access (to this page|denied)|just a moment|attention required|robot check|are you a (human|robot)|pardon our interruption)/i.test(t);
const plain = x => String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
// one part number at Mouser -> its record, or null when Mouser does not have exactly that part. A refused key throws 'key'.
async function mouserPart(pn, url, key){
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
  try {
    const res = await fetch('https://api.mouser.com/api/v1/search/partnumber?apiKey=' + encodeURIComponent(key), { method: 'POST', credentials: 'omit', signal: ctl.signal,
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ SearchByPartRequest: { mouserPartNumber: pn, partSearchOptions: 'None' } }) });
    const j = await res.json().catch(() => ({}));
    const er = (j.Errors || [])[0];
    if (er) throw new Error(/key/i.test(er.PropertyName || '') || er.ResourceKey === 'InvalidIdentifier' ? 'key' : (er.Message || 'Mouser error'));
    if (!res.ok) throw new Error('Mouser answered ' + res.status);
    const all = (j.SearchResults && j.SearchResults.Parts) || [], me = plain(pn);
    const own = all.find(x => plain(x.MouserPartNumber) === me); if (own) return own;
    const same = all.filter(x => plain(x.ManufacturerPartNumber) === me);
    if (same.length < 2) return same[0] || null;
    // the same number from more than one maker: the maker in the link decides, otherwise no name (better than a wrong one)
    const mk = plain((/ProductDetail\/([^\/?#]+)\/[^\/?#]+/i.exec(url) || [])[1]);
    return same.find(x => mk && plain(x.Manufacturer) && (mk.startsWith(plain(x.Manufacturer)) || plain(x.Manufacturer).startsWith(mk))) || null;
  } finally { clearTimeout(tm); }
}
// find the name of a line and save it. Gives '' (done), 'nokey', 'key' (refused) or 'none'
async function nameLine(l){
  nameTried[l.line_id] = 1;
  const patch = {};
  if (isMouser(l.url)) {
    if (!mouserKey() || mkeyBad) return mkeyBad ? 'key' : 'nokey';
    const pn = pnFromUrl(l.url); if (!pn) return 'none';
    let p; try { p = await mouserPart(pn, l.url, mouserKey()); } catch (e) { if (e.message === 'key') { mkeyBad = true; renderCarts(); return 'key'; } return 'none'; }
    if (!p) return 'none';
    const mf = String(p.Manufacturer || '').trim(), d = String(p.Description || '').replace(/\s+/g, ' ').trim();
    patch.description = (d.toLowerCase().startsWith(mf.toLowerCase()) ? d : mf + ' ' + d).trim().slice(0, 200);
    // the link had Mouser's own number: show the maker's number, as on the page
    if (p.ManufacturerPartNumber && plain(pn) === plain(p.MouserPartNumber) && l.part_number === pn) patch.part_number = p.ManufacturerPartNumber;
  } else {
    const t = String(await RUN('linkTitle', l.url).catch(() => '') || '').trim();
    if (t && !badTitle(t)) patch.description = t;
  }
  if (!patch.description) return 'none';
  // the board may have been read again meanwhile: write on the line that is there now
  const now = S.carts.find(x => x.line_id === l.line_id); if (!now || now.description) return '';
  if (patch.part_number && now.part_number !== l.part_number) delete patch.part_number;
  Object.assign(now, patch); save('updateCart', now.line_id, patch); renderCarts();
  return '';
}
// lines with a link but no name: once per line per page load
function fillCartNames(){
  // a line made before 1.35 can have the shop's address as its part number: take the number from the link
  S.carts.filter(l => l.url && !l.description && l.part_number === hostOf(l.url) && linkPn(l.url) !== l.part_number).forEach(l => { l.part_number = linkPn(l.url); save('updateCart', l.line_id, { part_number: l.part_number }); setTimeout(renderCarts, 0); });
  S.carts.filter(l => l.url && !l.description && !nameTried[l.line_id] && !(isMouser(l.url) && (!mouserKey() || mkeyBad))).slice(0, 5).forEach(nameLine);
}
// MOUSER KEY button: check the key with Mouser first, then keep it in Settings for every device
async function askMouserKey(){
  const k = (window.prompt('Paste the Mouser Search API key (free, from mouser.co.uk/api-search)') || '').trim(); if (!k) return;
  toast('Checking the key with Mouser…');
  try { await mouserPart('TQ2-12V-3', '', k); } catch (e) { toast(e.message === 'key' ? 'Mouser refused this key. Check that it is the Search API key.' : 'Mouser did not answer. Try again in a moment.'); return; }
  mkeyBad = false; (S.settings = S.settings || {}).mouser_key = k; save('setSetting', 'mouser_key', k);
  Object.keys(nameTried).forEach(i => delete nameTried[i]);
  toast('Mouser key saved. Names are filled in by themselves.'); renderCarts();
}
function renderCarts(){
  setTimeout(fillCartNames, 0);
  const sups = cartCols();
  let h = '';
  sups.forEach(s => {
    const lines = S.carts.filter(l => l.supplier === s && hit(l.part_number, l.description));
    const inner = lines.length ? lines.map(l => { const u = l.url || SUPSITE[s] || '', nm = l.description || l.part_number;
      const sub = [l.description ? l.part_number : '', l.project].filter(Boolean).join(' · ');
      return `<div class="line" draggable="true" data-id="${esc(l.line_id)}">${u ? `<img class="fv" src="${fav(u)}" alt="" onerror="this.style.visibility='hidden'">` : ''}<div class="pn">${l.url ? `<a href="${esc(l.url)}" target="_blank">${esc(nm)}</a>` : `<span>${esc(nm)}</span>`}${sub ? `<small>${esc(sub)}</small>` : ''}</div>
      <div class="qty"><button class="key sm" data-act="qty" data-id="${esc(l.line_id)}" data-d="-1">−</button><b class="qn" data-qid="${esc(l.line_id)}" title="Double-click to type a quantity">${esc(l.qty)}</b><button class="key sm" data-act="qty" data-id="${esc(l.line_id)}" data-d="1">+</button><button class="key sm lm" data-act="cl-menu" data-id="${esc(l.line_id)}" aria-label="Line menu">⋯</button></div></div>`; }).join('')
      : `<div class="card hint">Empty. Use + ADD ITEM, + CART in COMPONENTS, or ask Claude.</div>`;
    const foot = `<div class="foot"><span>${lines.length} lines</span>${lines.length ? `<span class="keys"><button class="key sm" data-act="bom" data-s="${esc(s)}">BOM TEXT</button><button class="key sm" data-act="ordered" data-s="${esc(s)}">ORDERED</button></span>` : ''}</div>`;
    const add = cartComp === s ? `<div class="ccomp"><input id="ca-u" placeholder="Paste a link or type a part number" enterkeyhint="done" autocomplete="off"><div class="row"><input id="ca-q" type="number" min="1" value="1" inputmode="numeric"><input id="ca-n" placeholder="Note (optional)" enterkeyhint="done" autocomplete="off"></div><div class="row"><button class="key sm" data-act="ca-add" data-s="${esc(s)}">ADD</button><button class="key sm" data-act="ca-x">×</button></div>${s === 'Mouser' && (!mouserKey() || mkeyBad) ? '<div class="row"><button class="key sm" data-act="ca-mkey">MOUSER KEY (for product names)</button></div>' : ''}</div>`
      : `<button class="addline" data-act="ca-open" data-s="${esc(s)}">+ ADD ITEM</button>`;
    h += col(supName(s), lines.length, inner, add + foot, `data-sup="${esc(s)}"${SUPCOL[s] ? ` style="--sc:${SUPCOL[s]}"` : ''}`);
  });
  h += `<div class="addcol"><button class="key add" data-act="addsup">+ ADD COLUMN</button></div>`;
  setKeep($('carts'), h);
}
// ---- add a line on the CARTS page (page 1.16): a shop link or a part number
let cartComp = null;
const SHOPHOST = [['Mouser', /mouser\./i], ['Farnell', /farnell\.|element14\./i], ['RS', /rs-online\.|rsdelivers\./i], ['TME', /tme\.eu/i]];
function pnFromUrl(u){
  let m = /rs-online\.com\/web\/p\/[^\/]+\/(\d{5,8})/i.exec(u) || /\/dp\/(\d{5,8})/i.exec(u) || /ProductDetail\/(?:[^\/?#]+\/)?([^\/?#]+)/i.exec(u) || /tme\.eu\/[^\/]+\/details\/([^\/?#]+)/i.exec(u);
  if (!m) return '';
  try { return decodeURIComponent(m[1]).toUpperCase(); } catch (_) { return m[1].toUpperCase(); }
}
// the number for a new line: from the link, or the last part of the address (never only the shop's name: two different
// links of one shop would then count as the same part and be added together)
function linkPn(u){
  const pn = pnFromUrl(u); if (pn) return pn;
  const seg = (String(u).replace(/^https?:\/\/[^\/?#]+/i, '').split(/[?#]/)[0].split('/').filter(Boolean).pop() || '').replace(/\.html?$/i, '');
  try { return decodeURIComponent(seg).slice(0, 80) || hostOf(u); } catch (_) { return seg.slice(0, 80) || hostOf(u); }
}
function cartNew(sup){
  const home = sup;
  const raw = ($('ca-u').value || '').trim(); if (!raw) { $('ca-u').focus(); return; }
  const qty = Math.max(1, Number($('ca-q').value) || 1), note = ($('ca-n').value || '').trim();
  const url = /^https?:\/\//i.test(raw) ? raw : '';
  if (url) { const hit2 = SHOPHOST.find(([n, re]) => re.test(hostOf(url))); if (hit2 && hit2[0] !== sup) { toast(`That is a ${supName(hit2[0])} link: added to the ${supName(hit2[0])} cart`); sup = hit2[0]; } }
  const pn = url ? linkPn(url) : raw;
  const ex = S.carts.find(l => l.supplier === sup && String(l.part_number) === String(pn));
  let l;
  if (ex) { ex.qty = Number(ex.qty || 0) + qty; l = ex; if (note && !ex.project) { ex.project = note; save('updateCart', ex.line_id, { project: note }); } }
  else { l = { line_id: uid('c'), supplier: sup, part_number: pn, description: '', qty, url, project: note }; S.carts.push(l); }
  save('addToCart', { line_id: l.line_id, supplier: sup, part_number: pn, description: l.description || '', qty, url: l.url || url, project: l.project || '' });
  cartComp = home; renderCarts(); const u = $('ca-u'); if (u) u.focus();
  if (url && !l.description) { if (!l.url) l.url = url; nameLine(l).then(w => { if (w) toast(w === 'nokey' ? 'Mouser needs a free key to give product names: MOUSER KEY, under + ADD ITEM.' : w === 'key' ? 'Mouser refused the key: MOUSER KEY, under + ADD ITEM.' : 'The shop did not give the product name. Use ⋯ > EDIT NAME.'); }); }
}
function cartLineMenu(l, at){
  const sups = cartCols();
  popMenu(`<button data-act="cl-edit" data-id="${esc(l.line_id)}">EDIT NAME / NOTE…</button><div class="mh">MOVE TO SHOP</div>`
    + sups.filter(x => x !== l.supplier).map(x => `<button data-act="cl-move" data-id="${esc(l.line_id)}" data-s="${esc(x)}">${esc(supName(x))}</button>`).join('')
    + `<hr><button data-act="cl-del" data-id="${esc(l.line_id)}">DELETE</button>`, at);
}
// type a quantity: double-click the number (tap on a phone), Enter saves, Esc cancels, 0 deletes the line
function editQty(el){
  const l = S.carts.find(x => x.line_id === el.dataset.qid); if (!l || el.querySelector('input')) return;
  el.innerHTML = `<input type="number" min="0" inputmode="numeric" value="${esc(l.qty)}">`;
  const inp = el.querySelector('input'); inp.focus(); inp.select();
  let done = false;
  const finish = keep => { if (done) return; done = true;
    const q = Math.round(Number(inp.value));
    if (keep && inp.value.trim() !== '' && q >= 0 && q !== Number(l.qty)) setQty(l.line_id, q - Number(l.qty || 0)); else renderCarts(); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finish(true); } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); } });
  inp.addEventListener('blur', () => finish(true));
}
document.addEventListener('dblclick', e => { const b = e.target.closest && e.target.closest('.qn[data-qid]'); if (b) { e.preventDefault(); editQty(b); } });
document.addEventListener('click', e => { if (!matchMedia('(pointer: coarse)').matches) return; const b = e.target.closest && e.target.closest('.qn[data-qid]'); if (b) editQty(b); });
function setQty(id, d){
  const l = S.carts.find(x => x.line_id === id); if (!l) return;
  const q = Number(l.qty || 0) + d;
  if (q <= 0) S.carts = S.carts.filter(x => x !== l); else l.qty = q;
  renderCarts();
  save('setCartQty', id, q);
}
function cartAdd(supplier, part, pn, url, qty){
  qty = Math.max(1, Number(qty) || 1);
  const ex = S.carts.find(l => l.supplier === supplier && String(l.part_number) === String(pn));
  if (ex) ex.qty = Number(ex.qty || 0) + qty;
  else S.carts.push({ line_id: uid('c'), supplier, part_number: pn, description: [part.manufacturer, part.part_number !== pn ? part.part_number : '', part.description].filter(Boolean).join(' · '), qty, url: url || '', project: '' });
  const l = ex || S.carts[S.carts.length - 1];
  save('addToCart', { line_id: l.line_id, supplier, part_number: pn, description: l.description, qty, url: url || '', project: '' });
  toast(`${qty} × ${pn} added to the ${supName(supplier)} cart`);
}

// ================================================================ calendar
let calM = null;
function renderCal(){
  const t = new Date(); if (!calM) calM = new Date(t.getFullYear(), t.getMonth(), 1);
  const y = calM.getFullYear(), mo = calM.getMonth();
  const first = new Date(y, mo, 1), start = new Date(y, mo, 1 - ((first.getDay() + 6) % 7));
  const name = first.toLocaleString('en-GB', { month: 'long', year: 'numeric' });
  const due = {};
  S.cards.filter(c => c.due && hit(c.title, c.description)).forEach(c => { const k = String(c.due).slice(0, 10); (due[k] = due[k] || []).push(c); });
  let g = `<div class="calbar"><button class="key sm" data-act="cal" data-d="-1">◀</button><div class="hdr">${esc(name)}</div><button class="key sm" data-act="cal" data-d="1">▶</button><button class="key sm" data-act="cal" data-d="0">TODAY</button></div><div class="calgrid">` +
    ['MON','TUE','WED','THU','FRI','SAT','SUN'].map(x => `<div class="dh">${x}</div>`).join('');
  const tk = ymd(t);
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    if (i === 35 && d.getMonth() !== mo) break;
    const k = ymd(d);
    g += `<div class="d ${d.getMonth() !== mo ? 'x' : ''} ${k === tk ? 't' : ''}">${d.getDate()}${(due[k] || []).map(c => `<div class="ev"${labelsOf(c)[0] ? ` style="border-left-color:${labColor(labelsOf(c)[0])}"` : ''} data-open="card" data-id="${esc(c.card_id)}">${esc(short(c.title))}</div>`).join('')}</div>`;
  }
  $('cal').innerHTML = g + '</div><div class="sub" style="margin-top:10px">Cards with a due date show on their day. Set the date in the card.</div>';
}
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// ================================================================ detail panel
const dr = $('dr');
function closePanel(){ delete $('drb').dataset.card; dr.classList.remove('open'); document.body.classList.remove('cmodal'); closeColMenu(); open = null; saveUI(); }
// the card window is a big window in the middle; every other panel stays at the side
function sideMode(){ { const da = $('dra'); if (da) da.style.display = ''; } dr.classList.remove('modal'); document.body.classList.remove('cmodal'); $('drh').classList.remove('plain'); $('drx').textContent = 'CLOSE'; }
function openPanel(type, id){
  open = { type, id };
  $('drm').style.display = type === 'card' || type === 'model' ? '' : 'none';
  { const da = $('dra'); if (da) da.style.display = type === 'card' ? 'inline-flex' : ''; }   // archive key: board cards only
  if (type === 'card') cardPanel(id);
  if (type === 'part') partPanel(id);
  if (type === 'model') modelPanel(id);
  if (type === 'labels') { labelsPanel(); return; }
  dr.classList.add('open'); saveUI();
}
function cardPanel(id){
  const c = S.cards.find(x => x.card_id === id); if (!c) return closePanel();
  // page 1.33: a redraw of the card that is already open keeps the card window exactly where it was
  // (a label, a move, a tick or a new answer from Google redraws the window); another card opens at the top
  const bdy = $('drb'), same = bdy.dataset.card === id && dr.classList.contains('open'), top0 = same ? bdy.scrollTop : 0;
  dr.classList.add('modal'); document.body.classList.add('cmodal');
  $('drh').innerHTML = `<button class="key sm lk" data-act="cd-list">${esc(listName(c.list_id))} ▾</button>`;
  $('drh').classList.add('plain'); $('drx').textContent = '×';
  const labs = labelsOf(c);
  const editing = cardPanel.edit === id;
  const ex = (cardPanel.extra || {})[id] || [];
  const groups = clGroups(id).filter(g => g.items.length || ex.includes(g.key));
  const atts = (S.attachments || []).filter(a => a.card_id === id);
  // feed on the right: comments, plus activity when "Show details" is on
  // newest on top. Dates only have minutes, so two lines in the same minute keep their Sheet order reversed
  // (a later row is newer). Page 1.29: before, same-minute comments showed oldest first.
  const feed = S.comments.filter(x => x.card_id === id).map((x, i) => ({ k: 'c', date: String(x.date || ''), x, i }));
  if (cardPanel.details) {
    (S.activity || []).filter(a => a.card_id === id).forEach((a, i) => feed.push({ k: 'a', date: String(a.date || ''), x: a, i }));
    if (c.created) feed.push({ k: 'a', date: String(c.created), x: { text: 'card created' }, i: -1 });
  }
  feed.sort((a, b) => b.date.localeCompare(a.date) || (a.k === b.k ? b.i - a.i : a.k === 'c' ? -1 : 1));
  const ds = dueState(c);
  const dateKey = c.due
    ? `<button class="key sm dk ${ds}" data-act="cd-dates">${esc(dueText(c.due))}${c.due_time ? ', ' + esc(c.due_time) : ''}${c.repeat ? ' ↻' : ''}${c.remind ? ' ⏰' : ''}${truthy(c.complete) ? ' · DONE' : ''} ▾</button>`
    : c.start ? `<button class="key sm dk" data-act="cd-dates">START ${esc(dueText(c.start))} ▾</button>` : '';
  $('drb').innerHTML = `
  ${c.cover_id ? `<div class="mcov">${imgTag(c.cover_id)}</div>` : ''}
  <div class="cgrid"><div class="cleft">
    <div class="ttlrow"><span class="ok${truthy(c.complete) ? ' on' : ''}" data-act="complete" data-id="${esc(c.card_id)}" title="Mark complete"></span><textarea class="ttl" id="f-title" rows="1">${esc(c.title)}</textarea></div>
    <div class="crow labrow"><div><div class="lab">Labels</div><div class="keys" id="cd-labs">${labRowHtml(c)}</div></div></div>
    <div class="keys ckeys"><button class="key sm" data-act="cd-add">+ ADD ▾</button><button class="key sm" data-act="cd-att">📎 ATTACHMENT</button></div>
    ${dateKey ? `<div class="crow"><div><div class="lab">${c.due ? 'Due date' : 'Dates'}</div><div class="keys">${dateKey}</div></div></div>` : ''}
    <div class="sech dsech"><span>☰ Description</span>${editing ? `<div class="tb" id="fmtbar"><button data-act="dfmt" data-k="bold" title="Bold (Ctrl/⌘ B)"><b>B</b></button><button data-act="dfmt" data-k="italic" title="Italic (Ctrl/⌘ I)"><i>I</i></button><button data-act="dfmt" data-k="underline" title="Underline (Ctrl/⌘ U)"><u>U</u></button><span class="sep"></span>${TCOL.map(k => `<button data-act="dfmt" data-k="${k}" title="${k}"><span class="sw" style="background:${THEX[k]}"></span></button>`).join('')}<button data-act="dfmt" data-k="plain" title="Normal colour"><span class="sw nc"></span></button><span class="sep"></span><button data-act="dfmt" data-k="list" title="Bullet list">•&#8202;≡</button><button data-act="dfmt" data-k="clear" title="Clear formatting">T̸</button></div>` : c.description ? '<button class="key sm" data-act="editdesc">EDIT</button>' : ''}</div>
    ${editing ? `<div id="f-desc" class="ed" contenteditable="true" spellcheck="true">${edHtml(c.description)}</div><div class="keys" style="margin-top:6px"><button class="key sm" data-act="savedesc">SAVE</button><button class="key sm" data-act="canceldesc">CANCEL</button></div>`
      : c.description ? `<div class="desc cdesc" data-act="editdesc">${richText(c.description)}</div>`: `<div class="dbox" data-act="editdesc">Add a more detailed description…</div>`}
    ${c.email ? `<div class="sech"><span>✉ Email</span><a class="key sm" href="${MAIL}${encodeURIComponent(c.email)}" target="_blank" style="text-decoration:none">OPEN IN GMAIL</a></div>` : ''}
    ${groups.map(g => clHtml(id, g)).join('')}
    ${atts.length || c.cover_id || c.attachments || c.trello_url ? attHtml(c) : ''}
    <input type="file" id="attfile" multiple style="display:none">
  </div>
  <div class="cright">
    <div class="sech"><span>💬 Comments and activity</span><button class="key sm" data-act="cd-details">${cardPanel.details ? 'HIDE DETAILS' : 'SHOW DETAILS'}</button></div>
    <textarea id="f-com" rows="2" placeholder="Write a comment…"></textarea>
    <div class="keys" style="margin:6px 0 10px"><button class="key sm" data-act="comment">SAVE</button></div>
    ${feed.map(f => f.k === 'a' ? `<div class="act">${esc(f.x.text)}<div class="when">${esc(f.date)}</div></div>`
      : cardPanel.cedit === f.x.comment_id
      ? `<div class="cmt"><textarea id="f-cedit" rows="3">${esc(f.x.text)}</textarea><div class="keys" style="margin-top:4px"><button class="key sm" data-act="csave" data-id="${esc(f.x.comment_id)}">SAVE</button><button class="key sm" data-act="ccancel">CANCEL</button></div></div>`
      : `<div class="cmt"><div class="desc">${richText(f.x.text)}</div><div class="when">${esc(f.date)} · <a data-act="cedit" data-id="${esc(f.x.comment_id)}">Edit</a> · <a data-act="cdel" data-id="${esc(f.x.comment_id)}">Delete</a></div></div>`).join('')}
  </div></div>`;
  bdy.dataset.card = id; bdy.scrollTop = top0;
  if (c.cover_id) { needPics([c.cover_id]); sharpenCover(c); }
  if (editing) fitDesc();
  const t = $('f-title');
  const fit = () => { const k = bdy.scrollTop; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; bdy.scrollTop = k; };
  fit(); requestAnimationFrame(() => { if (t.isConnected) fit(); });
  t.oninput = fit;
  t.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); t.blur(); } };
  t.onblur = () => { const v = t.value.trim(); if (v && v !== c.title) { c.title = v; render(); save('updateCard', id, { title: v }); } };
  $('attfile').onchange = e => { [...e.target.files].forEach(f => uploadAtt(c, f)); e.target.value = ''; };
  $('drb').querySelectorAll('.ci-add').forEach(inp => inp.onkeydown = ev => { if (ev.key !== 'Enter' || !inp.value.trim()) return;
    const max = Math.max(0, ...S.checklist.filter(i => i.card_id === id).map(i => Number(i.order) || 0));
    const it = { item_id: uid('i'), card_id: id, text: inp.value.trim(), done: false, order: max + 1, checklist: inp.dataset.cl };
    S.checklist.push(it); save('addItem', Object.assign({}, it)); const k = inp.dataset.cl; cardPanel(id); render();
    fillTitles(it.text, t => { it.text = t; save('updateItem', it.item_id, { text: t }); refreshCard(id); });
    const again = [...$('drb').querySelectorAll('.ci-add')].find(x => x.dataset.cl === k); if (again) again.focus(); });
}
try { cardPanel.details = !!localStorage.getItem('ammo-details'); } catch (_) {}
// description editor (page 1.29): the box fills the card window down to its bottom and grows with the text,
// so it never scrolls inside; a long text makes the whole card window scroll instead.
function fitDesc() {
  const ed = $('f-desc'), bd = $('drb'); if (!ed || !bd) return;
  if (!ed.__wired) { ed.__wired = true;
    try { document.execCommand('defaultParagraphSeparator', false, 'div'); } catch (_) {}
    ed.addEventListener('input', fitDesc);
    ed.addEventListener('keyup', fmtState); ed.addEventListener('mouseup', fmtState);
    ed.addEventListener('paste', e => { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain')); });
    bd.querySelectorAll('#fmtbar button').forEach(k => k.onmousedown = ev => ev.preventDefault()); }
  const keep = bd.scrollTop, br = bd.getBoundingClientRect();
  const dr = bd.closest('.dr'), full = window.innerWidth <= 700 || !dr;
  const bottom = full ? window.innerHeight : Math.min(window.innerHeight, dr.getBoundingClientRect().top + window.innerHeight * 0.92);
  const top = ed.getBoundingClientRect().top - br.top + keep;          // box top inside the scrolling body
  ed.style.minHeight = Math.max(160, bottom - br.top - top - 64) + 'px'; // down to the window bottom, leave room for SAVE / CANCEL
  bd.scrollTop = keep;
}
window.addEventListener('resize', () => { if ($('f-desc')) fitDesc(); });
const la = r => r ? (r.right !== undefined ? { x: r.left, y: r.bottom + 4 } : r) : { x: 20, y: 80 };   // box under the key, left edge on the key
// small boxes that open from the card window keys
function cdLabelsHtml(c){
  const labs = labelsOf(c);
  return `<div class="mh">LABELS</div>` + LABS().map((l, i) => `<button class="lrow" data-act="label" data-n="${esc(l.name)}"><i style="background:${l.color}"></i>${esc(l.name)}<b>${labs.includes(l.name) ? '✓' : ''}</b><em>${i + 1}</em></button>`).join('')
    + `<hr><button class="lrow" data-act="editlabels">EDIT LABELS…</button>`;
}
function cdDatesHtml(c){
  const d10 = v => esc(String(v || '').slice(0, 10));
  const tom = (() => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); })();
  return `<div class="mh">DATES</div><div class="mf dates">
    <label class="dl">Start date</label><div class="drow"><input type="checkbox" id="dt-s1" ${c.start ? 'checked' : ''}><input type="date" id="dt-s" value="${d10(c.start)}" ${c.start ? '' : 'disabled'}></div>
    <label class="dl">Due date</label><div class="drow"><input type="checkbox" id="dt-d1" checked><input type="date" id="dt-d" value="${c.due ? d10(c.due) : tom}"><input type="time" id="dt-t" value="${esc(c.due_time || '')}"></div>
    <label class="dl">Repeat</label><select id="dt-r">${REPEATS.map(([v, t]) => `<option value="${v}" ${(c.repeat || '') === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <label class="dl">Reminder</label><select id="dt-m">${[['', 'none'], ['1h', '1 hour before (email)'], ['1d', '1 day before (email)']].map(([v, t]) => `<option value="${v}" ${(c.remind || '') === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <div class="keys" style="margin-top:10px"><button class="key sm" data-act="cd-dsave" style="flex:1">SAVE</button><button class="key sm" data-act="cd-dclear" style="flex:1">REMOVE</button></div></div>`;
}
function cdDatesWire(){
  [['dt-s1', ['dt-s']], ['dt-d1', ['dt-d', 'dt-t']]].forEach(([b, fs]) => { const x = $(b); if (!x) return;
    x.onchange = () => fs.forEach(f => $(f).disabled = !x.checked); fs.forEach(f => $(f).disabled = !x.checked); });
}
function cdOpenDates(c, at){ popMenu(cdDatesHtml(c), at, { dates: '1' }); cdDatesWire(); }
function setDates(c, v){
  const was = { due: c.due || '', time: c.due_time || '' };
  const ch = {};
  ['start', 'due', 'due_time', 'repeat', 'remind'].forEach(k => { if ((c[k] || '') !== (v[k] || '')) { c[k] = v[k] || ''; ch[k] = c[k]; } });
  if (!Object.keys(ch).length) return;
  if ('due' in ch || 'due_time' in ch || 'remind' in ch) ch.reminded = '';
  render(); if (open && open.type === 'card' && open.id === c.card_id) cardPanel(c.card_id);
  save('updateCard', c.card_id, ch);
  if ('due' in ch) logAct(c.card_id, c.due ? 'due date ' + dueText(c.due) : 'due date removed');
  if (c.remind && !c.due) toast('Set a due date too: the email goes before it');
  else if (c.repeat && !c.due) toast('Tip: set a due date, the next one is counted from it');
}
// ---- attachments
const isImg = a => /^image\//.test(a.kind || '') || /\.(jpe?g|png|gif|webp|heic)$/i.test(a.name || '');
function attHtml(c){
  const as = (S.attachments || []).filter(a => a.card_id === c.card_id);
  return `<div class="win"><div class="hdr">Attachments</div>
    ${as.map(a => `<div class="att"><span>${a.file_id ? (isImg(a) ? '🖼' : '📄') : `<img class="fv" src="${fav(a.url)}" alt="" onerror="this.outerHTML='🔗'">`}</span><a class="an" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.name || a.url)}</a>`
      + `${a.file_id && isImg(a) ? `<button class="key sm" data-act="attcover" data-id="${esc(a.att_id)}">COVER</button>` : ''}<button class="key sm" data-act="attmenu" data-id="${esc(a.att_id)}">⋯</button></div>`).join('')}
    ${c.cover_id ? '<div class="att"><span class="an sub">This card has a cover picture.</span><button class="key sm" data-act="nocover">REMOVE COVER</button></div>' : ''}
    <div class="keys" style="margin-top:8px"><button class="key sm" data-act="attfile">+ FILE / PHOTO</button><button class="key sm" data-act="attlink">+ LINK</button></div>
    ${(c.attachments || c.trello_url) ? `<div class="desc" style="margin-top:8px">${richText([c.attachments, c.trello_url ? 'Trello: ' + c.trello_url : ''].filter(Boolean).join('\n'))}</div>` : ''}</div>`;
}
function uploadAtt(c, f){
  if (f.size > 20 * 1024 * 1024) { toast(f.name + ' is bigger than 20 MB'); return; }
  const r = new FileReader();
  r.onload = () => { toast('Uploading ' + f.name + '…');
    save('uploadFile', { att_id: uid('a'), card_id: c.card_id, name: f.name }, r.result).then(row => {
      if (!row) return; (S.attachments = S.attachments || []).push(row); logAct(c.card_id, 'attached ' + f.name);
      render(); if (open && open.type === 'card' && open.id === c.card_id) cardPanel(c.card_id); toast(f.name + ' attached'); }); };
  r.readAsDataURL(f);
}
// ---- checklists: items are grouped by their checklist name ('' = the first one, shown as Checklist)
function clGroups(id){
  const items = S.checklist.filter(i => i.card_id === id).sort(byOrder), g = [], idx = {};
  items.forEach(i => { const k = i.checklist || ''; if (!(k in idx)) { idx[k] = g.length; g.push({ key: k, items: [] }); } g[idx[k]].items.push(i); });
  ((cardPanel.extra || {})[id] || []).forEach(k => { if (!(k in idx)) { idx[k] = g.length; g.push({ key: k, items: [] }); } });
  if (!g.length) g.push({ key: '', items: [] });
  return g;
}
function clHtml(id, g){
  const n = g.items.length, d = g.items.filter(i => truthy(i.done)).length, name = g.key || 'Checklist';
  return `<div class="win cl" data-cl="${esc(g.key)}"><div class="hdr">${esc(name)}${n ? ` ${d}/${n}` : ''}</div><button class="key sm clm" data-act="clmenu" data-cl="${esc(g.key)}">⋯</button>
    ${n ? `<div class="pbar"><i style="width:${Math.round(100 * d / n)}%"></i></div>` : ''}
    ${g.items.map(i => `<div class="ci ${truthy(i.done) ? 'd' : ''}" data-iid="${esc(i.item_id)}"><span class="grip" data-grip="${esc(i.item_id)}" title="Drag">⠿</span><div class="bx" data-act="tick" data-id="${esc(i.item_id)}"></div><span class="tx">${richText(i.text)}</span><span class="x" data-act="itemmenu" data-id="${esc(i.item_id)}">⋯</span></div>`).join('')}
    <div class="frow" style="margin-top:8px"><input class="ci-add" data-cl="${esc(g.key)}" placeholder="Add an item, then Enter"></div></div>`;
}
// drag the ⠿ grip (mouse or finger) to change the order inside one checklist
let CLD = null;
document.addEventListener('pointerdown', e => {
  const gr = e.target.closest && e.target.closest('[data-grip]'); if (!gr) return;
  e.preventDefault();
  const row = gr.closest('.ci'), box = row.closest('.cl');
  CLD = { row, box, id: gr.dataset.grip }; row.classList.add('dragging');
  try { gr.setPointerCapture(e.pointerId); } catch (_) {}
});
document.addEventListener('pointermove', e => {
  if (!CLD) return; e.preventDefault();
  const under = document.elementFromPoint(e.clientX, e.clientY), r = under && under.closest && under.closest('.ci');
  if (!r || r === CLD.row || r.closest('.cl') !== CLD.box) return;
  const b = r.getBoundingClientRect();
  CLD.box.insertBefore(CLD.row, e.clientY < b.top + b.height / 2 ? r : r.nextSibling); CLD.moved = true;
});
function clEnd(){
  if (!CLD) return; const d = CLD; CLD = null; d.row.classList.remove('dragging');
  const ids = [...d.box.querySelectorAll('.ci[data-iid]')].map(x => x.dataset.iid);
  const its = ids.map(x => S.checklist.find(i => i.item_id === x)).filter(Boolean);
  const slots = its.map(i => Number(i.order) || 0).sort((a, b) => a - b);
  its.forEach((i, k) => { if (Number(i.order) !== slots[k]) { i.order = slots[k]; save('updateItem', i.item_id, { order: i.order }); } });
  if (d.moved) noClick = Date.now();
}
document.addEventListener('pointerup', clEnd);
document.addEventListener('pointercancel', clEnd);   // the phone took the touch (scroll): end the grip drag, or the page stays "busy"
// ---- history
function actHtml(c){
  const all = (S.activity || []).filter(a => a.card_id === c.card_id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (!all.length) return '';
  const show = cardPanel.allAct === c.card_id ? all : all.slice(0, 10);
  return `<div class="win"><div class="hdr">Activity</div>${show.map(a => `<div class="act">${esc(a.date)} · ${esc(a.text)}</div>`).join('')}
    ${all.length > show.length ? `<div class="keys" style="margin-top:6px"><button class="key sm" data-act="actall">SHOW ALL ${all.length}</button></div>` : ''}</div>`;
}
function modelPanel(id){
  const m = modelOf(id); if (!m) return closePanel();
  const vs = versions(m), ed = modelPanel.edit === id;
  sideMode(); $('drh').textContent = 'Component';
  const rows = p => [['Mouser', 'mouser'], ['Farnell', 'farnell'], ['RS', 'rs'], [p.other_supplier || 'Other', 'other']]
    .filter(([n, f]) => f !== 'other' || p.other_pn || p.other_url);
  if (m.pic_id) needPics([m.pic_id]);
  const big = m.pic_id ? (picSrc(m.pic_id) ? imgTag(m.pic_id) : (m.thumb_id && picSrc(m.thumb_id) ? `<img data-pic="${esc(m.pic_id)}" src="${picSrc(m.thumb_id)}" alt="">` : imgTag(m.pic_id)))
    : `<span class="none">${importing[m.model_id] ? 'Getting the picture…' : 'No picture'}</span>`;
  $('drb').innerHTML = `
  <div class="win">${ed ? `
    <div class="frow"><span>NAME</span><input id="m-name" value="${esc(m.name)}"></div>
    <div class="frow"><span>MAKER</span><input id="m-manufacturer" value="${esc(m.manufacturer || '')}"></div>
    <div class="frow"><span>NOTE</span><input id="m-note" value="${esc(m.note || '')}"></div>
    <div class="keys" style="margin-top:6px"><button class="key" data-act="savemodel">SAVE</button><button class="key" data-act="cancelmodel">CANCEL</button></div>`
    : `<div class="ttl" style="padding:0">${esc(m.name)}</div><div class="sub">${esc(m.manufacturer || (vs[0] && vs[0].manufacturer) || 'Manufacturer not set')}${m.note ? ' · ' + esc(m.note) : ''}</div>`}
  </div>
  <div class="win"><div class="bigpic">${big}</div>
    <div class="keys" style="margin-top:8px"><button class="key sm" data-act="addpic">ADD PICTURE</button><button class="key sm" data-act="linkpic">LINK</button>${m.thumb_id ? '<button class="key sm" data-act="delpic">REMOVE</button>' : ''}</div>
    <input type="file" id="picfile" accept="image/*" style="display:none">
  </div>
  <div class="win">${vs.map(p => `<div class="pver">
    <div class="vh"><span class="pn">${esc(p.part_number)}</span><span class="mf">${esc(p.description || '')}</span><button class="key sm" data-act="editver" data-pid="${esc(p.part_id)}">EDIT</button><button class="key sm" data-act="vmove" data-pid="${esc(p.part_id)}">MOVE TO…</button><button class="key sm" data-act="vdel" data-pid="${esc(p.part_id)}">DELETE</button></div>
    <table class="sup">${rows(p).map(([n, f]) => { const pn = p[f + '_pn'], url = p[f + '_url'], code = pn || (url ? 'link' : '');
      return `<tr><td>${esc(n === 'Farnell' ? 'Farnell UK' : n)}</td><td>${code ? (url ? `<a href="${esc(url)}" target="_blank">${esc(code)}</a>` : esc(code)) : '<span class="none">not set</span>'}</td>
      <td class="k">${code ? `<input type="number" min="1" value="1" id="q-${esc(p.part_id)}-${f}"><button class="key sm" data-act="cart" data-f="${f}" data-pid="${esc(p.part_id)}">+ CART</button>` : ''}</td></tr>`; }).join('')}</table>
    ${p.notes ? `<div class="desc" style="margin-top:6px">${richText(p.notes)}</div>` : ''}
  </div>`).join('')}
  </div>
  <div class="keys"><button class="key" data-act="addver">+ ADD VERSION</button>${ed ? '' : '<button class="key" data-act="editmodel">EDIT CARD</button>'}</div>`;
  $('picfile').onchange = e => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onload = () => putPicture(m.model_id, r.result, ''); r.readAsDataURL(f); } };
}

function partPanel(id){
  const p = S.parts.find(x => x.part_id === id); if (!p) return closePanel();
  sideMode(); $('drh').textContent = 'Part';
  const ed = partPanel.edit === id;
  const rows = [['Mouser', 'mouser'], ['Farnell', 'farnell'], ['RS', 'rs'], [p.other_supplier || 'Other', 'other']];
  const inp = (f, ph) => `<input id="p-${f}" value="${esc(p[f] || '')}" placeholder="${ph || ''}">`;
  $('drb').innerHTML = ed ? `
  <div class="win"><div class="hdr">Edit part</div>
    <div class="frow"><span>PART</span>${inp('part_number')}</div>
    <div class="frow"><span>MAKER</span>${inp('manufacturer')}</div>
    <div class="frow"><span>DESC</span>${inp('description')}</div>
  </div>
  <div class="win"><table class="sup"><tr><th>SUPPLIER</th><th>PART NUMBER</th><th>LINK</th></tr>
    ${rows.map(([n, f]) => `<tr><td>${f === 'other' ? inp('other_supplier', 'Other') : n}</td><td>${inp(f + '_pn')}</td><td>${inp(f + '_url', 'https://…')}</td></tr>`).join('')}</table></div>
  <div class="win"><div class="hdr">Notes</div><textarea id="p-notes" rows="3">${esc(p.notes || '')}</textarea></div>
  <div class="keys"><button class="key" data-act="savepart">SAVE</button><button class="key" data-act="cancelpart">CANCEL</button>${backKey(p)}</div>` : `
  <div class="win"><div class="ttl" style="padding:0">${esc(p.part_number)}</div><div class="sub">${esc(p.manufacturer || 'Manufacturer not set')}${p.description ? ' · ' + esc(p.description) : ''}</div></div>
  <div class="win"><table class="sup"><tr><th>SUPPLIER</th><th>PART NUMBER</th><th>PRICE</th><th></th></tr>
    ${rows.filter(([n, f]) => f !== 'other' || p.other_pn || p.other_url).map(([n, f]) => { const pn = p[f + '_pn'], url = p[f + '_url'];
      const code = pn || (url ? 'link' : '');
      return `<tr><td>${esc(n === 'Farnell' ? 'Farnell UK' : n)}</td><td>${code ? (url ? `<a href="${esc(url)}" target="_blank">${esc(code)}</a>` : esc(code)) : '<span class="none">not set</span>'}</td><td class="none">—</td>
      <td class="k">${code ? `<input type="number" min="1" value="1" id="q-${f}"><button class="key sm" data-act="cart" data-f="${f}">+ CART</button>` : ''}</td></tr>`; }).join('')}
  </table><div class="sub" style="margin-top:8px">Missing supplier numbers: ask Claude to find them. Prices: weekly check, later.</div></div>
  ${p.notes ? `<div class="win"><div class="hdr">Notes</div><div class="desc">${richText(p.notes)}</div></div>` : ''}
  <div class="keys"><button class="key" data-act="editpart">EDIT</button>${backKey(p)}</div>`;
}
const cardOfPart = p => p.model_id && (S.models || []).some(m => m.model_id === p.model_id) ? p.model_id : 'v:' + p.part_id;
const backKey = p => `<button class="key" data-act="tomodel" data-id="${esc(cardOfPart(p))}">◀ CARD</button>`;

let arcTab = 'cards';
function archivedPanel(){
  open = { type: 'archived' }; sideMode(); $('drh').textContent = 'Archived'; $('drm').style.display = 'none';
  $('drb').innerHTML = '<div class="sub">Loading…</div>'; dr.classList.add('open');
  RUN('getArchived').then(r => {
    if (!open || open.type !== 'archived') return;
    const old = Array.isArray(r), cards = old ? r : r.cards, lists = old ? [] : r.lists;
    archivedPanel.data = { cards, lists, old };
    drawArchived();
  }).catch(e => { $('drb').innerHTML = `<div class="sub">Could not load: ${esc(e.message || e)}</div>`; });
}
function drawArchived(){
  const d = archivedPanel.data; if (!d) return;
  const q = ($('arcq') && $('arcq').value || '').trim().toLowerCase();
  const name = id => { const l = S.lists.find(x => x.list_id === id) || d.lists.find(x => x.list_id === id); return l ? l.name : 'a closed list'; };
  const tab = (t, n) => `<button class="key sm ${arcTab === t ? 'on' : ''}" data-act="arctab" data-t="${t}">${n}</button>`;
  let rows;
  if (arcTab === 'cards') {
    const cs = d.cards.filter(r => !q || String(r.title).toLowerCase().includes(q));
    rows = cs.length ? cs.map(r => `<div class="arc"><div class="t">${esc(short(r.title))}<small>from ${esc(name(r.list_id))}${r.updated ? ' · ' + esc(r.updated) : ''}</small></div><div class="k2"><button class="key sm" data-act="restore" data-id="${esc(r.card_id)}" data-l="${esc(r.list_id)}">RESTORE</button>${d.old ? '' : `<button class="key sm" data-act="delcard" data-id="${esc(r.card_id)}">DELETE</button>`}</div></div>`).join('') : '<div class="sub">No archived cards.</div>';
  } else {
    const ls = d.lists.filter(r => !q || String(r.name).toLowerCase().includes(q));
    rows = d.old ? '<div class="sub">Archived lists need the new Code.gs (paste it and make a new version).</div>'
      : ls.length ? ls.map(r => `<div class="arc"><div class="t">${esc(r.name)}<small>${r.cards} cards</small></div><div class="k2"><button class="key sm" data-act="restorelist" data-id="${esc(r.list_id)}">RESTORE</button><button class="key sm" data-act="dellist" data-id="${esc(r.list_id)}">DELETE</button></div></div>`).join('') : '<div class="sub">No archived lists.</div>';
  }
  const had = document.activeElement && document.activeElement.id === 'arcq';
  $('drb').innerHTML = `<div class="tabs">${tab('cards', 'CARDS')}${tab('lists', 'LISTS')}</div><div class="frow"><input id="arcq" placeholder="Search…" value="${esc(q)}"></div><div class="win">${rows}</div>
    <div class="sub">RESTORE puts it back on the board. DELETE removes it for ever. Old Trello cards are in the Archive tab of the Sheet.</div>`;
  const inp = $('arcq'); inp.oninput = drawArchived; if (had) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
}
// ---- the Labels editor (side panel)
function labelsPanel(){
  open = { type: 'labels' }; sideMode(); $('drh').textContent = 'Labels'; $('drm').style.display = 'none';
  const L = LABS(), P = labelsPanel.pal;
  $('drb').innerHTML = `<div class="win lbed">${L.map((l, i) => `<div class="lbr" data-i="${i}"><span class="lgrip" data-lgrip="${i}" title="Drag to change the number">⠿</span><span class="lbk">${i + 1}</span>
      <button class="lbsw" style="background:${l.color}" data-act="lb-col" data-i="${i}" aria-label="Colour"></button>
      <input class="lbn" data-i="${i}" value="${esc(l.name)}" maxlength="30" enterkeyhint="done">${l.auto ? '<span class="lbauto" title="Cards in a Waiting list get this label">AUTO</span>' : ''}
      <button class="lbx" data-act="lb-del" data-i="${i}" aria-label="Delete label">×</button></div>
      ${P === i ? `<div class="lbpal">${LAB_PAL.map(c => `<button style="background:${c}" class="${c === l.color ? 'on' : ''}" data-act="lb-pick" data-i="${i}" data-c="${c}" aria-label="${c}"></button>`).join('')}</div>` : ''}`).join('')}
    <div class="keys" style="margin-top:10px">${L.length < 9 ? '<button class="key sm" data-act="lb-add">+ ADD LABEL</button>' : ''}<span class="sub" style="margin-left:8px">${L.length} of 9</span></div>
    <div class="sub" style="margin-top:10px">Drag ⠿ to change the number key. A new name changes that label on every card. AUTO: cards in a Waiting list get this label.</div></div>`;
  dr.classList.add('open');
  $('drb').querySelectorAll('.lbn').forEach(inp => {
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } if (e.key === 'Escape') { e.stopPropagation(); inp.value = LABS()[Number(inp.dataset.i)].name; inp.blur(); } };
    inp.onblur = () => labRename(Number(inp.dataset.i), inp.value);
  });
}
labelsPanel.pal = -1;
// a label's name on every card that has it (old → new, or old → removed when nu is '')
function labOnCards(old, nu){
  S.cards.forEach(c => { const labs = labelsOf(c); if (!labs.includes(old)) return;
    const next = nu ? labs.map(x => x === old ? nu : x).filter((x, i, a) => a.indexOf(x) === i) : labs.filter(x => x !== old);
    c.labels = next.join(', '); save('updateCard', c.card_id, { labels: c.labels }); });
  FILT.labels = nu ? FILT.labels.map(x => x === old ? nu : x) : FILT.labels.filter(x => x !== old);
  try { localStorage.setItem('ammo-filter', JSON.stringify(FILT)); } catch (_) {}
}
function labRename(i, v){
  const L = LABS(), l = L[i]; if (!l) return;
  v = String(v || '').replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
  if (v === l.name) return;
  if (!v) { labelsPanel(); return; }
  if (L.some((x, j) => j !== i && x.name.toLowerCase() === v.toLowerCase())) { toast(`There is already a label "${v}".`); labelsPanel(); return; }
  const old = l.name; l.name = v; setLABS(L); labOnCards(old, v); render(); labelsPanel();
}
function labDelete(i){
  const L = LABS(), l = L[i]; if (!l) return;
  const n = S.cards.filter(c => labelsOf(c).includes(l.name)).length;
  if (!confirm(`Delete the label "${l.name}"?` + (n ? ` It is removed from ${n} card${n > 1 ? 's' : ''}.` : ''))) return;
  L.splice(i, 1); setLABS(L); labOnCards(l.name, ''); labelsPanel.pal = -1; render(); labelsPanel();
}
function labAdd(){
  const L = LABS(); if (L.length >= 9) return;
  let n = 'New label', k = 2; while (L.some(x => x.name === n)) n = 'New label ' + k++;
  L.push({ name: n, color: '#6A839B' }); setLABS(L); labelsPanel();
  const inp = $('drb').querySelector(`.lbn[data-i="${L.length - 1}"]`); if (inp) { inp.focus(); inp.select(); }
}
// drag ⠿ (mouse or finger) to change the order, so the number keys change
let LBD = null;
document.addEventListener('pointerdown', e => {
  const g = e.target.closest && e.target.closest('[data-lgrip]'); if (!g) return;
  e.preventDefault(); const row = g.closest('.lbr'); LBD = { row, box: row.parentElement }; row.classList.add('dragging');
  try { g.setPointerCapture(e.pointerId); } catch (_) {}
});
document.addEventListener('pointermove', e => {
  if (!LBD) return; e.preventDefault();
  const u = document.elementFromPoint(e.clientX, e.clientY), r = u && u.closest && u.closest('.lbr');
  if (!r || r === LBD.row || r.parentElement !== LBD.box) return;
  const b = r.getBoundingClientRect(); LBD.box.insertBefore(LBD.row, e.clientY < b.top + b.height / 2 ? r : r.nextSibling); LBD.moved = true;
});
function lbEnd(){
  if (!LBD) return; const d = LBD; LBD = null; d.row.classList.remove('dragging');
  if (!d.moved) return;
  const L = LABS(), order = [...d.box.querySelectorAll('.lbr')].map(r => L[Number(r.dataset.i)]).filter(Boolean);
  labelsPanel.pal = -1; setLABS(order); render(); labelsPanel(); noClick = Date.now();
}
document.addEventListener('pointerup', lbEnd);
document.addEventListener('pointercancel', lbEnd);
function keyHelp(){
  open = { type: 'help' }; sideMode(); $('drh').textContent = 'Keyboard shortcuts'; $('drm').style.display = 'none';
  const k = [...LABS().map((l, i) => [String(i + 1), 'Label "' + l.name + '" on or off']), ['Z', 'Undo'], ['/', 'Search'], ['Esc', 'Close'], ['?', 'This list']];
  $('drb').innerHTML = `<div class="win"><div class="sub" style="margin-bottom:8px">Point at a card (or open it), then press its number. Change the labels in ⋯ > Labels.</div><table class="keyhelp">${k.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table></div>`;
  dr.classList.add('open');
}

// ================================================================ clicks
document.addEventListener('click', e => {
  if (Date.now() - noClick < 500) { e.preventDefault(); e.stopPropagation(); return; }
  if (colMenuEl && !e.target.closest('.cmenu') && !e.target.closest('.cm') && !e.target.closest('#drm')) closeColMenu();
  // click on a column name: rename it in place
  const sh = e.target.closest('.col[data-sup]>.hdr:not(.edit)');
  if (sh && !dr.classList.contains('open')) { renameSup(sh.parentElement.dataset.sup); return; }
  const hd = e.target.closest('.col>.hdr[draggable]');
  if (hd && !dr.classList.contains('open')) {
    const c = hd.parentElement, k = c.dataset.list !== undefined ? 'list' : 'cat';
    renameCol(k, k === 'list' ? c.dataset.list : c.dataset.cat); return;
  }
  const a = e.target.closest('[data-act]');
  const o = e.target.closest('[data-open]');
  // click away from the panel closes it
  const dbl = e.detail > 1;   // 2nd click of a double-click: do not undo what the 1st click did
  if (dr.classList.contains('open') && !e.target.closest('#dr') && !e.target.closest('#menu') && !e.target.closest('#menubtn') && !e.target.closest('.cmenu') && !e.target.closest('#toast') && !o) { if (dbl) return; closePanel(); if (!a) return; }
  if (o && !a && dbl) return;
  if (o && !a) { cardPanel.edit = null; partPanel.edit = null; modelPanel.edit = null; openPanel(o.dataset.open, o.dataset.id); return; }
  if (!a) return;
  const act = a.dataset.act;
  if (dbl && /^(complete|arcard|tick|label|labtext|lb-pick|lb-del|fl-label|fl-due|fl-open)$/.test(act)) return;
  const c = open && open.type === 'card' ? S.cards.find(x => x.card_id === open.id) : null;
  const p = a.dataset.pid ? S.parts.find(x => x.part_id === a.dataset.pid) : open && open.type === 'part' ? S.parts.find(x => x.part_id === open.id) : null;
  const m = open && open.type === 'model' ? modelOf(open.id) : null;
  if (act === 'colmenu') { if (colMenuEl && colMenuEl.dataset.for === a.dataset.id) { closeColMenu(); return; } openColMenu(a); colMenuEl.dataset.for = a.dataset.id; return; }
  if (act === 'colrename') { closeColMenu(); if (a.dataset.kind === 'sup') renameSup(a.dataset.id); else renameCol(a.dataset.kind, a.dataset.id); return; }
  if (act === 'undo') { runUndo(); return; }
  if (act === 'sortcols' || act === 'alwayscols') { $('menu').classList.remove('open'); const k = view === 'parts' ? 'cat' : 'list';
    if (act === 'sortcols') sortColsNow(k); else setColsAlways(k, !colsAlways(k)); return; }
  if (act === 'colsortnow') { const k = a.dataset.kind, id = a.dataset.id; closeColMenu(); if (k === 'list') sortList(id, 'name'); else sortModels(id); return; }
  if (act === 'colalways') { const k = a.dataset.kind, id = a.dataset.id, r = colRow(k, id); closeColMenu(); if (!r) return;
    r.auto_sort = !truthy(r.auto_sort); save(k === 'list' ? 'updateList' : 'updateCategory', id, { auto_sort: r.auto_sort });
    if (r.auto_sort) { if (k === 'list') sortList(id, 'name'); else sortModels(id); } else reCols(k); return; }
  if (act === 'cm-tpl') { const k = S.cards.find(x => x.card_id === a.dataset.id); closeColMenu(); if (!k) return;
    k.template = !truthy(k.template); save('updateCard', k.card_id, { template: k.template }); render(); if (open && open.type === 'card') cardPanel(open.id);
    toast(k.template ? 'Template: use it from the list ⋯ > NEW FROM TEMPLATE' : 'Not a template any more'); return; }
  if (act === 'lm-tpl') { const lid2 = a.dataset.id, ts = S.cards.filter(x => truthy(x.template));
    setMenu((ts.length ? ts.map(t => `<button data-act="lm-tpldo" data-kind="list" data-id="${esc(lid2)}" data-card="${esc(t.card_id)}">${esc(t.title)}</button>`).join('') : '<div class="mh">No templates yet. Card ⋯ > MAKE TEMPLATE.</div>')
      + `<hr><button data-act="lm-back" data-kind="list" data-id="${esc(lid2)}">◀ BACK</button>`); return; }
  if (act === 'lm-tpldo') { const t = S.cards.find(x => x.card_id === a.dataset.card), lid2 = a.dataset.id; closeColMenu(); if (!t) return;
    const nm = window.prompt('Title of the new card', t.title); if (!nm || !nm.trim()) return;
    const n = copyCard(t, nm.trim(), lid2, { check: true, labels: true, desc: true, att: true }, true); render(); if (n) openPanel('card', n.card_id); return; }
  if (act === 'attfile') { closeColMenu(); const f = $('attfile'); if (f) f.click(); return; }
  if (act === 'attlink' && c) { closeColMenu(); const u = window.prompt('Web address'); if (!u || !/^https?:\/\//.test(u.trim())) return;
    toast('Getting the page name…');
    RUN('linkTitle', u.trim()).catch(() => '').then(ti => {
    const nm = window.prompt('Name for the link', ti || u.trim().replace(/^https?:\/\/(www\.)?/, '').slice(0, 60)) || u.trim();
    const row = { att_id: uid('a'), card_id: c.card_id, name: nm, url: u.trim(), file_id: '', kind: 'link' };
    (S.attachments = S.attachments || []).push(row); save('addAttachment', Object.assign({}, row)); logAct(c.card_id, 'added link ' + nm); refreshCard(c.card_id); }); return; }
  if (act === 'attmenu') { popMenu(`<button data-act="attren" data-id="${esc(a.dataset.id)}">RENAME</button><button data-act="attdel" data-id="${esc(a.dataset.id)}">DELETE</button>`, a.getBoundingClientRect()); return; }
  const att = a.dataset.id && (S.attachments || []).find(x => x.att_id === a.dataset.id);
  if (act === 'attren' && att) { closeColMenu(); const nm = window.prompt('Name', att.name); if (!nm || !nm.trim()) return;
    att.name = nm.trim(); save('updateAttachment', att.att_id, { name: att.name }); if (open && open.type === 'card') cardPanel(open.id); return; }
  if (act === 'attdel' && att) { closeColMenu(); if (!window.confirm(`Delete "${att.name}"?` + (att.file_id ? ' The file goes to the Drive trash.' : ''))) return;
    S.attachments = S.attachments.filter(x => x !== att); save('deleteAttachment', att.att_id); logAct(att.card_id, 'removed ' + att.name); render(); if (open && open.type === 'card') cardPanel(open.id); return; }
  if (act === 'attcover' && att && c) { toast('Making the cover…'); makeCover(c, att).then(() => toast('Cover set')).catch(err => toast(String(err.message || err))); return; }
  if (act === 'nocover' && c) { c.cover_id = ''; save('removeCover', c.card_id); render(); cardPanel(c.card_id); return; }
  if (act === 'addcl' && c) { closeColMenu(); const has = clGroups(c.card_id).some(g => g.items.length) || ((cardPanel.extra || {})[c.card_id] || []).length;
    const nm = window.prompt('Name of the new checklist', has ? 'Checklist 2' : 'Checklist'); if (!nm || !nm.trim()) return;
    ((cardPanel.extra = cardPanel.extra || {})[c.card_id] = cardPanel.extra[c.card_id] || []).push(nm.trim()); cardPanel(c.card_id);
    const inp = [...$('drb').querySelectorAll('.ci-add')].find(x => x.dataset.cl === nm.trim()); if (inp) inp.focus(); return; }
  if (act === 'clmenu') { popMenu(`<button data-act="clren" data-cl="${esc(a.dataset.cl)}">RENAME</button><button data-act="cldel" data-cl="${esc(a.dataset.cl)}">DELETE</button>`, a.getBoundingClientRect()); return; }
  if ((act === 'clren' || act === 'cldel') && c) {
    const key = a.dataset.cl, its = S.checklist.filter(i => i.card_id === c.card_id && (i.checklist || '') === key); closeColMenu();
    const ex = (cardPanel.extra || {})[c.card_id] || [];
    if (act === 'clren') { const nm = window.prompt('Name of the checklist', key || 'Checklist'); if (!nm || !nm.trim()) return;
      its.forEach(i => { i.checklist = nm.trim(); save('updateItem', i.item_id, { checklist: i.checklist }); });
      const j = ex.indexOf(key); if (j >= 0) ex[j] = nm.trim();
    } else {
      if (its.length && !window.confirm(`Delete the checklist "${key || 'Checklist'}" and its ${its.length} items?`)) return;
      S.checklist = S.checklist.filter(i => !its.includes(i)); its.forEach(i => save('deleteItem', i.item_id));
      const j = ex.indexOf(key); if (j >= 0) ex.splice(j, 1);
      if (its.length) undoable('Checklist deleted.', () => { its.forEach(i => { S.checklist.push(i); save('addItem', Object.assign({}, i)); }); if (open && open.type === 'card') cardPanel(open.id); render(); });
    }
    cardPanel(c.card_id); render(); return; }
  if (act === 'itemmenu') { popMenu(`<button data-act="itemcard" data-id="${esc(a.dataset.id)}">MAKE CARD</button><button data-act="delitem" data-id="${esc(a.dataset.id)}">DELETE</button>`, a.getBoundingClientRect()); return; }
  if (act === 'itemcard' && c) { const it = S.checklist.find(x => x.item_id === a.dataset.id); closeColMenu(); if (!it) return;
    const n = addCard(c.list_id, it.text); if (!n) return; logAct(n.card_id, `made from a checklist item of "${c.title}"`);
    S.checklist = S.checklist.filter(x => x !== it); save('deleteItem', it.item_id); cardPanel(c.card_id); render(); toast('Card made in ' + listName(c.list_id)); return; }
  if (act === 'cedit' && c) { cardPanel.cedit = a.dataset.id; cardPanel(c.card_id); const t = $('f-cedit'); if (t) t.focus(); return; }
  if (act === 'ccancel' && c) { cardPanel.cedit = null; cardPanel(c.card_id); return; }
  if (act === 'csave' && c) { const x = S.comments.find(k => k.comment_id === a.dataset.id), t = $('f-cedit').value.trim(); cardPanel.cedit = null;
    if (x && t && t !== x.text) { x.text = t; save('updateComment', x.comment_id, { text: t }); fillTitles(t, n => { x.text = n; save('updateComment', x.comment_id, { text: n }); refreshCard(c.card_id); }); } cardPanel(c.card_id); return; }
  if (act === 'cdel' && c) { const x = S.comments.find(k => k.comment_id === a.dataset.id); if (!x || !window.confirm('Delete this comment?')) return;
    S.comments = S.comments.filter(k => k !== x); save('deleteComment', x.comment_id); cardPanel(c.card_id); render(); return; }
  if (act === 'actall' && c) { cardPanel.allAct = c.card_id; cardPanel(c.card_id); return; }
  if (act === 'fl-label') { const v = a.dataset.v; setFilter(Object.assign({}, FILT, { labels: FILT.labels.includes(v) ? FILT.labels.filter(x => x !== v) : FILT.labels.concat(v) })); return; }
  if (act === 'fl-due') { const v = a.dataset.v; setFilter(Object.assign({}, FILT, { due: FILT.due.includes(v) ? FILT.due.filter(x => x !== v) : FILT.due.concat(v) })); return; }
  if (act === 'fl-open') { setFilter(Object.assign({}, FILT, { open: !FILT.open })); return; }
  if (act === 'fl-clear') { document.body.classList.remove('filtering'); setFilter({ labels: [], due: [], open: false }); return; }
  if (act === 'qa-add') { const t = $('qa-t'); if (t && t.value.trim()) { if (!dupOK(t.value)) return; addCard(inboxId(), t.value, true); closeColMenu(); render(); toast('Added to Inbox'); } return; }
  if (act === 'qa-x') { closeColMenu(); return; }
  if (act === 'arcard') { const k = S.cards.find(x => x.card_id === a.dataset.id); if (k) archiveCard(k); return; }
  if (act === 'labtext') { if (o) openPanel(o.dataset.open, o.dataset.id); return; }   // labels on a card: open the card
  if (act === 'pages') { popMenu(Object.keys(PAGES).map(v => `<button data-act="gopage" data-v="${v}">${v === view ? '● ' : ''}${PAGES[v]}</button>`).join(''), la(a.getBoundingClientRect())); return; }
  if (act === 'gopage') { closeColMenu(); showView(a.dataset.v); closePanel(); render(); saveUI(); return; }
  if (act === 'complete') { const k = S.cards.find(x => x.card_id === a.dataset.id); if (k) toggleComplete(k); return; }
  // ---- card window keys
  if (act === 'cd-list' && c) { popMenu(`<div class="mh">MOVE TO LIST</div>` + S.lists.slice().sort(byOrder).map(l => `<button data-act="cd-listto" data-l="${esc(l.list_id)}">${l.list_id === c.list_id ? '● ' : ''}${esc(l.name)}</button>`).join(''), la(a.getBoundingClientRect())); return; }
  if (act === 'cd-listto' && c) { closeColMenu(); if (a.dataset.l !== c.list_id) { moveCardTo(c.card_id, a.dataset.l, 'top'); if (open && open.id === c.card_id) cardPanel(c.card_id); } return; }
  if (act === 'cd-add' && c) { popMenu(`<div class="mh">ADD TO CARD</div><button data-act="cd-dates">◷ DATES</button><button data-act="addcl">☑ CHECKLIST</button>`, la(a.getBoundingClientRect())); return; }
  if (act === 'cd-ltog' && c) { toggleLabel(c, a.dataset.n); return; }
  if (act === 'cd-archive' && c) { archiveCard(c); return; }   // closes the window; the message has UNDO
  if (act === 'cd-labels' && c) { const at = colMenuEl && colMenuEl._at || a.getBoundingClientRect(); popMenu(cdLabelsHtml(c), la(at), { lab: '1' }); return; }
  if (act === 'cd-dates' && c) { cdOpenDates(c, la(a.closest('.cmenu') && colMenuEl && colMenuEl._at || a.getBoundingClientRect())); return; }
  if (act === 'cd-att' && c) { const at = a.closest('.cmenu') && colMenuEl && colMenuEl._at || a.getBoundingClientRect(); popMenu(`<div class="mh">ATTACH</div><button data-act="attfile">FILE / PHOTO…</button><button data-act="attlink">LINK…</button>`, la(at)); return; }
  if (act === 'cd-cover' && c) { const ims = (S.attachments || []).filter(x => x.card_id === c.card_id && x.file_id && isImg(x));
    popMenu(`<div class="mh">COVER</div>` + (ims.length ? ims.map(x => `<button data-act="attcover" data-id="${esc(x.att_id)}">${esc(x.name)}</button>`).join('') : '<div class="mh" style="text-transform:none">Attach a photo first, then pick it here.</div><button data-act="attfile">FILE / PHOTO…</button>')
      + (c.cover_id ? '<hr><button data-act="nocover">REMOVE COVER</button>' : ''), a.getBoundingClientRect()); return; }
  if (act === 'cd-dsave' && c) { const v = {
      start: $('dt-s1').checked ? $('dt-s').value : '', due: $('dt-d1').checked ? $('dt-d').value : '',
      due_time: $('dt-d1').checked && $('dt-d').value ? $('dt-t').value : '', repeat: $('dt-r').value, remind: $('dt-m').value };
    closeColMenu(); setDates(c, v); return; }
  if (act === 'cd-dclear' && c) { closeColMenu(); setDates(c, {}); return; }
  if (act === 'cd-details' && c) { cardPanel.details = !cardPanel.details; try { localStorage.setItem('ammo-details', cardPanel.details ? '1' : ''); } catch (_) {} cardPanel(c.card_id); return; }
  if (act === 'panelmenu') {
    if (colMenuEl) { closeColMenu(); return; }
    const at = a.getBoundingClientRect();
    if (c) openCardMenu(c, at);
    else if (m) popMenu(`<button data-act="mdel">DELETE CARD</button>`, at);
    return;
  }
  const mc = colMenuEl && colMenuEl.dataset.card ? S.cards.find(x => x.card_id === colMenuEl.dataset.card) : null;
  if (act === 'cm-move' && mc) { setMenu(cardMoveForm(mc)); return; }
  if (act === 'cm-copy' && mc) { setMenu(cardCopyForm(mc)); const n = $('cp-name'); n.focus(); n.select(); return; }
  if (act === 'cm-archive' && mc) { closeColMenu(); archiveCard(mc); return; }
  if (act === 'cm-moveto' && mc) { const l = $('mv-list').value; closeColMenu(); moveCardTo(mc.card_id, l, a.dataset.pos); return; }
  if (act === 'cm-copydo' && mc) { const keep = { check: $('cp-check').checked, labels: $('cp-labels').checked, desc: $('cp-desc').checked };
    const nm = $('cp-name').value.trim(), l = $('cp-list').value; closeColMenu(); copyCard(mc, nm, l, keep); return; }
  const lid = a.dataset.kind === 'list' ? a.dataset.id : null;
  if (act === 'lm-top' && lid) { closeColMenu(); const t = window.prompt('Title of the new card (it goes at the top)'); if (t && t.trim() && dupOK(t)) { addCard(lid, t, true); render(); } return; }
  if (act === 'lm-sort' && lid) { setMenu(['due', 'created', 'name'].map(by => `<button data-act="lm-sortdo" data-kind="list" data-id="${esc(lid)}" data-by="${by}">${by === 'due' ? 'DUE DATE' : by === 'created' ? 'DATE CREATED' : 'NAME'}</button>`).join('') + `<hr><button data-act="lm-back" data-kind="list" data-id="${esc(lid)}">◀ BACK</button>`); return; }
  if (act === 'lm-sortdo' && lid) { closeColMenu(); sortList(lid, a.dataset.by); return; }
  if (act === 'lm-moveall' && lid) { setMenu(S.lists.slice().sort(byOrder).filter(l => l.list_id !== lid).map(l => `<button data-act="lm-movealldo" data-kind="list" data-id="${esc(lid)}" data-to="${esc(l.list_id)}">${esc(l.name)}</button>`).join('') + `<hr><button data-act="lm-back" data-kind="list" data-id="${esc(lid)}">◀ BACK</button>`); return; }
  if (act === 'lm-movealldo' && lid) { closeColMenu(); moveAll(lid, a.dataset.to); return; }
  if (act === 'lm-back' && lid) { setMenu(listMenuHtml(lid)); return; }
  if (act === 'lm-copy' && lid) { closeColMenu(); copyList(lid); return; }
  if (act === 'lm-archall' && lid) { closeColMenu(); archiveAll(lid); return; }
  if (act === 'keyhelp') { $('menu').classList.remove('open'); keyHelp(); return; }
  if (act === 'editlabels') { $('menu').classList.remove('open'); closeColMenu(); labelsPanel(); return; }
  if (act === 'lb-col') { labelsPanel.pal = labelsPanel.pal === Number(a.dataset.i) ? -1 : Number(a.dataset.i); labelsPanel(); return; }
  if (act === 'lb-pick') { const L = LABS(), i = Number(a.dataset.i); if (L[i]) { L[i].color = a.dataset.c; setLABS(L); labelsPanel.pal = -1; labelsPanel(); render(); } return; }
  if (act === 'lb-del') { labDelete(Number(a.dataset.i)); return; }
  if (act === 'lb-add') { labAdd(); return; }
  if (act === 'arctab') { arcTab = a.dataset.t; drawArchived(); return; }
  if (act === 'delcard') {
    const r = archivedPanel.data.cards.find(x => x.card_id === a.dataset.id);
    if (!window.confirm(`Delete "${r ? r.title : 'this card'}" for ever? This cannot be undone.`)) return;
    archivedPanel.data.cards = archivedPanel.data.cards.filter(x => x !== r); drawArchived(); save('deleteCard', a.dataset.id); return;
  }
  if (act === 'dellist') {
    const r = archivedPanel.data.lists.find(x => x.list_id === a.dataset.id);
    if (!window.confirm(`Delete the list "${r ? r.name : ''}"${r && r.cards ? ` and its ${r.cards} cards` : ''} for ever? This cannot be undone.`)) return;
    archivedPanel.data.lists = archivedPanel.data.lists.filter(x => x !== r); drawArchived(); save('deleteList', a.dataset.id); return;
  }
  if (act === 'restorelist') {
    archivedPanel.data.lists = archivedPanel.data.lists.filter(x => x.list_id !== a.dataset.id); drawArchived(); toast('List restored');
    save('updateList', a.dataset.id, { archived: false }).then(() => load()); return;
  }
  if (act === 'vdel' && p) {
    if (!window.confirm(`Delete the version ${p.part_number} for ever?`)) return;
    const mid = open && open.type === 'model' ? open.id : null;
    S.parts = S.parts.filter(x => x !== p); save('deletePart', p.part_id); renderParts();
    if (mid && modelOf(mid)) modelPanel(mid); else closePanel(); return;
  }
  if (act === 'vmove' && p) {
    const here = cardOfPart(p);
    const opts = S.categories.slice().sort(byOrder).map(k => { const ms = models().filter(x => x.category_id === k.category_id && x.model_id !== here).sort(byOrder);
      return ms.length ? `<optgroup label="${esc(k.name)}">${ms.map(x => `<option value="${esc(x.model_id)}">${esc(x.name)}</option>`).join('')}</optgroup>` : ''; }).join('');
    popMenu(`<div class="mh">MOVE ${esc(p.part_number)} TO</div><div class="mf"><select id="vm-to">${opts}</select><div class="keys"><button class="key sm" data-act="vmovedo" data-pid="${esc(p.part_id)}">MOVE</button></div></div>`, a.getBoundingClientRect());
    return;
  }
  if (act === 'vmovedo' && p) {
    const t = modelOf($('vm-to').value); closeColMenu(); if (!t) return;
    const mid = open && open.type === 'model' ? open.id : null;
    realModel(t).then(r => { p.model_id = r.model_id; p.category_id = r.category_id; save('updatePart', p.part_id, { model_id: r.model_id, category_id: r.category_id });
      renderParts(); toast(`${p.part_number} moved to ${r.name}`); if (mid && modelOf(mid)) modelPanel(mid); else openPanel('model', r.model_id); });
    return;
  }
  if (act === 'mdel' && m) {
    closeColMenu();
    const vs = versions(m);
    if (!window.confirm(vs.length > (m.virtual ? 1 : 0) ? `Delete the card "${m.name}" and its ${vs.length} versions for ever?` : `Delete the card "${m.name}" for ever?`)) return;
    vs.forEach(v => save('deletePart', v.part_id));
    S.parts = S.parts.filter(x => !vs.includes(x));
    if (!m.virtual) { S.models = S.models.filter(x => x.model_id !== m.model_id); save('deleteModel', m.model_id); }
    closePanel(); renderParts(); toast('Card deleted'); return;
  }
  if (act === 'coldelete') { closeColMenu(); if (a.dataset.kind === 'sup') supDelete(a.dataset.id); else deleteCol(a.dataset.kind, a.dataset.id); return; }
  if (act === 'addsup') { supAdd(); return; }
  if (act === 'colmove' && a.dataset.kind === 'sup') { closeColMenu(); const cols = cartCols(); supMove(a.dataset.id, cols.indexOf(a.dataset.id) + Number(a.dataset.d)); return; }
  if (act === 'colmove') {
    const k = a.dataset.kind, id = a.dataset.id, i = colRows(k).findIndex(r => colIdOf(k, r) === id);
    moveCol(k, id, i + Number(a.dataset.d));
    const b = document.querySelector(`.col[data-${k}="${CSS.escape(id)}"] .cm`);   // keep the menu open on the moved column
    if (b) { openColMenu(b); colMenuEl.dataset.for = id; b.closest('.col').scrollIntoView({ block: 'nearest', inline: 'nearest' }); } else closeColMenu();
    return;
  }
  if (act === 'composer') { composer = a.dataset.l; composerFocus = true; renderBoard(); }
  if (act === 'nocomposer') { composer = null; renderBoard(); }
  if (act === 'addlist') {
    const name = window.prompt('Name of the new list'); if (!name || !name.trim()) return;
    const l = { list_id: uid('l'), name: name.trim(), order: Math.max(0, ...S.lists.map(x => Number(x.order))) + 1 };
    S.lists.push(l); renderBoard(); save('addList', Object.assign({}, l));
  }
  if (act === 'label' && c) { toggleLabel(c, a.dataset.n); if (colMenuEl && colMenuEl.dataset.lab) setMenu(cdLabelsHtml(c)); }
  if (act === 'editdesc' && c && !e.target.closest('a[href]')) { cardPanel.edit = c.card_id; cardPanel(c.card_id); const ed = $('f-desc'); ed.focus(); const r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); }
  if (act === 'dfmt' && c) { fmtDesc(a.dataset.k); return; }
  if (act === 'canceldesc' && c) { cardPanel.edit = null; cardPanel(c.card_id); }
  if (act === 'savedesc' && c) { c.description = edText($('f-desc')); cardPanel.edit = null; cardPanel(c.card_id); render(); save('updateCard', c.card_id, { description: c.description });
    fillTitles(c.description, t => { c.description = t; save('updateCard', c.card_id, { description: t }); refreshCard(c.card_id); }); }
  if (act === 'tick') { const i = S.checklist.find(x => x.item_id === a.dataset.id); i.done = !truthy(i.done); cardPanel(open.id); render(); save('updateItem', i.item_id, { done: i.done }); }
  if (act === 'delitem') { closeColMenu(); const it = S.checklist.find(x => x.item_id === a.dataset.id); if (!it) return;
    S.checklist = S.checklist.filter(x => x !== it); cardPanel(open.id); render(); save('deleteItem', it.item_id);
    undoable('Checklist item deleted.', () => { S.checklist.push(it); if (open && open.type === 'card' && open.id === it.card_id) cardPanel(it.card_id); render(); save('addItem', Object.assign({}, it)); }); }
  if (act === 'comment' && c) { const t = $('f-com').value.trim(); if (!t) return;
    const x = { comment_id: uid('m'), card_id: c.card_id, date: new Date().toISOString().slice(0, 16).replace('T', ' '), text: t };
    S.comments.push(x); cardPanel(c.card_id); render(); save('addComment', Object.assign({}, x));
    fillTitles(x.text, t => { x.text = t; save('updateComment', x.comment_id, { text: t }); refreshCard(c.card_id); }); }
  if (act === 'archive' && c) archiveCard(c);
  if (act === 'addpart') {
    const pn = window.prompt('Part number'); if (!pn || !pn.trim()) return;
    const cat = a.dataset.c;
    const np = { part_id: uid('p'), category_id: cat, order: S.parts.filter(x => x.category_id === cat).length + 1, part_number: pn.trim(), manufacturer: '', description: '' };
    S.parts.push(np); renderParts(); save('addPart', Object.assign({}, np));
    partPanel.edit = np.part_id; openPanel('part', np.part_id);
  }
  if (act === 'addcat') {
    const name = window.prompt('Name of the new category'); if (!name || !name.trim()) return;
    const k = { category_id: uid('cat'), name: name.trim(), order: S.categories.length + 1, note: '', files: '' };
    S.categories.push(k); renderParts(); save('addCategory', Object.assign({}, k));
  }
  if (act === 'editpart' && p) { partPanel.edit = p.part_id; partPanel(p.part_id); }
  if (act === 'cancelpart' && p) { partPanel.edit = null; partPanel(p.part_id); }
  if (act === 'savepart' && p) {
    const patch = {};
    ['part_number','manufacturer','description','mouser_pn','mouser_url','farnell_pn','farnell_url','rs_pn','rs_url','other_supplier','other_pn','other_url','notes'].forEach(f => { const el = $('p-' + f); if (el) patch[f] = el.value.trim(); });
    Object.assign(p, patch); partPanel.edit = null; partPanel(p.part_id); renderParts(); save('updatePart', p.part_id, patch);
  }
  if (act === 'cart' && p) {
    const f = a.dataset.f, sup = f === 'mouser' ? 'Mouser' : f === 'farnell' ? 'Farnell' : f === 'rs' ? 'RS' : (p.other_supplier || 'Other');
    const q = $('q-' + p.part_id + '-' + f) || $('q-' + f);
    cartAdd(sup, p, p[f + '_pn'] || p.part_number, p[f + '_url'], q ? q.value : 1);
  }
  if (act === 'tomodel') { partPanel.edit = null; openPanel('model', a.dataset.id); }
  if (act === 'editver' && p) { partPanel.edit = p.part_id; openPanel('part', p.part_id); }
  if (act === 'editmodel' && m) { modelPanel.edit = m.model_id; modelPanel(m.model_id); }
  if (act === 'cancelmodel' && m) { modelPanel.edit = null; modelPanel(m.model_id); }
  if (act === 'savemodel' && m) {
    const patch = { name: $('m-name').value.trim() || m.name, manufacturer: $('m-manufacturer').value.trim(), note: $('m-note').value.trim() };
    realModel(m).then(r => { Object.assign(r, patch); modelPanel.edit = null; openPanel('model', r.model_id); renderParts(); save('updateModel', r.model_id, patch); });
  }
  if (act === 'addver' && m) {
    const pn = window.prompt('Part number of the new version'); if (!pn || !pn.trim()) return;
    realModel(m).then(r => {
      const np = { part_id: uid('p'), category_id: r.category_id, model_id: r.model_id, order: S.parts.filter(x => x.model_id === r.model_id).length + 1, part_number: pn.trim(), manufacturer: r.manufacturer || '', description: '' };
      S.parts.push(np); renderParts(); save('addPart', Object.assign({}, np));
      partPanel.edit = np.part_id; openPanel('part', np.part_id);
    });
  }
  if (act === 'addmodel') {
    const pn = window.prompt('Part number (the card gets this name, you can change it with EDIT CARD)'); if (!pn || !pn.trim()) return;
    const cat = a.dataset.c, mm = { model_id: uid('m'), category_id: cat, order: models().filter(x => x.category_id === cat).length + 1, name: pn.trim(), manufacturer: '', note: '' };
    const np = { part_id: uid('p'), category_id: cat, model_id: mm.model_id, order: 1, part_number: pn.trim(), manufacturer: '', description: '' };
    (S.models = S.models || []).push(mm); S.parts.push(np); renderParts();
    save('addModel', Object.assign({}, mm)); save('addPart', Object.assign({}, np));
    partPanel.edit = np.part_id; openPanel('part', np.part_id);
  }
  if (act === 'addpic' && m) $('picfile').click();
  if (act === 'linkpic' && m) {
    const url = window.prompt('Web address of the picture (right-click the picture > Copy image address)'); if (!url || !/^https?:\/\//.test(url.trim())) return;
    linkPicture(m, url.trim());
  }
  if (act === 'delpic' && m && !m.virtual) {
    if (!window.confirm('Remove the picture from ' + m.name + '?')) return;
    const r = S.models.find(x => x.model_id === m.model_id); r.thumb_id = ''; r.pic_id = ''; r.picture_url = '';
    modelPanel(m.model_id); renderParts(); save('removePicture', m.model_id);
  }
  if (act === 'qty') setQty(a.dataset.id, Number(a.dataset.d));
  if (act === 'ca-open') { cartComp = a.dataset.s; renderCarts(); const u = $('ca-u'); if (u) u.focus(); return; }
  if (act === 'ca-x') { cartComp = null; renderCarts(); return; }
  if (act === 'ca-mkey') { askMouserKey(); return; }
  if (act === 'ca-add') { cartNew(a.dataset.s); return; }
  const cl = a.dataset.id && act.startsWith('cl-') ? S.carts.find(x => x.line_id === a.dataset.id) : null;
  if (act === 'cl-menu' && cl) { if (colMenuEl) { closeColMenu(); return; } cartLineMenu(cl, a.getBoundingClientRect()); return; }
  if (act === 'cl-edit' && cl) { closeColMenu();
    const nm = window.prompt('Name', cl.description || cl.part_number); if (nm === null) return;
    const nt = window.prompt('Note (empty = no note)', cl.project || ''); if (nt === null) return;
    const ch = {}; if (nm.trim() !== String(cl.description || '')) ch.description = cl.description = nm.trim(); if (nt.trim() !== String(cl.project || '')) ch.project = cl.project = nt.trim();
    if (Object.keys(ch).length) { save('updateCart', cl.line_id, ch); renderCarts(); } return; }
  if (act === 'cl-move' && cl) { closeColMenu(); const from = cl.supplier; cl.supplier = a.dataset.s; save('updateCart', cl.line_id, { supplier: cl.supplier }); renderCarts(); toast(`Moved to ${supName(cl.supplier)}`);
    return; }
  if (act === 'cl-del' && cl) { closeColMenu(); S.carts = S.carts.filter(x => x !== cl); renderCarts(); save('setCartQty', cl.line_id, 0);
    undoable('Cart line deleted.', () => { S.carts.push(cl); renderCarts(); save('addToCart', Object.assign({}, cl)); }); return; }
  if (act === 'bom') {
    const lines = S.carts.filter(l => l.supplier === a.dataset.s);
    const txt = lines.map(l => `${l.part_number},${l.qty}`).join('\n');
    open = { type: 'bom' }; sideMode(); $('drh').textContent = supName(a.dataset.s) + ' BOM';
    $('drb').innerHTML = `<div class="win"><div class="sub" style="margin-bottom:8px">Part number, quantity. Paste into the supplier's BOM or quick-order upload.</div><textarea id="bomtxt" rows="12">${esc(txt)}</textarea><div class="keys" style="margin-top:8px"><button class="key" data-act="copybom">COPY</button></div></div>`;
    dr.classList.add('open');
  }
  if (act === 'copybom') { const t = $('bomtxt'); t.select(); try { document.execCommand('copy'); toast('Copied'); } catch (_) {} }
  if (act === 'ordered') {
    const ids = S.carts.filter(l => l.supplier === a.dataset.s).map(l => l.line_id);
    if (!ids.length || !window.confirm(`Mark all ${ids.length} ${a.dataset.s} lines as ordered? They leave the cart and stay in the Sheet as history.`)) return;
    S.carts = S.carts.filter(l => !ids.includes(l.line_id)); renderCarts(); save('cartOrdered', ids);
  }
  if (act === 'archived') { $('menu').classList.remove('open'); archivedPanel(); }
  if (act === 'reload') { $('menu').classList.remove('open'); load(); }
  if (act === 'restore') {
    const id = a.dataset.id, l = a.dataset.l;
    const listId = S.lists.find(x => x.list_id === l) ? l : 'inbox';
    a.closest('.arc').remove(); toast('Card restored'); logAct(id, 'restored');
    save('updateCard', id, { archived: false, list_id: listId }).then(() => load().then(() => { if (open && open.type === 'archived') archivedPanel(); }));
  }
  if (act === 'cal') { const d = Number(a.dataset.d); calM = d === 0 ? null : new Date(calM.getFullYear(), calM.getMonth() + d, 1); renderCal(); saveUI(); }
});
// ---- keyboard shortcuts (computer): point at a card, or open it, then press the key
let hoverCard = null, hoverList = null;
document.addEventListener('mouseover', e => {
  const k = e.target.closest && e.target.closest('.card[draggable]'); hoverCard = k ? k.dataset.id : null;
  const l = e.target.closest && e.target.closest('.col[data-list]'); hoverList = l ? l.dataset.list : null;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target && /^ca-[uqn]$/.test(e.target.id || '') && cartComp) { e.preventDefault(); cartNew(cartComp); return; }
  if (e.key === 'Escape' && cartComp && e.target && /^ca-/.test(e.target.id || '')) { cartComp = null; renderCarts(); return; }
  if (e.key === 'Escape') { if (colMenuEl) closeColMenu(); else if (composer) { composer = null; renderBoard(); } else closePanel(); return; }
  const t = e.target;
  if (e.metaKey || e.ctrlKey || e.altKey || (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable))) return;
  if (!S) return;
  const k = e.key;
  if (k === '?') { e.preventDefault(); keyHelp(); return; }
  if (k === 'z' || k === 'Z') { e.preventDefault(); runUndo(); return; }
  if (k === '/') { e.preventDefault(); document.body.classList.add('searching'); $('q').focus(); return; }
  if (view !== 'board') return;
  const c = open && open.type === 'card' ? S.cards.find(x => x.card_id === open.id) : hoverCard ? S.cards.find(x => x.card_id === hoverCard) : null;
  if (!c) return;
  // point at a card (or open it) and press 1 to 9: that label on or off. No other card keys, so nothing can be archived by mistake.
  if (/^[1-9]$/.test(k)) { const l = LABS()[Number(k) - 1]; if (l) { e.preventDefault(); toggleLabel(c, l.name); } }
});
// right-click on a card (computer): the card menu
document.addEventListener('contextmenu', e => {
  if ('ontouchstart' in window && navigator.maxTouchPoints > 0) return;
  const k = e.target.closest && e.target.closest('.card[draggable]'); if (!k) return;
  const c = S && S.cards.find(x => x.card_id === k.dataset.id); if (!c) return;
  e.preventDefault(); openCardMenu(c, { x: e.clientX, y: e.clientY });
});
$('drx').onclick = closePanel;
$('fltbtn').onclick = () => { if (view !== 'board') { showView('board'); render(); saveUI(); } document.body.classList.toggle('filtering'); drawFilter(); };
const inboxId = () => (S.lists.find(l => l.list_id === 'inbox') || S.lists.slice().sort(byOrder)[0]).list_id;
$('qadd').onclick = e => { e.stopPropagation(); if (colMenuEl) { closeColMenu(); return; }
  popMenu(`<div class="mh">NEW CARD IN INBOX</div><form class="mf" id="qa-f" autocomplete="off"><input type="text" id="qa-t" enterkeyhint="done" placeholder="Title…"><div class="keys"><button class="key sm" data-act="qa-add" type="submit">ADD</button><button class="key sm" data-act="qa-x" type="button">×</button></div></form>`, $('qadd').getBoundingClientRect());
  $('qa-f').onsubmit = ev => { ev.preventDefault(); $('qa-f').querySelector('[data-act=qa-add]').click(); };
  $('qa-t').focus(); };
$('srchbtn').onclick = () => { document.body.classList.toggle('searching'); if (document.body.classList.contains('searching')) $('q').focus(); else { $('q').value = ''; query = ''; render(); } };
$('zoom').onclick = () => { const z = document.body.classList.toggle('zoomed'); $('zoom').textContent = z ? '+' : '−'; try { localStorage.setItem('ammo-zoom', z ? '1' : ''); } catch (_) {} };
try { if (localStorage.getItem('ammo-zoom')) { document.body.classList.add('zoomed'); $('zoom').textContent = '+'; } } catch (_) {}
$('menubtn').onclick = e => { e.stopPropagation();
  const k = view === 'parts' ? 'cat' : 'list', show = view === 'board' || view === 'parts';
  ['m-sort', 'm-always', 'm-hr'].forEach(x => $(x).style.display = show ? '' : 'none');
  $('m-always').textContent = (S && colsAlways(k) ? '☑' : '☐') + ' ALWAYS SORT COLUMNS A–Z';
  $('menu').classList.toggle('open'); };
document.addEventListener('mousedown', e => { if (!e.target.closest('#menu') && !e.target.closest('#menubtn')) $('menu').classList.remove('open'); });
const PAGES = { board: 'BOARD', parts: 'COMPONENTS', carts: 'CARTS', cal: 'CALENDAR' };
function showView(v){
  if (!$('v-' + v)) v = 'board';
  document.querySelectorAll('.nav .key').forEach(x => x.classList.toggle('on', x.dataset.v === v));
  const pb = $('pgbtn'); if (pb) pb.textContent = (PAGES[v] || 'BOARD') + ' ▾';
  document.querySelectorAll('.view').forEach(x => x.classList.remove('show'));
  view = v; composer = null; $('v-' + view).classList.add('show');
  document.body.className = document.body.className.replace(/\bv-\w+/g, '').trim() + ' v-' + v;
  if (v !== 'board') document.body.classList.remove('filtering');
}
document.querySelectorAll('.nav .key').forEach(k => k.onclick = () => { showView(k.dataset.v); closePanel(); render(); saveUI(); });
$('q').oninput = e => { query = e.target.value.trim().toLowerCase(); render(); };

// ---- phone: dots under the keys show which column is in view
function dots(){
  const box = view === 'board' ? $('board') : view === 'parts' ? $('parts') : view === 'carts' ? $('carts') : null;
  const d = $('dots');
  if (!box) { d.innerHTML = ''; return; }
  d.innerHTML = [...box.children].map(() => '<i></i>').join('');
  const lit = () => { const i = Math.round(box.scrollLeft / Math.max(1, box.clientWidth)); [...d.children].forEach((x, k) => x.classList.toggle('on', k === i)); };
  box.onscroll = lit; lit();
}

// ---- pictures: shrink, save, import from a web address
// a part shown on its own gets a real model first, so it can hold a picture or more versions
function realModel(m){
  if (!m.virtual) return Promise.resolve(S.models.find(x => x.model_id === m.model_id));
  const p = versions(m)[0];
  const r = { model_id: uid('m'), category_id: p.category_id, order: p.order, name: p.part_number, manufacturer: p.manufacturer || '', note: '' };
  (S.models = S.models || []).push(r); p.model_id = r.model_id;
  save('addModel', Object.assign({}, r)); save('updatePart', p.part_id, { model_id: r.model_id });
  if (open && open.type === 'model' && open.id === m.model_id) open.id = r.model_id;
  return Promise.resolve(r);
}
// ---- card covers. The card window shows the cover up to about 1,800 screen pixels wide on a sharp (retina) screen,
// so the copy is 1600 px on its longest side (it was 640 px until 1.27, which looked blocky in the card window).
const COVER_PX = 1600, COVER_Q = 0.86;
function makeCover(c, att){
  return RUN('getPictures', [att.file_id]).then(r => r[att.file_id] ? shrink(r[att.file_id], COVER_PX, COVER_Q) : Promise.reject(new Error('The picture cannot be read')))
    .then(small => save('saveCover', c.card_id, small).then(id => { if (!id) return;
      const old = c.cover_id; c.cover_id = id; PIC[id] = small;   // shown at once, no second download
      try { localStorage.setItem('ammo-pic-' + id, small); } catch (_) {}
      if (old) { delete PIC[old]; try { localStorage.removeItem('ammo-pic-' + old); } catch (_) {} }
      render(); if (open && open.type === 'card' && open.id === c.card_id) cardPanel(open.id); }));
}
// covers made before 1.27 are 640 px: when such a card is opened and it has exactly one picture attached
// (so we know which picture the cover came from), the cover is made again, once, from that picture
const coverTried = new Set();
function sharpenCover(c){
  if (coverTried.has(c.card_id)) return;
  const ims = (S.attachments || []).filter(x => x.card_id === c.card_id && x.file_id && isImg(x));
  if (ims.length !== 1) return;
  const id = c.cover_id, src = picSrc(id);
  if (!src) { setTimeout(() => { if (picSrc(id) && c.cover_id === id && open && open.id === c.card_id) sharpenCover(c); }, 2500); return; }
  coverTried.add(c.card_id);
  const im = new Image();
  im.onload = () => { if (Math.max(im.naturalWidth, im.naturalHeight) <= 640 && c.cover_id === id) makeCover(c, ims[0]).catch(() => {}); };
  im.src = src;
}
// longest side max px, JPEG on a light background (no black behind see-through PNGs)
function shrink(dataUrl, max, q){
  return new Promise((ok, fail) => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const g = c.getContext('2d'); g.fillStyle = '#EEF1F3'; g.fillRect(0, 0, c.width, c.height);
      g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height);
      ok(c.toDataURL('image/jpeg', q));
    };
    im.onerror = () => fail(new Error('This picture cannot be read'));
    im.src = dataUrl;
  });
}
const importing = {};
function putPicture(modelId, dataUrl, src){
  const m = modelOf(modelId); if (!m) return Promise.resolve();
  importing[modelId] = 1; if (open && open.id === modelId) modelPanel(modelId);
  return realModel(m).then(r => Promise.all([shrink(dataUrl, 320, 0.82), shrink(dataUrl, 1000, 0.82)]).then(([t, b]) =>
    save('savePicture', r.model_id, t, b, src).then(res => {
      if (!res || !res.thumb_id) { delete importing[modelId]; return; }
      PIC[res.thumb_id] = t; PIC[res.pic_id] = b;
      try { localStorage.setItem('ammo-pic-' + res.thumb_id, t); } catch (_) {}
      Object.assign(r, res); delete importing[modelId]; delete importing[r.model_id];
      renderParts(); if (open && (open.id === modelId || open.id === r.model_id)) modelPanel(r.model_id);
      toast('Picture saved');
    }))).catch(e => { delete importing[modelId]; toast('Picture not saved: ' + (e.message || e)); if (open && open.id === modelId) modelPanel(modelId); });
}
function linkPicture(m, url){
  importing[m.model_id] = 1; if (open && open.id === m.model_id) modelPanel(m.model_id);
  return RUN('fetchPicture', url).then(d => putPicture(m.model_id, d, url))
    .catch(e => { delete importing[m.model_id]; failed[m.model_id] = 1; toast('Could not get the picture for ' + m.name + ': ' + String(e.message || e).replace(/^Error: /, '') + '. Save it and use ADD PICTURE.'); if (open && open.id === m.model_id) modelPanel(m.model_id); });
}
// web addresses in the Models tab without a picture yet (Claude put them there): the script gets them all in one run.
// The result of each one is in the picture_status column of the Models tab.
const failed = {};
let importOn = false, importAt = 0;
function importNext(){
  if (importOn || !S || !S.models || Date.now() - importAt < 60000) return;
  const n = S.models.filter(x => x.picture_url && !x.thumb_id && !String(x.picture_status || '').startsWith('error')).length;
  if (!n) return;
  importOn = true; importAt = Date.now();
  toast('Getting ' + n + (n === 1 ? ' picture' : ' pictures') + '…');
  RUN('importPictures').then(r => {
    if (r && r.busy) return;   // another device is doing it
    toast((r.done || 0) + ' saved' + (r.failed ? ', ' + r.failed + ' failed (see picture_status in the Models tab)' : '') + (r.left ? ', ' + r.left + ' still to do' : ''));
    load();
  }).catch(e => toast('Pictures: ' + String(e.message || e).replace(/^Error: /, '')))
    .then(() => { importOn = false; });
}

// ---- remember where you are on this device, so a reload (the phone does this when it wakes the page) opens at the same place
const UI_KEY = 'ammo-ui', DATA_KEY = 'ammo-data';
function scrolls(){
  const k = { left: {}, cols: {}, panel: $('drb').scrollTop };
  ['board', 'parts', 'carts'].forEach(v => { const el = $(v); k.left[v] = el.scrollLeft;
    el.querySelectorAll('.col').forEach((cEl, i) => { const b = cEl.querySelector('.cards'); if (b && b.scrollTop) k.cols[v + i] = b.scrollTop; }); });
  return k;
}
function saveUI(){
  if (!S) return;   // nothing on screen yet: keep what was saved before
  const o = Object.assign({ view, t: Date.now(), cal: calM ? calM.getTime() : null,
    open: open && (open.type === 'card' || open.type === 'part' || open.type === 'model') ? open : null }, scrolls());
  try { localStorage.setItem(UI_KEY, JSON.stringify(o)); } catch (_) {}
}
function restoreUI(){
  let o = null; try { o = JSON.parse(localStorage.getItem(UI_KEY) || 'null'); } catch (_) {}
  if (!o) return;
  if (o.view && o.view !== view) { showView(o.view); render(); }
  const put = () => ['board', 'parts', 'carts'].forEach(v => { const el = $(v);
    if (o.left && o.left[v] != null) el.scrollLeft = o.left[v];
    el.querySelectorAll('.col').forEach((cEl, i) => { const b = cEl.querySelector('.cards'); if (b && o.cols && o.cols[v + i] != null) b.scrollTop = o.cols[v + i]; }); });
  put(); requestAnimationFrame(put);   // twice: the phone sets the column width a moment after the first draw
  // an open card or part comes back only if it was open in the last hour
  if (o.open && Date.now() - o.t < 3600000) {
    const ok = o.open.type === 'card' ? S.cards.some(c => c.card_id === o.open.id) : o.open.type === 'model' ? !!modelOf(o.open.id) : S.parts.some(p => p.part_id === o.open.id);
    if (ok) { openPanel(o.open.type, o.open.id); $('drb').scrollTop = o.panel || 0; }
  }
}
// app shortcuts: ?view=carts (or parts, cal, board) opens that page, ?new=1 opens a new card in Inbox. Done once.
function launch(){
  if (launch.done) return; launch.done = true;
  let q; try { q = new URLSearchParams(location.search); } catch (_) { return; }
  const v = q.get('view'); if (v && /^(board|parts|carts|cal)$/.test(v)) { showView(v); render(); }
  if (q.get('new') === '1' && S.lists.some(l => l.list_id === 'inbox')) {
    showView('board'); composer = 'inbox'; render();
    const c = document.querySelector('.col[data-list="inbox"]'); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' });
    setTimeout(() => { const i = $('newcard'); if (i) i.focus(); }, 60);
  }
}
let saveT = null;
document.addEventListener('scroll', () => { clearTimeout(saveT); saveT = setTimeout(saveUI, 400); }, true);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveUI(); });
window.addEventListener('pagehide', saveUI);

$('ver').innerHTML = `PAGE v${PAGE_VERSION}<br>${PAGE_DATE}`;
// show the saved page at once, before the data comes in, so the board does not flash first
try { const o = JSON.parse(localStorage.getItem(UI_KEY) || 'null'); if (o && o.cal) calM = new Date(o.cal); if (o && o.view) showView(o.view); } catch (_) {}
// show the board stored on this device at once (it is replaced by the new data in a moment)
(function fromDevice(){
  let d = null; try { d = JSON.parse(localStorage.getItem(DATA_KEY) || 'null'); } catch (_) {}
  if (!d || !Array.isArray(d.cards) || !Array.isArray(d.lists)) return;
  try {
    lastJson = JSON.stringify(Object.assign({}, d, { loaded: '' }));
    d.cards.forEach(c => c.order = Number(c.order || 0));
    S = d; S.attachments = S.attachments || []; S.activity = S.activity || []; S.settings = S.settings || {};
    S.categories = S.categories.filter(k => !truthy(k.archived));
    { const live = new Set(S.lists.map(l => l.list_id)); S.cards = S.cards.filter(c => live.has(c.list_id)); }
    render(); restoreUI(); launch();
    setState();
    const T = window.AMMO_T || (window.AMMO_T = {}); T.boardMs = Math.round(performance.now() - (T.t0 || 0)); T.board = 'device';
  } catch (e) { S = null; lastJson = ''; }
})();
load();
// ---- live updates (page 1.28): while the page is in view it asks Google every 4 s if something changed,
// and at once when the page comes back into view or the window gets the focus.
// A change counts as seen only when the new board has arrived: a read that fails is tried again at the next check.
// The checks never stop for an open add-card box or a save (before 1.28 an open add-card box stopped them, so a
// phone could show an old board for a day). New data waits only while you touch, drag or type in a text box.
// A failed check waits a bit longer each time (4 s up to 1 minute) and the label says OFFLINE.
let stampOK = true, stampBusy = false, stampFails = 0, nextCheck = 0, hiddenAt = 0;
function checkFailed(){ stampFails++; nextCheck = Date.now() + Math.min(60000, 2000 * Math.pow(2, stampFails)); }
function checkStamp(force){
  if (!stampOK || stampBusy || document.visibilityState !== 'visible') return;
  if (!force && Date.now() < nextCheck) return;
  stampBusy = true;
  RUNT(15000, 'getStamp').then(s => {
    stampBusy = false; netDown = false;
    if (loadBusy || held) { setState(); return; }    // a new board is on its way or waits for you to stop
    if (force || s !== loadedStamp) {
      wantStamp = s;
      load().then(ok => { if (ok) { stampFails = 0; nextCheck = 0; } else if (!pending) checkFailed(); });
    } else { stampFails = 0; nextCheck = 0; lastGood = Date.now(); setState(); }   // the board on screen is the newest
  }).catch(e => {
    stampBusy = false;
    // only a Code.gs without getStamp stops the checks (then the page reloads every 2 minutes)
    if (/function not found|not a function|Not allowed/i.test(String(e && e.message || e))) { stampOK = false; return; }
    checkFailed();
    if (netErr(e)) { netDown = true; setState(); }
  });
}
setTimeout(() => checkStamp(false), 3000);
setInterval(() => checkStamp(false), 4000);
// back in view (phone app opened again, tab shown): show CHECKING… if it was away for a while, send waiting writes, check at once
function backInView(){
  if (hiddenAt && Date.now() - hiddenAt > 60000) { lastGood = 0; setState(); }
  hiddenAt = 0; retryOut(); nextCheck = 0; checkStamp(true);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') backInView(); else hiddenAt = Date.now(); });
window.addEventListener('pageshow', e => { if (e.persisted) { hiddenAt = hiddenAt || 1; backInView(); } });
window.addEventListener('focus', () => checkStamp(false));
// safety net: read the whole board every 5 minutes while in view (every 2 minutes with an old Code.gs without getStamp)
let lastFull = Date.now();
setInterval(() => {
  if (document.visibilityState !== 'visible' || typing()) return;
  if (Date.now() - lastFull >= (stampOK ? 300000 : 120000)) { lastFull = Date.now(); load(); }
}, 30000);
// page 1.32: a new version was installed (see index.html): reload to it once nothing is being typed, dragged or saved
window.ammoReloadSoon = function () {
  toast('New version: updating…');
  const go = () => { if (pending || typing() || userActive() || cardPanel.edit) { setTimeout(go, 1500); return; }
    try { saveUI(); } catch (_) {} location.reload(); };
  setTimeout(go, 800);
};
// watchdog: while in view, the board must have been checked in the last 90 s; if not, check now
setInterval(() => {
  if (document.visibilityState !== 'visible' || stampBusy || loadBusy || pending) return;
  if (lastGood && Date.now() - lastGood > 90000) { nextCheck = 0; stampFails = 0; checkStamp(true); }
}, 15000);
// tap on the state label: send waiting writes now, or check the board now
document.getElementById('state').addEventListener('click', () => { if (pending) retryOut(); else { nextCheck = 0; checkStamp(true); } });
