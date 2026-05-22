const ASSET_BASE = location.pathname.includes('/demo/') ? '../' : '';
const LOGO_MARK = `${ASSET_BASE}brand/flatstixs-mark-split-depth.svg`;

const IMG = {
  hero: 'https://dks.scene7.com/is/image/GolfGalaxy/25SCNMSTDSLCTNWPRPTRD?fit=constrain&fmt=webp&hei=900&op_sharpen=1&qlt=85&wid=900',
  face: 'https://www.scottycameron.com/media/uhoop0kj/2025studiostyle_newport2_face.jpg',
  back: 'https://www.scottycameron.com/media/l14fu02r/2025studiostyle_newport2_back.jpg',
  profile: 'https://www.scottycameron.com/media/50hldg4t/2025studiostyle_newport2_pp.jpg'
};

const APP_MODE = document.body.dataset.mode === 'prototype' ? 'prototype' : 'app';
const IS_PROTOTYPE = APP_MODE === 'prototype';
const STORAGE_KEY = `flatstiks-${APP_MODE}-v1`;
const PHOTO_SLOTS = [
  ['address', 'Address', 'Top-down setup photo'],
  ['face', 'Face', 'Show the milling'],
  ['sole', 'Sole', 'Condition + stamping'],
  ['back', 'Back', 'Cavity / bumpers'],
  ['grip', 'Grip', 'Grip and shaft']
];
const DEMO_PHOTOS = {
  address: IMG.hero,
  face: IMG.face,
  sole: IMG.profile,
  back: IMG.back,
  grip: ''
};

const prototypeSeed = {
  onboarded: false,
  route: 'landing',
  tab: 'following',
  inboxView: 'list',
  selectedPutterId: 'newport-2',
  editingPutterId: null,
  photoPreview: null,
  photoDeleteSlot: null,
  history: [],
  following: ['@rollcollector'],
  profile: {
    name: 'Kenny D.',
    handle: '@kennyrolls',
    initials: 'KD',
    email: 'kenny.deflores@yahoo.com',
    location: 'San Diego, CA',
    collectorType: 'Putter Collector',
    favoriteBrands: 'Scotty Cameron, Ping, LAB',
    bio: 'Putter collector building a clean graphite-era collection.',
    privacy: 'Public',
    defaultVisibility: 'Public'
  },
  putters: [
    {
      id: 'newport-2',
      owner: '@rollcollector',
      ownerName: 'Ryan Cole',
      ownerInitials: 'RC',
      brand: 'Scotty Cameron',
      model: 'Studio Style Newport 2',
      length: '34 in',
      handedness: 'Right-handed',
      condition: 'Good+',
      status: 'Open to Trade',
      visibility: 'Public',
      headcover: 'Included',
      img: IMG.hero,
      story: 'Clean gamer with original headcover. Light sole chatter, face milling still sharp. Mainly interested in Bettinardi or older Ping trades.',
      mine: false
    },
    {
      id: 'anser-85029',
      owner: '@leftyroll',
      ownerName: 'Luis Hart',
      ownerInitials: 'LH',
      brand: 'Ping',
      model: 'Anser 85029',
      length: '35 in',
      handedness: 'Right-handed',
      condition: 'Very Good',
      status: 'Showcase Only',
      visibility: 'Public',
      headcover: 'No',
      img: IMG.face,
      story: 'Classic Anser shape with a soft patina and original shaft band.',
      mine: false
    }
  ],
  myPutters: [
    {
      id: 'my-bb1',
      owner: '@kennyrolls',
      ownerName: 'Kenny D.',
      ownerInitials: 'KD',
      brand: 'Bettinardi',
      model: 'BB1 Flow Neck',
      length: '34 in',
      handedness: 'Right-handed',
      condition: 'Excellent',
      status: 'Showcase Only',
      visibility: 'Public',
      headcover: 'Included',
      img: IMG.back,
      story: 'Soft carbon feel, clean top line, and one of the best rolling putters in the collection.',
      mine: true,
      privateSerial: '',
      purchasePrice: '$325',
      acquiredFrom: 'Local collector'
    }
  ]
};

const appSeed = {
  ...structuredClone(prototypeSeed),
  following: [],
  profile: {
    name: '',
    handle: '',
    initials: 'FS',
    email: '',
    location: '',
    collectorType: 'Putter Collector',
    favoriteBrands: '',
    bio: '',
    privacy: 'Public',
    defaultVisibility: 'Public'
  },
  myPutters: [],
  pendingPhoto: '',
  pendingPhotos: {},
  activePhotoSlot: 'address',
  photoDeleteSlot: null
};

const seed = IS_PROTOTYPE ? prototypeSeed : appSeed;

const app = document.querySelector('#app');
const bottomNav = document.querySelector('#bottomNav');
const navButtons = [...document.querySelectorAll('.bottom-nav button')];
let toastTimer;
let preserveScroll = false;

const state = loadState();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? mergeState(structuredClone(seed), saved) : structuredClone(seed);
  } catch {
    return structuredClone(seed);
  }
}

function mergeState(base, saved) {
  return { ...base, ...saved, profile: { ...base.profile, ...(saved.profile || {}) } };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn('Unable to save local app state.', error);
    showToast('That photo is too large to save locally. Try a smaller image.');
    return false;
  }
}

