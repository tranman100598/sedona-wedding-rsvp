/**
 * Unified Guest Account, +1 Claim Links, Session & Interactive Wedding-Day Play store.
 * Persists locally today (zero Supabase required) and is structured cleanly
 * so Supabase Auth + Postgres Realtime can replace these functions later.
 */

const ACCOUNT_STORE_KEY = 'sedona_unified_accounts_v1';
const SESSION_KEY = 'sedona_unified_session_v1';

function createInitialAccountsAndPlay() {
  return {
    // Keyed by `${inviteCode}:${guestId}`
    guestAccounts: {
      'SUNSET26:8': {
        key: 'SUNSET26:8',
        inviteCode: 'SUNSET26',
        guestId: 8,
        fullName: 'Hannah Wu',
        email: 'hannah.wu@example.com',
        password: 'sedona',
        claimCode: 'CLAIM-HANNAH',
        status: 'active',
        isPrimary: true,
        isPlusOne: false,
      },
      'SUNSET26:9': {
        key: 'SUNSET26:9',
        inviteCode: 'SUNSET26',
        guestId: 9,
        fullName: 'Jordan Reyes',
        email: '',
        password: '',
        claimCode: 'CLAIM-JORDAN',
        status: 'unclaimed',
        isPrimary: false,
        isPlusOne: false,
      },
      'JADE26:10': {
        key: 'JADE26:10',
        inviteCode: 'JADE26',
        guestId: 10,
        fullName: 'Kevin Pham',
        email: 'kevin.pham@example.com',
        password: 'sedona',
        claimCode: 'CLAIM-KEVIN',
        status: 'active',
        isPrimary: true,
        isPlusOne: false,
      },
      'JADE26:11': {
        key: 'JADE26:11',
        inviteCode: 'JADE26',
        guestId: 11,
        fullName: 'Chloe Pham',
        email: '',
        password: '',
        claimCode: 'CLAIM-CHLOE',
        status: 'unclaimed',
        isPrimary: false,
        isPlusOne: false,
      },
    },
    triviaLeaderboard: [
      { id: 't1', guestName: 'Hannah Wu', score: 5, total: 5, updatedAt: '2026-11-24T20:00:00Z' },
      { id: 't2', guestName: 'Kevin Pham', score: 4, total: 5, updatedAt: '2026-11-25T18:15:00Z' },
      { id: 't3', guestName: 'Chloe Pham', score: 4, total: 5, updatedAt: '2026-11-26T15:30:00Z' },
    ],
    // Keyed by accountKey -> array of checked cell IDs
    bingoByUser: {
      'SUNSET26:8': ['b4', 'b3', 'b5'],
    },
    jukeboxSongs: [
      { id: 's1', title: 'September — Earth, Wind & Fire', requestedBy: 'Hannah Wu', votes: 7 },
      { id: 's2', title: 'Beyond — Leon Bridges', requestedBy: 'Kevin Pham', votes: 5 },
      { id: 's3', title: 'Lover — Taylor Swift', requestedBy: 'Chloe Pham', votes: 4 },
      { id: 's4', title: 'Perfect — Ed Sheeran', requestedBy: 'Jordan Reyes', votes: 3 },
    ],
    liveBlessings: [
      {
        id: 'bl1',
        author: 'Hannah Wu & Jordan Reyes',
        text: 'So thrilled to finally celebrate you two under the Sedona stars! Chúc trăm năm hạnh phúc & 百年好合!',
        createdAt: '2026-11-20T18:30:00Z',
      },
      {
        id: 'bl2',
        author: 'Kevin & Chloe Pham',
        text: 'Cannot wait for the morning tea ceremony and boba cocktails at Tlaquepaque!',
        createdAt: '2026-11-22T21:15:00Z',
      },
    ],
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(ACCOUNT_STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const init = createInitialAccountsAndPlay();
  saveStore(init);
  return init;
}

function saveStore(state) {
  try {
    localStorage.setItem(ACCOUNT_STORE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

function makeClaimCode(name, id) {
  const clean = (name || 'GUEST').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 5);
  return `CLAIM-${clean || 'GUEST'}${id}`;
}

/**
 * Called automatically when a household completes RSVP.
 * Activates the primary guest's account and creates claimable linked accounts
 * for every other household member or +1 entered on the form.
 */
export function provisionHouseholdAccounts({ household, primaryGuestId, email, password }) {
  const store = loadStore();
  const inviteCode = household.inviteCode.toUpperCase();
  const primaryId = primaryGuestId || household.guests[0]?.id;

  const createdAccounts = [];

  for (const g of household.guests) {
    const key = `${inviteCode}:${g.id}`;
    const existing = store.guestAccounts[key];
    const isPrimary = g.id === primaryId;

    const record = {
      key,
      inviteCode,
      guestId: g.id,
      fullName: g.fullName,
      email: isPrimary ? (email || household.email || existing?.email || '').trim() : existing?.email || '',
      password: isPrimary
        ? password || existing?.password || 'sedona'
        : existing?.password || '',
      claimCode: existing?.claimCode || makeClaimCode(g.fullName, g.id),
      status: isPrimary ? 'active' : existing?.status || 'unclaimed',
      isPrimary,
      isPlusOne: Boolean(g.isPlusOne),
    };

    store.guestAccounts[key] = record;
    createdAccounts.push(record);
  }

  // Also add any new song request or blessing from RSVP into the live arcade!
  if (household.songRequest?.trim()) {
    const exists = store.jukeboxSongs.some(
      (s) => s.title.toLowerCase() === household.songRequest.trim().toLowerCase()
    );
    if (!exists) {
      store.jukeboxSongs.unshift({
        id: `s-${Date.now()}`,
        title: household.songRequest.trim(),
        requestedBy: household.guests[0]?.fullName || household.householdName,
        votes: 1,
      });
    }
  }

  if (household.blessingNote?.trim()) {
    const exists = store.liveBlessings.some(
      (b) => b.text.toLowerCase() === household.blessingNote.trim().toLowerCase()
    );
    if (!exists) {
      store.liveBlessings.unshift({
        id: `bl-${Date.now()}`,
        author: household.householdName,
        text: household.blessingNote.trim(),
        createdAt: new Date().toISOString(),
      });
    }
  }

  saveStore(store);

  const primaryAccount = createdAccounts.find((a) => a.isPrimary) || createdAccounts[0];
  if (primaryAccount) {
    setActiveSession(primaryAccount);
  }

  return {
    primaryAccount,
    householdAccounts: createdAccounts,
  };
}

export function getHouseholdAccounts(household) {
  if (!household) return [];
  const store = loadStore();
  const inviteCode = household.inviteCode.toUpperCase();
  let changed = false;

  const list = household.guests.map((g, idx) => {
    const key = `${inviteCode}:${g.id}`;
    if (!store.guestAccounts[key]) {
      store.guestAccounts[key] = {
        key,
        inviteCode,
        guestId: g.id,
        fullName: g.fullName,
        email: idx === 0 ? household.email || '' : '',
        password: '',
        claimCode: makeClaimCode(g.fullName, g.id),
        status: 'unclaimed',
        isPrimary: idx === 0,
        isPlusOne: Boolean(g.isPlusOne),
      };
      changed = true;
    } else if (store.guestAccounts[key].fullName !== g.fullName) {
      store.guestAccounts[key].fullName = g.fullName;
      changed = true;
    }
    return store.guestAccounts[key];
  });

  if (changed) saveStore(store);
  return list;
}

export function setActiveSession(account) {
  if (!account) return;
  try {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        key: account.key,
        inviteCode: account.inviteCode,
        guestId: account.guestId,
        fullName: account.fullName,
        email: account.email,
      })
    );
  } catch {
    // ignore
  }
}

export function getSavedSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export function signInWithIdentifier({ identifier, password }) {
  const store = loadStore();
  const q = String(identifier || '').trim().toLowerCase();
  if (!q) throw new Error('Enter your email, name, or invite code.');

  const accounts = Object.values(store.guestAccounts);
  const match = accounts.find(
    (a) =>
      a.status === 'active' &&
      (a.email.toLowerCase() === q ||
        a.fullName.toLowerCase() === q ||
        a.inviteCode.toLowerCase() === q)
  );

  if (!match) {
    throw new Error(
      'No active account found for that email or code. Complete your RSVP or claim a +1 link first.'
    );
  }

  if (match.password && password && match.password !== password) {
    throw new Error('Incorrect password. (Demo accounts use password "sedona".)');
  }

  setActiveSession(match);
  return match;
}

export function findAccountByClaimCode(claimCode) {
  const store = loadStore();
  const upper = String(claimCode || '').trim().toUpperCase();
  return Object.values(store.guestAccounts).find((a) => a.claimCode.toUpperCase() === upper) || null;
}

export function claimLinkedAccount({ claimCode, fullName, email, password }) {
  const store = loadStore();
  const upper = String(claimCode || '').trim().toUpperCase();
  const acct = Object.values(store.guestAccounts).find(
    (a) => a.claimCode.toUpperCase() === upper
  );

  if (!acct) {
    throw new Error('Claim code not found. Ask your household host to share their link again.');
  }

  acct.fullName = (fullName || acct.fullName).trim();
  acct.email = (email || '').trim();
  acct.password = password || 'sedona';
  acct.status = 'active';
  store.guestAccounts[acct.key] = acct;
  saveStore(store);
  setActiveSession(acct);
  return acct;
}

// --- Interactive Wedding-Day Play Helpers ---

export function getPlayState(accountKey) {
  const store = loadStore();
  return {
    leaderboard: [...store.triviaLeaderboard].sort((a, b) => b.score - a.score),
    bingoChecked: store.bingoByUser[accountKey] || ['b4'],
    jukeboxSongs: [...store.jukeboxSongs].sort((a, b) => b.votes - a.votes),
    liveBlessings: [...store.liveBlessings],
  };
}

export function recordTriviaScore({ accountKey, guestName, score, total }) {
  const store = loadStore();
  const idx = store.triviaLeaderboard.findIndex((r) => r.id === accountKey || r.guestName === guestName);
  const entry = {
    id: accountKey || `t-${Date.now()}`,
    guestName,
    score,
    total,
    updatedAt: new Date().toISOString(),
  };
  if (idx >= 0) {
    store.triviaLeaderboard[idx] = entry;
  } else {
    store.triviaLeaderboard.push(entry);
  }
  saveStore(store);
  return getPlayState(accountKey);
}

export function toggleBingoCell({ accountKey, cellId }) {
  const store = loadStore();
  const current = new Set(store.bingoByUser[accountKey] || ['b4']);
  if (cellId !== 'b4') {
    if (current.has(cellId)) current.delete(cellId);
    else current.add(cellId);
  }
  store.bingoByUser[accountKey] = [...current];
  saveStore(store);
  return getPlayState(accountKey);
}

export function upvoteJukeboxSong({ accountKey, songId }) {
  const store = loadStore();
  const song = store.jukeboxSongs.find((s) => s.id === songId);
  if (song) song.votes += 1;
  saveStore(store);
  return getPlayState(accountKey);
}

export function addJukeboxSong({ accountKey, title, requestedBy }) {
  const store = loadStore();
  if (title.trim()) {
    store.jukeboxSongs.unshift({
      id: `s-${Date.now()}`,
      title: title.trim(),
      requestedBy,
      votes: 1,
    });
    saveStore(store);
  }
  return getPlayState(accountKey);
}

export function postLiveBlessing({ accountKey, author, text }) {
  const store = loadStore();
  if (text.trim()) {
    store.liveBlessings.unshift({
      id: `bl-${Date.now()}`,
      author,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    });
    saveStore(store);
  }
  return getPlayState(accountKey);
}
