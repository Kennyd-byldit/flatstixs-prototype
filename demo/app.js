const IMG = {
  hero: 'https://dks.scene7.com/is/image/GolfGalaxy/25SCNMSTDSLCTNWPRPTRD?fit=constrain&fmt=webp&hei=900&op_sharpen=1&qlt=85&wid=900',
  face: 'https://www.scottycameron.com/media/uhoop0kj/2025studiostyle_newport2_face.jpg',
  back: 'https://www.scottycameron.com/media/l14fu02r/2025studiostyle_newport2_back.jpg',
  profile: 'https://www.scottycameron.com/media/50hldg4t/2025studiostyle_newport2_pp.jpg'
};

const state = {
  route: 'home',
  tab: 'following',
  inboxView: 'list',
  putters: [
    { id: 'newport', brand: 'Scotty Cameron', model: 'Studio Style Newport 2', status: 'Open to Trade', condition: 'Good+', img: IMG.hero, owner: '@rollcollector' }
  ],
  myPutters: []
};

const app = document.querySelector('#app');
const navButtons = [...document.querySelectorAll('.bottom-nav button')];

function setRoute(route) {
  state.route = route;
  navButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.route === route));
  render();
}

function openDetail() {
  state.route = 'detail';
  navButtons.forEach((btn) => btn.classList.remove('active'));
  render();
}

function accountMenu() {
  state.route = 'account';
  navButtons.forEach((btn) => btn.classList.remove('active'));
  render();
}

function photo(src, cls = 'hero-photo') {
  return `<div class="photo ${cls}"><img src="${src}" alt="Putter photo" /></div>`;
}

function topbar(title, showSearch = true) {
  return `
    <header class="topbar">
      <div><p class="mini-label">FLATSTIXS</p><h2>${title}</h2></div>
      ${showSearch ? '<button class="ghost" data-route="search">Search</button>' : '<span></span>'}
      <button class="avatar" data-action="account">KD</button>
    </header>
  `;
}

function socialCard({ compact = false } = {}) {
  return `
    <article class="card feed-card" data-action="detail">
      <div class="head">
        <div class="avatar small">RC</div>
        <div><strong>@rollcollector</strong><span>Added to collection · 12m</span></div>
        <button class="ghost" data-action="follow">Follow</button>
      </div>
      ${photo(IMG.hero, compact ? 'medium-photo' : 'hero-photo')}
      <div class="row">
        <div><p class="mini-label blue">SCOTTY CAMERON</p><h3>Studio Style Newport 2</h3></div>
        <span class="badge">Open to Trade</span>
      </div>
      <div class="spec-strip"><span>34 in</span><span>RH</span><span>Good+</span><span>Headcover</span></div>
      <div class="actions"><button>Like</button><button>Comment</button><button>Message</button></div>
    </article>
  `;
}

function renderHome() {
  return `
    ${topbar('Home')}
    <section class="card module">
      <div class="row"><div><p class="mini-label blue">Suggested Collectors</p><h3>Build your feed</h3></div><button class="text-button">See all</button></div>
      <div class="suggested">
        ${['LH|@leftyroll|Ping + LAB · 24','BT|@bettifit|Bettinardi · 41','SC|@cameronlab|Scotty · 63'].map((item)=>{
          const [initials, handle, meta] = item.split('|');
          return `<article><div class="avatar small">${initials}</div><strong>${handle}</strong><span>${meta}</span><button class="btn" data-action="follow">Follow</button></article>`;
        }).join('')}
      </div>
    </section>
    <div class="tabs"><button class="${state.tab === 'following' ? 'active' : ''}" data-tab="following">Following</button><button class="${state.tab === 'foryou' ? 'active' : ''}" data-tab="foryou">For You</button></div>
    ${socialCard()}
    <article class="card feed-card"><div class="head"><div class="avatar small">MD</div><div><strong>@milleddaily</strong><span>Restoration update · 38m</span></div><span></span></div>${photo(IMG.back, 'medium-photo')}<h3>Bettinardi BB1 before/after</h3><p class="muted">Fresh paint fill, softened topline chatter, original face milling preserved.</p><div class="actions"><button>Like</button><button>Comment</button><button>Message</button></div></article>
    <aside class="card module"><p class="mini-label blue">For You</p><h3>3 putters match your brands</h3><p class="muted">Scotty Cameron and Ping activity is trending among collectors like you.</p></aside>
  `;
}