function allPutters() {
  return [...state.myPutters, ...state.putters];
}

function findPutter(id = state.selectedPutterId) {
  return allPutters().find((putter) => putter.id === id) || state.putters[0] || state.myPutters[0];
}

function setRoute(route, options = {}) {
  if (!options.replace && state.route !== route) {
    state.history = [...(state.history || []), state.route].slice(-12);
  }
  state.route = route;
  if (route === 'inbox') state.inboxView = 'list';
  if (options.selectedPutterId) state.selectedPutterId = options.selectedPutterId;
  if (options.editingPutterId) state.editingPutterId = options.editingPutterId;
  saveState();
  render();
}

function goBack(fallback = 'home') {
  const previous = (state.history || []).pop();
  state.route = previous || fallback;
  saveState();
  render();
}

function showToast(message) {
  clearTimeout(toastTimer);
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.append(toast);
  toastTimer = setTimeout(() => toast.remove(), 2400);
}

function updateNav() {
  const appRoutes = ['home', 'search', 'add', 'inbox', 'collection'];
  bottomNav.classList.toggle('visible', state.onboarded && !['landing', 'create', 'setup'].includes(state.route));
  navButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.route === state.route && appRoutes.includes(state.route)));
}

function topbar(title, showSearch = true) {
  const displayTitle = title === 'Home' && state.profile.handle ? state.profile.handle : title;
  return `
    <header class="topbar">
      <div>${brandWordmark()}<h2>${displayTitle}</h2></div>
      ${showSearch ? '<button class="ghost" data-route="search">Search</button>' : '<span></span>'}
      <div class="top-actions"><button class="ghost reset-chip" data-action="reset-app">Reset</button><button class="avatar" data-action="account">${state.profile.initials || 'KD'}</button></div>
    </header>
  `;
}

function photo(src, cls = 'hero-photo', alt = 'Putter photo') {
  const canPreview = src && cls.includes('hero-photo');
  return `<div class="photo ${cls}" ${canPreview ? `data-action="view-photo" data-photo-src="${src}" data-photo-label="${alt}"` : ''}>${src ? `<img src="${src}" alt="${alt}" />` : 'Photo'}</div>`;
}

function pendingPhotos() {
  return { ...(state.pendingPhotos || {}), ...(state.pendingPhoto ? { address: state.pendingPhoto } : {}) };
}

function photoForSlot(slot) {
  const photos = pendingPhotos();
  return Object.prototype.hasOwnProperty.call(photos, slot) ? photos[slot] : (IS_PROTOTYPE ? DEMO_PHOTOS[slot] : '');
}

function photoSlot([slot, label, hint], main = false) {
  const src = photoForSlot(slot);
  if (src) {
    return `
      <article class="photo-slot ${main ? 'main' : ''}">
        <input type="file" accept="image/*" capture="environment" data-input="putter-photo-camera" data-slot="${slot}" hidden />
        <button class="photo ${main ? 'hero-photo' : 'slot-photo'} filled-photo" type="button" data-action="view-photo" data-photo-src="${src}" data-photo-label="${label} photo" data-slot="${slot}">
          <img src="${src}" alt="${label} putter photo" />
        </button>
        <div class="photo-slot-meta"><strong>${label}</strong><span>${hint}</span></div>
      </article>
    `;
  }
  return `
    <label class="photo-slot ${main ? 'main' : ''}" data-action="select-photo-slot" data-slot="${slot}">
      <input type="file" accept="image/*" capture="environment" data-input="putter-photo-camera" data-slot="${slot}" hidden />
      <div class="photo ${main ? 'hero-photo' : 'slot-photo'}">${src ? `<img src="${src}" alt="${label} putter photo" />` : '<span class="photo-empty">Tap to add</span>'}</div>
      <strong>${label}</strong>
      <span>${hint}</span>
    </label>
  `;
}

function photoViewer() {
  if (!state.photoPreview?.src) return '';
  const slot = state.photoPreview.slot;
  const label = state.photoPreview.label || 'Putter photo';
  const confirmDelete = state.photoDeleteSlot === slot;
  const viewerActions = slot ? `
    <div class="photo-viewer-actions">
      ${confirmDelete ? `<p class="muted confirm-copy">Delete this ${label.replace(' photo', '')} photo?</p><button class="ghost" type="button" data-action="cancel-delete-photo">Cancel</button><button class="btn danger-button" type="button" data-action="confirm-delete-photo" data-slot="${slot}">Delete Photo</button>` : `<button class="ghost" type="button" data-action="retake-photo" data-slot="${slot}">Retake</button><button class="ghost photo-delete" type="button" data-action="delete-photo" data-slot="${slot}">Delete</button><button class="btn" type="button" data-action="close-photo">Close</button>`}
    </div>
  ` : '<button class="btn block" type="button" data-action="close-photo">Close</button>';
  return `
    <aside class="photo-viewer" data-action="close-photo">
      <div class="photo-viewer-card" data-action="photo-viewer-card">
        <img src="${state.photoPreview.src}" alt="${state.photoPreview.label || 'Expanded putter photo'}" />
        <p class="muted">${label}</p>
        ${viewerActions}
      </div>
    </aside>
  `;
}

