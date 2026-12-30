import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateBetaSignup,
  filterDevlogEntries,
  checkRadioEligibility,
  findBareGraftOccurrences,
  getWitnessedHeatSummary,
} from './siteLogic';
import {
  BRAND_INFO,
  WORLD_LOCATIONS,
  GAME_SYSTEMS,
  CHARACTERS,
  CASTING_ROLES,
  DEVLOG_ENTRIES,
  FAQ_ITEMS,
  PRESS_FACTSHEET,
  MOCK_RADIO_STATIONS,
  MOCK_HOMES_LISTINGS,
  MAP_STATS,
  SOCIAL_LINKS,
  AUTHENTIC_CAPTURES,
  AUTHENTIC_MAP_LABEL,
  AUTHENTIC_LEEDS_LABEL,
  CONCEPT_IMAGES,
  CONCEPT_LABEL,
  TIMELINE_MILESTONES,
  OFFICIAL_LINKS,
} from '../data/siteData';

test('validateBetaSignup rejects empty fields with explicit errors', () => {
  const result = validateBetaSignup({
    name: '',
    email: '',
    platform: '',
    pcSpec: '',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.platform);
  assert.ok(result.errors.pcSpec);
});

test('validateBetaSignup rejects malformed email and short PC specs', () => {
  const result = validateBetaSignup({
    name: 'Samira',
    email: 'not-an-email',
    platform: 'Steam Deck',
    pcSpec: 'PC',
  });
  assert.equal(result.valid, false);
  assert.equal(result.errors.name, undefined);
  assert.ok(result.errors.email);
  assert.equal(result.errors.platform, undefined);
  assert.ok(result.errors.pcSpec);
});

test('validateBetaSignup accepts valid details and trims whitespace', () => {
  const result = validateBetaSignup({
    name: '  Samira Patel  ',
    email: ' samira@example.com ',
    platform: 'Linux',
    pcSpec: '  Ryzen 5 5600, RX 6600, 16GB RAM  ',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.sanitized, {
    name: 'Samira Patel',
    email: 'samira@example.com',
    platform: 'Linux',
    pcSpec: 'Ryzen 5 5600, RX 6600, 16GB RAM',
  });
});

test('filterDevlogEntries returns all entries or only matching category', () => {
  const all = filterDevlogEntries(DEVLOG_ENTRIES, 'All');
  assert.equal(all.length, DEVLOG_ENTRIES.length);

  const audio = filterDevlogEntries(DEVLOG_ENTRIES, 'Audio');
  assert.equal(audio.length, 1);
  assert.equal(audio[0].category, 'Audio');
});

test('checkRadioEligibility enforces existing, non-exclusive, credit-link rules', () => {
  const missing = checkRadioEligibility({
    existingTrackOnly: true,
    nonExclusiveAgreed: false,
    creditLinkProvided: false,
  });
  assert.equal(missing.eligible, false);
  assert.equal(missing.missing.length, 2);

  const eligible = checkRadioEligibility({
    existingTrackOnly: true,
    nonExclusiveAgreed: true,
    creditLinkProvided: true,
  });
  assert.equal(eligible.eligible, true);
  assert.equal(eligible.missing.length, 0);
});

test('getWitnessedHeatSummary covers all four heat stages', () => {
  assert.equal(getWitnessedHeatSummary(0).label, 'Unremarked');
  assert.equal(getWitnessedHeatSummary(1).label, 'Recognised');
  assert.equal(getWitnessedHeatSummary(2).label, 'Flagged');
  assert.equal(getWitnessedHeatSummary(3).label, 'Named');
});

test('MAP_STATS matches authentic map key counts and labels', () => {
  assert.deepEqual(
    MAP_STATS.map((s) => `${s.value} ${s.label.toLowerCase()} (${s.source})`),
    ['644 shops (from the map)', '268 motor trade (from the map)', '41 travel (from the map)'],
  );
});

test('SOCIAL_LINKS includes all required channels and itch.io draft label', () => {
  const byId = Object.fromEntries(SOCIAL_LINKS.map((s) => [s.id, s]));
  assert.equal(byId.youtube.href, 'https://youtube.com/@PlayGraft');
  assert.equal(byId.x.href, 'https://x.com/PlayGraft');
  assert.equal(byId.bluesky.href, 'https://playgraft.bsky.social');
  assert.equal(byId.reddit.href, 'https://reddit.com/user/playgraft');
  assert.equal(byId.twitch.href, 'https://twitch.tv/playgraft');
  assert.equal(byId.facebook.href, 'https://facebook.com/PlayGraft');
  assert.equal(byId.tiktok.href, 'https://tiktok.com/@playgraft');
  assert.equal(byId.discord.href, OFFICIAL_LINKS.discord);
  assert.equal(byId.itch.href, 'https://playgraft.itch.io/graft-west-yorkshire');
  assert.equal(byId.itch.note, 'draft / coming soon');
  assert.equal(byId.contact.href, 'mailto:playgraft@proton.me');
});

test('AUTHENTIC_CAPTURES contains map and 3 Leeds centre captures with exact authentic labels', () => {
  assert.equal(AUTHENTIC_CAPTURES.length, 4);
  const mapCapture = AUTHENTIC_CAPTURES.find((g) => g.isMap);
  const leedsCaptures = AUTHENTIC_CAPTURES.filter((g) => !g.isMap);

  assert.ok(mapCapture);
  assert.equal(mapCapture.title, 'Map — West Yorkshire');
  assert.equal(mapCapture.badgeLabel, AUTHENTIC_MAP_LABEL);

  assert.equal(leedsCaptures.length, 3);
  for (const item of leedsCaptures) {
    assert.equal(item.title, 'Leeds centre');
    assert.equal(item.badgeLabel, AUTHENTIC_LEEDS_LABEL);
    assert.match(item.alt, /authentic capture — Leeds/i);
  }
});

test('CONCEPT_IMAGES are strictly labelled non-gameplay and never collide with authentic captures', () => {
  const concepts = Object.values(CONCEPT_IMAGES);
  const authenticPaths = new Set(AUTHENTIC_CAPTURES.map((c) => c.imageSrc));
  assert.equal(concepts.length, 6);
  for (const img of concepts) {
    assert.equal(img.label, CONCEPT_LABEL);
    assert.match(img.alt, /concept placeholder — not gameplay/i);
    assert.equal(authenticPaths.has(img.src), false);
  }
});

test('findBareGraftOccurrences flags bare GRAFT and allows full title', () => {
  assert.deepEqual(findBareGraftOccurrences('Play GRAFT: West Yorkshire now.'), []);
  assert.deepEqual(findBareGraftOccurrences('Contact playgraft@proton.me or PlayGraft.'), []);
  assert.equal(findBareGraftOccurrences('Welcome to GRAFT on PC.').length, 1);
});

test('all siteData copy complies with full title rule (never bare GRAFT)', () => {
  const serialized = JSON.stringify({
    BRAND_INFO,
    WORLD_LOCATIONS,
    GAME_SYSTEMS,
    CHARACTERS,
    CASTING_ROLES,
    DEVLOG_ENTRIES,
    FAQ_ITEMS,
    PRESS_FACTSHEET,
    MOCK_RADIO_STATIONS,
    MOCK_HOMES_LISTINGS,
    MAP_STATS,
    SOCIAL_LINKS,
    AUTHENTIC_CAPTURES,
    CONCEPT_IMAGES,
    TIMELINE_MILESTONES,
    OFFICIAL_LINKS,
  });
  assert.deepEqual(findBareGraftOccurrences(serialized), []);
});