function renderSearch() {
  const results = [
    ['putter', 'Studio Style Newport 2', 'Scotty Cameron · 34 in · RH', 'Open to Trade'],
    ['collector', '@rollcollector', '38 putters · Scotty + Ping', 'Follow'],
    ['brand', 'Scotty Cameron', '842 putters · 126 open to trade', 'View brand'],
    ['model', 'Newport Series', '142 public putters · 19 open to trade', 'Popular']
  ];
  return `
    ${topbar('Search', false)}
    <section class="card module"><p class="mini-label blue">Search</p><div class="input">Scotty Newport</div></section>
    <div class="filter-rail"><button class="active">All</button><button>Putters</button><button>Collectors</button><button>Brands</button><button>Open to Trade</button><button>For Sale</button></div>
    <section class="card module"><p class="mini-label blue">Best Matches</p><h3>Most relevant results</h3>${results.slice(0,3).map(resultRow).join('')}</section>
    <section class="card module"><p class="mini-label blue">All Results</p><h3>More from FlatStixs</h3>${results.concat([['putter','Select Newport 2','For sale · $385','For Sale']]).map(resultRow).join('')}</section>
  `;
}

function resultRow([type, title, meta, tag]) {
  const visual = type === 'collector' ? '<div class="avatar small">RC</div>' : type === 'putter' ? `<div class="photo thumb"><img src="${IMG.hero}" alt="Putter" /></div>` : `<div class="photo dark thumb">${type.slice(0,2).toUpperCase()}</div>`;
  return `<article class="result-card card" data-action="${type === 'putter' ? 'detail' : type === 'collector' ? 'profile' : ''}">${visual}<div><p class="mini-label blue">${type}</p><strong>${title}</strong><span>${meta}</span><div class="tags"><em>${tag}</em></div></div></article>`;
}

function renderDetail() {
  return `
    <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="home">Back</button><button class="ghost">Save</button></div>
    <section class="card module">${photo(IMG.hero, 'hero-photo')}</section>
    <section class="card module"><div class="row"><div><p class="mini-label blue">SCOTTY CAMERON</p><h2>Studio Style Newport 2</h2></div><span class="badge">Open to Trade</span></div><div class="head" style="margin-top:.9rem"><div class="avatar small">RC</div><div><strong>@rollcollector</strong><span>38 putters · Scotty + Ping collector</span></div><button class="ghost">Follow</button></div></section>
    <section class="card module"><p class="mini-label blue">Specs</p><div class="grid"><div class="field-card card"><span class="muted">Length</span><strong>34 in</strong></div><div class="field-card card"><span class="muted">Hand</span><strong>RH</strong></div><div class="field-card card"><span class="muted">Condition</span><strong>Good+</strong></div><div class="field-card card"><span class="muted">Headcover</span><strong>Included</strong></div></div></section>
    <section class="card module"><p class="mini-label blue">Putter Story</p><p class="muted">Clean gamer with original headcover. Light sole chatter, face milling still sharp. Mainly interested in Bettinardi or older Ping trades.</p></section>
    <div class="sticky-actions"><button class="ghost">Comment</button><button class="btn">Message Owner</button></div>
  `;
}

function renderAdd() {
  return `
    <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="home">Cancel</button><div><p class="mini-label">NEW COLLECTION ITEM</p><h2>Add Putter</h2></div><button class="ghost">Draft</button></div>
    <section class="card module"><div class="row"><div><p class="mini-label blue">Photos</p><h3>Add 3-5 clear photos</h3></div><button class="text-button">Add</button></div>${photo(IMG.hero, 'hero-photo')}<div class="grid"><div class="photo thumb"><img src="${IMG.face}" /></div><div class="photo thumb"><img src="${IMG.back}" /></div><div class="photo thumb"><img src="${IMG.profile}" /></div><div class="photo dark thumb">Grip</div></div></section>
    <section class="card module"><p class="mini-label blue">Smart Draft</p><h3>Suggested details</h3><p class="muted">FlatStixs can suggest details from photos later. For MVP, users confirm manually.</p></section>
    <section class="card module form-list">
      ${[['Brand','Scotty Cameron'],['Model','Studio Style Newport 2'],['Length','34 in'],['Handedness','Right-handed'],['Condition','Good+'],['Status','Showcase only'],['Visibility','Public']].map(([a,b])=>`<label><span>${a}</span><strong>${b}</strong></label>`).join('')}
    </section>
    <section class="card module"><p class="mini-label blue">Story / Notes</p><p class="muted">Clean gamer with original headcover. Light sole chatter, face milling still sharp.</p></section>
    <div class="sticky-actions"><button class="ghost">Save Draft</button><button class="btn" data-action="publish">Add to Collection</button></div>
  `;
}