function brandWordmark(className = '') {
  return `<strong class="split-wordmark ${className}" aria-label="FlatStiks"><span>Flat</span><em>Stiks</em></strong>`;
}

function renderLanding() {
  return `
    <section class="screen landing precision-landing">
      <div class="landing-lockup">
        <img class="landing-logo" src="${LOGO_MARK}" alt="FlatStiks mark" />
        ${brandWordmark('landing-wordmark')}
        <h1><span>A Clubhouse for</span><span>FlatStik Collectors.</span></h1>
        <p class="muted landing-copy">Show off your collection, follow other collectors, and find the next FlatStik for your bag.</p>
      </div>
      <div class="stack landing-actions">
        <button class="btn block" data-route="create">Create Account</button>
        <button class="text-button block" data-action="login">Already have an account? Log in</button>
        ${IS_PROTOTYPE ? '<button class="ghost block" data-action="quick-start">Explore Prototype</button>' : ''}
      </div>
    </section>
  `;
}

function renderCreate() {
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="landing">Back</button>${brandWordmark('screen-wordmark')}</div>
      <h1>Create your collector profile.</h1>
      <p class="muted">Create your FlatStiks profile. For now this saves on this device; Supabase will make it real across devices later.</p>
      <form class="card module form-grid" data-form="create-account" autocomplete="on">
        <label>Name<input name="name" value="${state.profile.name}" placeholder="Your name" autocomplete="name" /></label>
        <label>Handle<input name="handle" value="${state.profile.handle}" placeholder="@yourhandle" autocomplete="username" /></label>
        <label>Email<input name="email" value="${state.profile.email}" placeholder="you@email.com" autocomplete="email" /></label>
        <button class="btn block" type="submit">Continue</button>
      </form>
    </section>
  `;
}

function renderSetup() {
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="create">Back</button>${brandWordmark('screen-wordmark')}</div>
      <h1>Set up your collection vibe.</h1>
      <p class="muted">These details help FlatStiks shape your Home feed and suggested collectors.</p>
      <form class="card module form-grid" data-form="setup-profile">
        <label>Collector Type
          <select name="collectorType">
            ${optionList(['Putter Collector', 'Scotty Cameron Collector', 'Golf Gear Enthusiast', 'Fitter / Builder', 'Casual Golfer'], state.profile.collectorType)}
          </select>
        </label>
        <label>Favorite Brands<input name="favoriteBrands" value="${state.profile.favoriteBrands}" placeholder="Scotty Cameron, Ping, LAB" /></label>
        <label>Location<input name="location" value="${state.profile.location}" placeholder="City, State" /></label>
        <label>Bio<textarea name="bio" placeholder="Tell collectors what you collect.">${state.profile.bio}</textarea></label>
        <label>Account Privacy
          <select name="privacy">${optionList(['Public', 'Private'], state.profile.privacy)}</select>
        </label>
        <button class="btn block" type="submit">Enter FlatStiks</button>
      </form>
    </section>
  `;
}

function optionList(options, selected) {
  return options.map((option) => `<option ${option === selected ? 'selected' : ''}>${option}</option>`).join('');
}

function demoValue(value) {
  return IS_PROTOTYPE ? value : '';
}

function demoSelected(value, fallback = '') {
  return IS_PROTOTYPE ? value : fallback;
}

function socialCard(putter = state.putters[0], meta = 'Added to collection · 12m') {
  const followed = state.following.includes(putter.owner);
  return `
    <article class="card feed-card" data-action="detail" data-putter-id="${putter.id}">
      <div class="head">
        <div class="avatar small">${putter.ownerInitials}</div>
        <div><strong>${putter.owner}</strong><span>${meta}</span></div>
        <button class="ghost" data-action="follow" data-handle="${putter.owner}">${followed ? 'Following' : 'Follow'}</button>
      </div>
      ${photo(putter.img, 'hero-photo', `${putter.brand} ${putter.model}`)}
      <div class="row">
        <div><p class="mini-label blue">${putter.brand}</p><h3>${putter.model}</h3></div>
        <span class="badge">${putter.status}</span>
      </div>
      <div class="spec-strip"><span>${putter.length}</span><span>${putter.handedness.includes('Left') ? 'LH' : 'RH'}</span><span>${putter.condition}</span><span>${putter.headcover}</span></div>
      <div class="actions"><button data-action="like">Like</button><button>Comment</button><button data-route="inbox">Message</button></div>
    </article>
  `;
}

function renderHome() {
  const followedPutters = state.putters.filter((putter) => state.following.includes(putter.owner));
  const followingFeed = [...followedPutters, ...state.myPutters];
  const forYouFeed = [...state.putters, ...state.myPutters];
  const feed = state.tab === 'following' ? followingFeed : forYouFeed;
  const emptyFollowing = state.tab === 'following' && feed.length === 0;
  return `
    <section class="screen">
      ${topbar('Home')}
      <section class="card module">
        <div class="row"><div><p class="mini-label blue">Suggested Collectors</p><h3>Build your feed</h3></div><button class="text-button">See all</button></div>
        <div class="suggested">
          ${collectorSuggestion('LH', '@leftyroll', 'Ping + LAB · 24')}
          ${collectorSuggestion('BT', '@bettifit', 'Bettinardi · 41')}
          ${collectorSuggestion('SC', '@cameronlab', 'Scotty · 63')}
        </div>
      </section>
      <div class="tabs"><button class="${state.tab === 'following' ? 'active' : ''}" data-tab="following">Following</button><button class="${state.tab === 'foryou' ? 'active' : ''}" data-tab="foryou">For You</button></div>
      ${emptyFollowing ? emptyFollowingCard() : feed.map((putter, index) => socialCard(putter, index === 0 ? 'Added to collection · 12m' : 'Collection update · 38m')).join('')}
      ${state.tab === 'foryou' ? '<aside class="card module"><p class="mini-label blue">For You</p><h3>Sample discovery feed</h3><p class="muted">Follow a collector above to move their activity into your Following feed.</p></aside>' : ''}
    </section>
  `;
}

function emptyFollowingCard() {
  return `
    <section class="card module empty-state">
      <p class="mini-label blue">Following</p>
      <h3>Your feed is empty for now.</h3>
      <p class="muted">Follow a suggested collector above, or switch to For You to browse sample putters and collectors.</p>
      <button class="btn" data-tab="foryou">Browse For You</button>
    </section>
  `;
}

function collectorSuggestion(initials, handle, meta) {
  const followed = state.following.includes(handle);
  return `<article><div class="avatar small">${initials}</div><strong>${handle}</strong><span>${meta}</span><button class="btn" data-action="follow" data-handle="${handle}">${followed ? 'Following' : 'Follow'}</button></article>`;
}

function renderSearch() {
  const rows = [
    ['putter', state.putters[0].model, `${state.putters[0].brand} · ${state.putters[0].length} · RH`, state.putters[0].status, state.putters[0].id],
    ['collector', '@rollcollector', '38 putters · Scotty + Ping', 'Follow', 'profile'],
    ['brand', 'Scotty Cameron', '842 putters · 126 open to trade', 'View brand', ''],
    ['model', 'Newport Series', '142 public putters · 19 open to trade', 'Popular', ''],
    ['putter', state.myPutters[0]?.model || 'Bettinardi BB1', 'In your collection · Public', 'Mine', state.myPutters[0]?.id || 'my-bb1']
  ];
  return `
    <section class="screen">
      ${topbar('Search', false)}
      <section class="card module"><p class="mini-label blue">Search</p><input value="Scotty Newport" aria-label="Search FlatStiks" /></section>
      <div class="filter-rail"><button class="active">All</button><button>Putters</button><button>Collectors</button><button>Brands</button><button>Trade</button><button>Sale</button></div>
      <section class="card module"><p class="mini-label blue">Best Matches</p><h3>Most relevant results</h3>${rows.slice(0,3).map(resultRow).join('')}</section>
      <section class="card module"><p class="mini-label blue">All Results</p><h3>More from FlatStiks</h3>${rows.map(resultRow).join('')}</section>
    </section>
  `;
}

function resultRow([type, title, meta, tag, target]) {
  const putter = allPutters().find((item) => item.id === target);
  const visual = type === 'collector' ? '<div class="avatar small">RC</div>' : type === 'putter' ? `<div class="photo thumb"><img src="${putter?.img || IMG.hero}" alt="Putter" /></div>` : `<div class="photo dark thumb">${type.slice(0,2).toUpperCase()}</div>`;
  const action = type === 'putter' ? 'detail' : type === 'collector' ? 'profile' : '';
  return `<article class="result-card card" data-action="${action}" data-putter-id="${target}">${visual}<div><p class="mini-label blue">${type}</p><strong>${title}</strong><span>${meta}</span><div class="tags"><em>${tag}</em></div></div></article>`;
}