function renderCollection() {
  const items = state.myPutters.length
    ? [{ model: 'Studio Style Newport 2', status: 'Showcase only · Public', img: IMG.hero }, { model: 'Ping Anser 85029', status: 'Open to Trade · Followers' }, { model: 'Bettinardi BB1', status: 'Private · Owner only' }]
    : [{ model: 'Add your first putter', empty: true }];
  return `
    ${topbar("Kenny's Collection")}
    <section class="card module"><p class="mini-label blue">Collection Summary</p><h3>${state.myPutters.length ? '12 showcase · 5 trade · 2 sale' : '0 putters added'}</h3><p class="muted">${state.myPutters.length ? '5 private items are hidden from public profile and Search.' : 'Add a putter to build out your collection page.'}</p></section>
    <div class="tabs"><button class="active">All</button><button>Showcase</button><button>Trade</button><button>Sale</button><button>Private</button></div>
    <section class="card module row"><button class="ghost">Sort: Recent</button><button class="ghost">View: Grid</button></section>
    <div style="display:grid;gap:.7rem">
      ${items.map(p => p.empty ? `<article class="card collection-card" data-route="add"><div class="photo dark thumb">Add</div><div><strong>${p.model}</strong><span>Start building your collection.</span></div><span class="badge">Add</span></article>` : `<article class="card collection-card result-card" data-route="edit"><div class="photo thumb">${p.img ? `<img src="${p.img}" />` : 'Photo'}</div><div><strong>${p.model}</strong><span>${p.status}</span></div><span class="badge">Edit</span></article>`).join('')}
      <article class="card collection-card result-card" data-route="add"><div class="photo dark thumb">Add</div><div><strong>Add another putter</strong><span>Keep building your collection.</span></div><span class="badge">Add</span></article>
    </div>
  `;
}

function renderCollectorProfile() {
  return `
    <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="home">Back</button><button class="ghost">Share</button></div>
    <section class="card module" style="text-align:center"><div class="avatar" style="width:78px;height:78px;margin:0 auto .8rem;font-size:1.25rem">RC</div><p class="mini-label blue">@ROLLCOLLECTOR</p><h2>Ryan Cole</h2><p class="muted">Scotty blades, old Ping Ansers, and anything with honest face milling.</p><div class="tags" style="justify-content:center"><em>Scotty</em><em>Ping</em><em>LAB</em></div><div class="grid" style="margin-top:.8rem"><div class="card field-card"><strong>38</strong><span class="muted">Putters</span></div><div class="card field-card"><strong>1.8K</strong><span class="muted">Followers</span></div></div><div class="sticky-actions" style="position:static;margin-top:.8rem"><button class="btn" data-action="follow">Follow</button><button class="ghost" data-route="inbox">Message</button></div></section>
    <div class="tabs"><button class="active">Collection</button><button>Trade</button><button>Posts</button><button>Wishlist</button></div>
    <article class="card collection-card result-card" data-action="detail"><div class="photo thumb"><img src="${IMG.hero}" /></div><div><p class="mini-label blue">Featured Putter</p><strong>Studio Style Newport 2</strong><span>Open to Trade · Public</span></div><span class="badge">View</span></article>
    <div class="grid"><article class="card collection-card" data-action="detail"><div class="photo"><img src="${IMG.face}" /></div><strong>Newport 2</strong><span>Showcase</span></article><article class="card collection-card"><div class="photo dark">Photo</div><strong>Ping Anser</strong><span>Trade</span></article></div>
  `;
}

function renderEditPutter() {
  return `
    <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="collection">Cancel</button><div><p class="mini-label">OWNER MODE</p><h2>Edit Putter</h2></div><button class="ghost" data-route="collection">Save</button></div>
    <section class="card module"><p class="mini-label blue">Editing</p><h3>Studio Style Newport 2</h3><p class="muted">Changes update this putter's detail page and collection visibility.</p></section>
    <section class="card module">${photo(IMG.hero,'hero-photo')}<div class="sticky-actions" style="position:static;margin-top:.75rem"><button class="ghost">Reorder</button><button class="ghost">Add photos</button></div></section>
    <section class="card module form-list"><p class="mini-label blue">Public Details</p>${[['Brand','Scotty Cameron'],['Model','Studio Style Newport 2'],['Length','34 in'],['Handedness','Right-handed'],['Condition','Good+']].map(([a,b])=>`<label><span>${a}</span><strong>${b}</strong></label>`).join('')}</section>
    <section class="card module form-list"><p class="mini-label blue">Status + Visibility</p><label><span>Status</span><strong>Open Trade</strong></label><label><span>Visibility</span><strong>Public</strong></label></section>
    <section class="card module"><p class="mini-label blue">Story / Notes</p><p class="muted">Clean gamer with original headcover. Light sole chatter, face milling still sharp.</p></section>
    <section class="card module form-list"><p class="mini-label blue">Private Owner Fields</p><label><span>Serial number</span><strong>Private</strong></label><label><span>Purchase price</span><strong>$325</strong></label><label><span>Acquired from</span><strong>Local collector</strong></label></section>
    <div class="sticky-actions"><button class="ghost">Preview</button><button class="btn" data-route="collection">Save Changes</button></div>
  `;
}