function renderDetail() {
  const putter = findPutter();
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-action="go-back">Back</button><button class="ghost" data-action="save-putter">Save</button></div>
      <section class="card module">${photo(putter.img, 'hero-photo', `${putter.brand} ${putter.model}`)}</section>
      <section class="card module"><div class="row"><div><p class="mini-label blue">${putter.brand}</p><h2>${putter.model}</h2></div><span class="badge ${putter.visibility === 'Private' ? 'private' : ''}">${putter.status}</span></div><div class="head" style="margin-top:.9rem"><div class="avatar small">${putter.ownerInitials}</div><div><strong>${putter.owner}</strong><span>${putter.mine ? 'Your collection item' : '38 putters · Scotty + Ping collector'}</span></div><button class="ghost" data-action="${putter.mine ? 'edit-current' : 'follow'}" data-handle="${putter.owner}">${putter.mine ? 'Edit' : state.following.includes(putter.owner) ? 'Following' : 'Follow'}</button></div></section>
      <section class="card module"><p class="mini-label blue">Specs</p><div class="grid"><div class="field-card card"><span class="muted">Length</span><strong>${putter.length}</strong></div><div class="field-card card"><span class="muted">Hand</span><strong>${putter.handedness}</strong></div><div class="field-card card"><span class="muted">Condition</span><strong>${putter.condition}</strong></div><div class="field-card card"><span class="muted">Headcover</span><strong>${putter.headcover}</strong></div></div></section>
      <section class="card module"><p class="mini-label blue">Putter Story</p><p class="muted">${putter.story}</p></section>
      <div class="sticky-actions"><button class="ghost">Comment</button><button class="btn" data-route="${putter.mine ? 'edit' : 'inbox'}" data-editing-putter-id="${putter.id}">${putter.mine ? 'Edit Putter' : 'Message Owner'}</button></div>
    </section>
  `;
}

function renderAdd() {
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-action="go-back">Cancel</button><div><p class="mini-label">New Collection Item</p><h2>Add Putter</h2></div><button class="ghost" data-action="draft-putter">Draft</button></div>
      <form data-form="add-putter">
        <section class="card module photo-board">
          <div class="row"><div><p class="mini-label blue">Photos</p><h3>Build the putter card</h3></div><button class="text-button" type="button" data-action="pick-upload">Upload</button></div>
          <p class="muted photo-help">Tap a labeled slot to open your camera. Use Upload to choose a photo from your library or files.</p>
          <input id="putter-photo-library-input" type="file" accept="image/*" data-input="putter-photo-library" hidden />
          ${photoSlot(PHOTO_SLOTS[0], true)}
          <div class="photo-slot-grid">${PHOTO_SLOTS.slice(1).map((slot) => photoSlot(slot)).join('')}</div>
        </section>
        <section class="card module"><p class="mini-label blue">Details</p><div class="form-grid">
          <label>Brand<select name="brand">${optionList(['Select brand','Scotty Cameron','Ping','Bettinardi','Odyssey','LAB Golf','TaylorMade','Other'], demoSelected('Scotty Cameron', 'Select brand'))}</select></label>
          <label>Model<input name="model" value="${demoValue('Studio Style Newport 2')}" placeholder="Model name" /></label>
          <label>Length<select name="length">${optionList(['Select length','33 in','34 in','35 in','36 in','Other'], demoSelected('34 in', 'Select length'))}</select></label>
          <label>Handedness<select name="handedness">${optionList(['Right-handed','Left-handed'], 'Right-handed')}</select></label>
          <label>Condition<select name="condition">${optionList(['Select condition','New','Excellent','Very Good','Good+','Gamer','Needs Work'], demoSelected('Good+', 'Select condition'))}</select></label>
          <label>Status<select name="status">${optionList(['Showcase Only','Open to Trade','For Sale','Private Archive'], 'Showcase Only')}</select></label>
          <label>Visibility<select name="visibility">${optionList(['Public','Followers Only','Private'], state.profile.defaultVisibility)}</select></label>
          <label>Story / Notes<textarea name="story" placeholder="Condition notes, story, trade preferences...">${demoValue('Clean gamer with original headcover. Light sole chatter, face milling still sharp.')}</textarea></label>
        </div></section>
        <div class="form-actions"><button class="ghost" type="button" data-action="draft-putter">Save Draft</button><button class="btn" type="submit">Add to Collection</button></div>
      </form>
    </section>
  `;
}

function renderCollection() {
  return `
    <section class="screen">
      ${topbar(`${firstName()}'s Collection`)}
      <section class="card module"><p class="mini-label blue">Collection Summary</p><h3>${state.myPutters.length} putters · ${state.myPutters.filter((p) => p.status.includes('Trade')).length} trade · ${state.myPutters.filter((p) => p.visibility === 'Private').length} private</h3><p class="muted">Your private items are hidden from public profile and Search.</p></section>
      <div class="tabs"><button class="active">All</button><button>Showcase</button><button>Trade</button><button>Sale</button><button>Private</button></div>
      <section class="card module row"><button class="ghost">Sort: Recent</button><button class="ghost">View: Grid</button></section>
      ${state.myPutters.length ? `<div class="grid">${state.myPutters.map(collectionTile).join('')}<article class="card collection-card" data-route="add"><div class="photo dark">Add</div><strong>Add another putter</strong><span>Keep building your collection.</span></article></div>` : `<section class="card empty-state"><h3>No putters yet</h3><p class="muted">Add a putter to start building your collection.</p><button class="btn" data-route="add">Add Putter</button></section>`}
    </section>
  `;
}

function collectionTile(putter) {
  return `<article class="card collection-card" data-route="edit" data-editing-putter-id="${putter.id}">${photo(putter.img, '', putter.model)}<strong>${putter.model}</strong><span>${putter.status} · ${putter.visibility}</span></article>`;
}

function renderCollectorProfile() {
  const followed = state.following.includes('@rollcollector');
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-action="go-back">Back</button><button class="ghost">Share</button></div>
      <section class="card module" style="text-align:center"><div class="avatar large">RC</div><p class="mini-label blue">@ROLLCOLLECTOR</p><h2>Ryan Cole</h2><p class="muted">Scotty blades, old Ping Ansers, and anything with honest face milling.</p><div class="tags" style="justify-content:center"><em>Scotty</em><em>Ping</em><em>LAB</em></div><div class="grid" style="margin-top:.8rem"><div class="card field-card"><strong>38</strong><span class="muted">Putters</span></div><div class="card field-card"><strong>1.8K</strong><span class="muted">Followers</span></div></div><div class="sticky-actions" style="position:static;margin-top:.8rem"><button class="btn" data-action="follow" data-handle="@rollcollector">${followed ? 'Following' : 'Follow'}</button><button class="ghost" data-route="inbox">Message</button></div></section>
      <div class="tabs"><button class="active">Collection</button><button>Trade</button><button>Posts</button><button>Wishlist</button></div>
      ${socialCard(state.putters[0], 'Featured putter')}
    </section>
  `;
}

function renderEditPutter() {
  const putter = state.myPutters.find((item) => item.id === state.editingPutterId) || state.myPutters[0];
  if (!putter) return renderAdd();
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-route="collection">Cancel</button><div><p class="mini-label">Owner Mode</p><h2>Edit Putter</h2></div><button class="ghost" data-route="collection">Done</button></div>
      <form data-form="edit-putter" data-putter-id="${putter.id}">
        <section class="card module">${photo(putter.img,'hero-photo', putter.model)}</section>
        <section class="card module"><p class="mini-label blue">Public Details</p><div class="form-grid">
          <label>Brand<input name="brand" value="${putter.brand}" /></label>
          <label>Model<input name="model" value="${putter.model}" /></label>
          <label>Length<select name="length">${optionList(['33 in','34 in','35 in','36 in','Other'], putter.length)}</select></label>
          <label>Condition<select name="condition">${optionList(['New','Excellent','Very Good','Good+','Gamer','Needs Work'], putter.condition)}</select></label>
          <label>Status<select name="status">${optionList(['Showcase Only','Open to Trade','For Sale','Private Archive'], putter.status)}</select></label>
          <label>Visibility<select name="visibility">${optionList(['Public','Followers Only','Private'], putter.visibility)}</select></label>
          <label>Story / Notes<textarea name="story">${putter.story}</textarea></label>
        </div></section>
        <section class="card module"><p class="mini-label blue">Private Owner Fields</p><div class="form-grid"><label>Serial Number<input name="privateSerial" value="${putter.privateSerial || ''}" /></label><label>Purchase Price<input name="purchasePrice" value="${putter.purchasePrice || ''}" /></label><label>Acquired From<input name="acquiredFrom" value="${putter.acquiredFrom || ''}" /></label></div></section>
        <div class="sticky-actions"><button class="ghost" type="button" data-action="delete-putter" data-putter-id="${putter.id}">Remove</button><button class="btn" type="submit">Save Changes</button></div>
      </form>
    </section>
  `;
}

function renderInbox() {
  if (state.inboxView === 'thread') return renderThread();
  return `
    <section class="screen">
      ${topbar('Inbox')}
      <div class="tabs"><button class="active">All</button><button>Unread</button><button>Trade</button><button>Sale</button></div>
      ${[['RC','@rollcollector','Would you consider my BB1 plus cash?','Studio Style Newport 2'],['BT','@bettifit','Can send sole photos tonight.','Bettinardi BB1'],['LH','@leftyroll','That Anser is still available.','General message']].map(([a,b,c,d])=>`<article class="card message-card head" data-action="thread"><div class="avatar small">${a}</div><div><strong>${b}</strong><span>${c}</span><span style="color:var(--blue-soft)">Linked: ${d}</span></div><span class="badge">Open</span></article>`).join('')}
    </section>
  `;
}

function renderThread() {
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-action="inbox-list">Back</button><div class="head" style="grid-template-columns:auto 1fr"><div class="avatar small">RC</div><div><strong>@rollcollector</strong><span>Usually replies fast</span></div></div><button class="ghost" data-action="profile">View</button></div>
      <section class="card result-card" data-action="detail" data-putter-id="newport-2"><div class="photo thumb"><img src="${IMG.hero}" alt="Newport 2" /></div><div><p class="mini-label blue">Linked Putter</p><strong>Studio Style Newport 2</strong><span>Open to Trade · Public</span></div></section>
      <section class="stack"><div class="card module" style="max-width:84%"><p>Hey Kenny, is your Newport 2 still open to trade?</p><span class="muted">2:14 PM</span></div><div class="card module" style="max-width:84%;justify-self:end;background:rgba(47,155,255,.2)"><p>Yep, still open. Mostly looking for Bettinardi or older Ping trades.</p><span class="muted">2:18 PM</span></div><div class="card module" style="max-width:84%"><p>Would you consider my BB1 plus cash?</p><span class="muted">2:19 PM</span></div></section>
      <div class="filter-rail" style="margin-top:.75rem"><button>Send more photos</button><button>Still available?</button><button>Open to trade?</button></div>
      <div class="sticky-actions"><button class="ghost">+</button><button class="btn" data-action="send-message">Send</button></div>
    </section>
  `;
}