function renderInbox() {
  if (state.inboxView === 'thread') {
    return `
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-action="inbox-list">Back</button><div class="head" style="grid-template-columns:auto 1fr"><div class="avatar small">RC</div><div><strong>@rollcollector</strong><span>Usually replies fast</span></div></div><button class="ghost" data-action="profile">View</button></div>
      <section class="card result-card" data-action="detail"><div class="photo thumb"><img src="${IMG.hero}" /></div><div><p class="mini-label blue">Linked Putter</p><strong>Studio Style Newport 2</strong><span>Open to Trade · Public</span></div></section>
      <section style="display:grid;gap:.65rem"><div class="card module" style="max-width:84%"><p>Hey Kenny, is your Newport 2 still open to trade?</p><span class="muted">2:14 PM</span></div><div class="card module" style="max-width:84%;justify-self:end;background:rgba(47,155,255,.2)"><p>Yep, still open. Mostly looking for Bettinardi or older Ping trades.</p><span class="muted">2:18 PM</span></div><div class="card module" style="max-width:84%"><p>Would you consider my BB1 plus cash?</p><span class="muted">2:19 PM</span></div></section>
      <div class="filter-rail" style="margin-top:.75rem"><button>Send more photos</button><button>Still available?</button><button>Open to trade?</button></div>
      <div class="sticky-actions"><button class="ghost">+</button><button class="btn">Send</button></div>
    `;
  }
  return `
    ${topbar('Inbox')}
    <div class="tabs"><button class="active">All</button><button>Unread</button><button>Trade</button><button>Sale</button></div>
    ${[['RC','@rollcollector','Would you consider my BB1 plus cash?','Studio Style Newport 2'],['BT','@bettifit','Can send sole photos tonight.','Bettinardi BB1'],['LH','@leftyroll','That Anser is still available.','General message']].map(([a,b,c,d])=>`<article class="card message-card head" data-action="thread"><div class="avatar small">${a}</div><div><strong>${b}</strong><span>${c}</span><span style="color:var(--blue-soft)">Linked: ${d}</span></div><span class="badge">Open</span></article>`).join('')}
  `;
}

function renderAccount() {
  return `
    <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="home">Back</button><div><p class="mini-label">ACCOUNT</p><h2>Settings</h2></div><button class="ghost" data-route="home">Done</button></div>
    <section class="card module head"><div class="avatar">KD</div><div><p class="mini-label blue">@KENNYROLLS</p><h3>Kenny D.</h3><span>Putter collector · San Diego, CA</span></div><button class="ghost">Edit</button></section>
    <section class="card module form-list"><p class="mini-label blue">Profile</p>${[['Profile Photo','Edit'],['Bio','Scotty blades and LAB builds'],['Collector Type','Putter collector'],['Favorite Brands','Scotty, Ping, LAB'],['Location','San Diego, CA']].map(([a,b])=>`<label><span>${a}</span><strong>${b}</strong></label>`).join('')}</section>
    <section class="card module form-list"><p class="mini-label blue">Privacy</p><label><span>Account visibility</span><strong>Public</strong></label><label><span>Default putter visibility</span><strong>Public</strong></label><label><span>Follow requests</span><strong>Off for public</strong></label><label><span>Show estimated values</span><strong>Only me</strong></label></section>
    <section class="card module form-list"><p class="mini-label blue">Notifications</p><label><span>Messages</span><strong>On</strong></label><label><span>Comments + likes</span><strong>On</strong></label><label><span>Trade interest</span><strong>On</strong></label></section>
    <section class="card module form-list"><p class="mini-label blue">Account + Payments</p><label><span>Email</span><strong>kenny@email.com</strong></label><label><span>Password</span><strong>Change</strong></label><label><span>Payment info</span><strong>Not added</strong></label><label><span>Blocked users</span><strong>0</strong></label></section>
  `;
}

document.addEventListener('click', (event) => {
  const route = event.target.closest('[data-route]')?.dataset.route;
  const action = event.target.closest('[data-action]')?.dataset.action;
  const tab = event.target.closest('[data-tab]')?.dataset.tab;
  if (route) { if (route === 'inbox') state.inboxView = 'list'; setRoute(route); }
  if (tab) { state.tab = tab; render(); }
  if (action === 'detail') openDetail();
  if (action === 'account') accountMenu();
  if (action === 'profile') { state.route = 'profile'; navButtons.forEach((btn) => btn.classList.remove('active')); render(); }
  if (action === 'thread') { state.inboxView = 'thread'; render(); }
  if (action === 'inbox-list') { state.inboxView = 'list'; render(); }
  if (action === 'follow') { event.target.textContent = 'Following'; event.target.classList.add('ghost'); }
  if (action === 'publish') { state.myPutters = [{ model: 'Studio Style Newport 2' }]; setRoute('collection'); }
});

render();