function renderAccount() {
  return `
    <section class="screen">
      <div class="row" style="margin-bottom:1rem"><button class="ghost" data-action="go-back">Back</button><div><p class="mini-label">Account</p><h2>Settings</h2></div><button class="ghost" data-route="home">Done</button></div>
      <section class="card module head"><div class="avatar">${state.profile.initials}</div><div><p class="mini-label blue">${state.profile.handle}</p><h3>${state.profile.name}</h3><span>${state.profile.collectorType} · ${state.profile.location}</span></div><button class="ghost" data-route="setup">Edit</button></section>
      <section class="card module form-grid"><p class="mini-label blue">Profile</p><div class="field-card card"><span class="muted">Bio</span><strong>${state.profile.bio}</strong></div><div class="field-card card"><span class="muted">Favorite Brands</span><strong>${state.profile.favoriteBrands}</strong></div></section>
      <section class="card module form-grid"><p class="mini-label blue">Privacy</p><div class="field-card card"><span class="muted">Account visibility</span><strong>${state.profile.privacy}</strong></div><div class="field-card card"><span class="muted">Default putter visibility</span><strong>${state.profile.defaultVisibility}</strong></div><div class="field-card card"><span class="muted">Follow requests</span><strong>${state.profile.privacy === 'Private' ? 'Required' : 'Off for public'}</strong></div><div class="field-card card"><span class="muted">Show estimated values</span><strong>Only me</strong></div></section>
      <section class="card module form-grid"><p class="mini-label blue">Account + Payments</p><div class="field-card card"><span class="muted">Email</span><strong>${state.profile.email}</strong></div><div class="field-card card"><span class="muted">Payment info</span><strong>Not added</strong></div></section>
      <button class="ghost block" data-action="reset-app">Reset local app data</button>
    </section>
  `;
}

function firstName() {
  return (state.profile.name || 'My').split(' ')[0];
}

function initialsFromName(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'KD';
}

function putterFromForm(form) {
  const data = Object.fromEntries(new FormData(form));
  const photos = pendingPhotos();
  const heroPhoto = photos.address || Object.values(photos).find(Boolean) || (IS_PROTOTYPE ? IMG.hero : '');
  return {
    id: `my-${Date.now()}`,
    owner: state.profile.handle,
    ownerName: state.profile.name,
    ownerInitials: state.profile.initials,
    brand: data.brand === 'Select brand' ? 'Unknown Brand' : data.brand,
    model: data.model || 'Untitled Putter',
    length: data.length === 'Select length' ? 'Not set' : data.length,
    handedness: data.handedness,
    condition: data.condition === 'Select condition' ? 'Not set' : data.condition,
    status: data.status,
    visibility: data.visibility,
    headcover: 'Included',
    img: heroPhoto,
    photos,
    story: data.story || 'No story added yet.',
    mine: true,
    privateSerial: '',
    purchasePrice: '',
    acquiredFrom: ''
  };
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function compressPhoto(file) {
  const original = await readFileAsDataUrl(file);
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const maxSize = 1200;
      const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.76));
    };
    image.onerror = () => resolve(original);
    image.src = original;
  });
}

function render() {
  updateNav();
  const screens = {
    landing: renderLanding,
    create: renderCreate,
    setup: renderSetup,
    home: renderHome,
    search: renderSearch,
    detail: renderDetail,
    add: renderAdd,
    collection: renderCollection,
    profile: renderCollectorProfile,
    edit: renderEditPutter,
    inbox: renderInbox,
    account: renderAccount
  };
  app.innerHTML = `${(screens[state.route] || renderHome)()}${photoViewer()}`;
  if (preserveScroll) {
    preserveScroll = false;
  } else {
    app.scrollTo({ top: 0, behavior: 'instant' });
  }
}

document.addEventListener('click', (event) => {
  const routeEl = event.target.closest('[data-route]');
  const actionEl = event.target.closest('[data-action]');
  const tabEl = event.target.closest('[data-tab]');
  const route = routeEl?.dataset.route;
  const action = actionEl?.dataset.action;
  const tab = tabEl?.dataset.tab;

  if (route) {
    if (routeEl.dataset.editingPutterId) state.editingPutterId = routeEl.dataset.editingPutterId;
    setRoute(route);
  }
  if (tab) {
    state.tab = tab;
    saveState();
    render();
  }
  if (action === 'login') showToast('Login will connect when Supabase Auth is added.');
  if (action === 'quick-start') {
    state.onboarded = true;
    setRoute('home');
  }
  if (action === 'detail') {
    const putterId = actionEl.dataset.putterId || actionEl.closest('[data-putter-id]')?.dataset.putterId;
    if (putterId) state.selectedPutterId = putterId;
    setRoute('detail');
  }
  if (action === 'account') setRoute('account');
  if (action === 'profile') setRoute('profile');
  if (action === 'thread') {
    state.inboxView = 'thread';
    saveState();
    render();
  }
  if (action === 'inbox-list') {
    state.inboxView = 'list';
    saveState();
    render();
  }
  if (action === 'follow') {
    const handle = actionEl.dataset.handle;
    if (handle && !state.following.includes(handle)) state.following.push(handle);
    saveState();
    showToast(`${handle || 'Collector'} added to Following`);
    render();
  }
  if (action === 'like') showToast('Liked. Social activity is saved locally for now.');
  if (action === 'select-photo-slot') {
    state.activePhotoSlot = actionEl.dataset.slot || 'address';
    const input = actionEl.querySelector('[data-input="putter-photo-camera"]');
    if (input) input.value = '';
    saveState();
  }
  if (action === 'retake-photo') {
    state.activePhotoSlot = actionEl.dataset.slot || 'address';
    state.photoDeleteSlot = null;
    saveState();
    const input = document.querySelector(`[data-input="putter-photo-camera"][data-slot="${state.activePhotoSlot}"]`);
    if (input) input.value = '';
    input?.click();
  }
  if (action === 'delete-photo') {
    state.photoDeleteSlot = actionEl.dataset.slot || state.photoPreview?.slot || null;
    saveState();
    preserveScroll = true;
    render();
  }
  if (action === 'cancel-delete-photo') {
    state.photoDeleteSlot = null;
    saveState();
    preserveScroll = true;
    render();
  }
  if (action === 'confirm-delete-photo') {
    const slot = actionEl.dataset.slot || state.photoDeleteSlot;
    if (slot) {
      state.pendingPhotos = { ...(state.pendingPhotos || {}) };
      state.pendingPhotos[slot] = '';
      if (slot === 'address') state.pendingPhoto = '';
      state.photoPreview = null;
      state.photoDeleteSlot = null;
      saveState();
      showToast(`${PHOTO_SLOTS.find(([id]) => id === slot)?.[1] || 'Photo'} photo deleted.`);
      preserveScroll = true;
      render();
    }
  }
  if (action === 'view-photo') {
    state.photoPreview = { src: actionEl.dataset.photoSrc, label: actionEl.dataset.photoLabel, slot: actionEl.dataset.slot || '' };
    state.photoDeleteSlot = null;
    saveState();
    preserveScroll = true;
    render();
  }
  if (action === 'close-photo') {
    state.photoPreview = null;
    state.photoDeleteSlot = null;
    saveState();
    preserveScroll = true;
    render();
  }
  if (action === 'pick-photo') {
    const input = document.querySelector(`[data-input="putter-photo-camera"][data-slot="${state.activePhotoSlot || 'address'}"]`);
    if (input) input.value = '';
    input?.click();
  }
  if (action === 'pick-upload') {
    state.activePhotoSlot = 'address';
    saveState();
    const input = document.querySelector('[data-input="putter-photo-library"]');
    if (input) input.value = '';
    input?.click();
  }
  if (action === 'draft-putter') showToast('Draft saved locally.');
  if (action === 'save-putter') showToast('Putter saved.');
  if (action === 'send-message') showToast('Message sent locally.');
  if (action === 'go-back') goBack('home');
  if (action === 'edit-current') {
    state.editingPutterId = state.selectedPutterId;
    setRoute('edit');
  }
  if (action === 'delete-putter') {
    state.myPutters = state.myPutters.filter((putter) => putter.id !== actionEl.dataset.putterId);
    saveState();
    showToast('Putter removed from your local collection.');
    setRoute('collection');
  }
  if (action === 'reset-app') {
    localStorage.removeItem(STORAGE_KEY);
    Object.keys(state).forEach((key) => delete state[key]);
    Object.assign(state, structuredClone(seed), { route: 'landing', onboarded: false, history: [] });
    showToast(`${IS_PROTOTYPE ? 'Prototype' : 'App'} reset to the landing page.`);
    render();
  }
});

document.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.dataset.form === 'create-account') {
    const data = Object.fromEntries(new FormData(form));
    state.profile.name = data.name || 'New Collector';
    state.profile.handle = data.handle?.startsWith('@') ? data.handle : `@${data.handle || 'newcollector'}`;
    state.profile.email = data.email || state.profile.email;
    state.profile.initials = initialsFromName(state.profile.name);
    setRoute('setup');
  }
  if (form.dataset.form === 'setup-profile') {
    const data = Object.fromEntries(new FormData(form));
    Object.assign(state.profile, data);
    state.onboarded = true;
    showToast('Profile saved. Welcome to FlatStiks.');
    setRoute('home');
  }
  if (form.dataset.form === 'add-putter') {
    const putter = putterFromForm(form);
    state.myPutters.unshift(putter);
    state.selectedPutterId = putter.id;
    state.pendingPhoto = '';
    state.pendingPhotos = {};
    state.activePhotoSlot = 'address';
    state.photoPreview = null;
    state.photoDeleteSlot = null;
    showToast(`${putter.model} added to your collection.`);
    setRoute('collection');
  }
  if (form.dataset.form === 'edit-putter') {
    const data = Object.fromEntries(new FormData(form));
    const putter = state.myPutters.find((item) => item.id === form.dataset.putterId);
    if (putter) Object.assign(putter, data);
    showToast('Putter updated.');
    setRoute('collection');
  }
});

if (state.onboarded && ['landing', 'create', 'setup'].includes(state.route)) {
  state.route = 'home';
  state.history = [];
}
render();


document.addEventListener('change', async (event) => {
  const input = event.target.closest('[data-input^="putter-photo"]');
  const file = input?.files?.[0];
  if (!file) return;
  const slot = input.dataset.slot || state.activePhotoSlot || 'address';
  showToast('Optimizing photo for this demo...');
  try {
    const photoData = await compressPhoto(file);
    state.pendingPhotos = { ...(state.pendingPhotos || {}), [slot]: photoData };
    if (slot === 'address') state.pendingPhoto = photoData;
    const saved = saveState();
    if (!saved) {
      state.pendingPhotos = { ...(state.pendingPhotos || {}) };
      delete state.pendingPhotos[slot];
      if (slot === 'address') state.pendingPhoto = '';
      input.value = '';
      return;
    }
    showToast(`${PHOTO_SLOTS.find(([id]) => id === slot)?.[1] || 'Photo'} photo added locally.`);
    input.value = '';
    preserveScroll = true;
    render();
  } catch (error) {
    console.warn('Unable to process photo.', error);
    input.value = '';
    showToast('Could not add that photo. Try another image.');
  }
});
