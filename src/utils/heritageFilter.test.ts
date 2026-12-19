import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPostmarkLabel,
  computeGuestbookResearchStats,
  createDefaultArchiveVisitLog,
  filterHeritageSites,
  filterTributesByZone,
  formatVisitDateLabel,
  getVietnamZoneCounts,
  normalizeTributeRecord,
  normalizeVietnameseText,
  parseArchiveVisitLog,
  pickDifferentTributeIndex,
  recordArchiveVisit,
  validateTributeInput,
} from './heritageFilter';
import { HERITAGE_SITES, SEED_TRIBUTES } from '../data/heritageData';
import { CURATED_RESOURCES } from '../data/archiveResources';
import {
  COASTAL_ISLETS,
  getCustomMapViewBox,
  getPercentInViewBox,
  MAP_HEIGHT,
  MAP_WIDTH,
  PHU_QUOC_PATH,
  projectVietnamCoord,
  toSmoothSvgPath,
  VIETNAM_MAINLAND_PATH,
  VIETNAM_RIVERS,
  ZONE_DIVIDER_LINES,
  ZONE_VIEWBOXES,
} from './vietnamMapProjection';

test('normalizeVietnameseText strips Vietnamese diacritics and converts đ to d', () => {
  assert.equal(normalizeVietnameseText('Nhà tù Hỏa Lò'), 'nha tu hoa lo');
  assert.equal(normalizeVietnameseText('Địa đạo Vịnh Mốc'), 'dia dao vinh moc');
  assert.equal(normalizeVietnameseText('Nhà mồ Ba Chúc'), 'nha mo ba chuc');
});

test('filterHeritageSites filters accurately by Vietnam zone and historical era across 39 sites', () => {
  const allSites = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: '',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(allSites.length, 39);

  const centralSites = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: '',
    vietnamZone: 'central',
    category: 'all',
  });
  assert.equal(centralSites.length, 18);
  assert.ok(centralSites.every((s) => s.vietnamZone === 'central'));

  const reunificationEra = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: '',
    vietnamZone: 'all',
    era: 'reunification-war',
    category: 'all',
  });
  assert.equal(reunificationEra.length, 20);
  assert.ok(reunificationEra.every((s) => s.era === 'reunification-war'));
});

test('filterHeritageSites supports accented and unaccented Vietnamese search queries', () => {
  const accented = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'Phú Quốc',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(accented.length, 1);
  assert.equal(accented[0].id, 'phu-quoc');

  const unaccented = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'hang tam co',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(unaccented.length, 1);
  assert.equal(unaccented[0].id, 'hang-tam-co');

  const truongBon = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'Truông Bồn',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(truongBon.length, 1);
  assert.equal(truongBon[0].id, 'truong-bon');

  const bacMe = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'cang bac me',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(bacMe.length, 1);
  assert.equal(bacMe[0].id, 'cang-bac-me');

  const baoLinda = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'bão Linda',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(baoLinda.length, 1);
  assert.equal(baoLinda[0].id, 'bao-linda-1997');

  const taCon = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'Tà Cơn',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(taCon.length, 1);
  assert.equal(taCon[0].id, 'san-bay-ta-con');

  const hienLuong = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'Hiền Lương',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.equal(hienLuong.length, 1);
  assert.equal(hienLuong[0].id, 'cau-hien-luong');

  const byLocation = filterHeritageSites(HERITAGE_SITES, {
    searchQuery: 'an giang',
    vietnamZone: 'all',
    category: 'all',
  });
  assert.ok(byLocation.some((s) => s.id === 'ba-chuc'));
});

test('getVietnamZoneCounts returns accurate totals for 39 Vietnam sites across 3 zones', () => {
  assert.deepEqual(getVietnamZoneCounts(HERITAGE_SITES), {
    all: 39,
    north: 11,
    central: 18,
    south: 10,
  });

  // Verify every site has a curated archive resource URL and non-empty street address
  for (const site of HERITAGE_SITES) {
    assert.ok(CURATED_RESOURCES[site.id], `Missing CURATED_RESOURCES entry for ${site.id}`);
    assert.ok(CURATED_RESOURCES[site.id].url.startsWith('https://'), `Invalid URL for ${site.id}`);
    assert.ok(site.practicalInfo.address.trim().length > 8, `Missing street address for ${site.id}`);
  }
});

test('validateTributeInput enforces non-empty author and meaningful reflection message', () => {
  assert.ok(validateTributeInput('', 'Một lời tri ân sâu sắc gửi tới quá khứ.') !== null);
  assert.ok(validateTributeInput('Minh Anh', 'Ngắn') !== null);
  assert.equal(
    validateTributeInput('Minh Anh', 'Xin nghiêng mình tri ân những người đã ngã xuống vì hòa bình.'),
    null
  );
});

test('projectVietnamCoord preserves accurate North-South and West-East geographic ordering', () => {
  const hoaLo = HERITAGE_SITES.find((s) => s.id === 'hoa-lo')!;
  const quangTri = HERITAGE_SITES.find((s) => s.id === 'quang-tri')!;
  const conDao = HERITAGE_SITES.find((s) => s.id === 'con-dao')!;
  const dienBien = HERITAGE_SITES.find((s) => s.id === 'dien-bien-phu')!;
  const sonMy = HERITAGE_SITES.find((s) => s.id === 'son-my')!;

  const pHoaLo = projectVietnamCoord(hoaLo.coordinates.lat, hoaLo.coordinates.lng);
  const pQuangTri = projectVietnamCoord(quangTri.coordinates.lat, quangTri.coordinates.lng);
  const pConDao = projectVietnamCoord(conDao.coordinates.lat, conDao.coordinates.lng);
  const pDienBien = projectVietnamCoord(dienBien.coordinates.lat, dienBien.coordinates.lng);
  const pSonMy = projectVietnamCoord(sonMy.coordinates.lat, sonMy.coordinates.lng);

  assert.ok(pHoaLo.y < pQuangTri.y && pQuangTri.y < pConDao.y);
  assert.ok(pDienBien.x < pHoaLo.x && pHoaLo.x < pSonMy.x);

  const percentInNorth = getPercentInViewBox(pHoaLo, ZONE_VIEWBOXES.north);
  assert.ok(percentInNorth.leftPercent > 0 && percentInNorth.leftPercent < 100);
  assert.ok(percentInNorth.topPercent > 0 && percentInNorth.topPercent < 100);
  assert.equal(ZONE_DIVIDER_LINES.length, 2);
});

test('smooth SVG coastline, rivers, islands, and custom zoom viewBox preserve geometry invariants', () => {
  assert.ok(VIETNAM_MAINLAND_PATH.startsWith('M '));
  assert.ok(VIETNAM_MAINLAND_PATH.includes(' C '));
  assert.ok(VIETNAM_MAINLAND_PATH.endsWith('Z'));
  assert.ok(PHU_QUOC_PATH.endsWith('Z'));

  const openPath = toSmoothSvgPath(
    [
      [21.0, 105.0],
      [20.5, 106.0],
      [20.2, 106.5],
    ],
    false
  );
  assert.ok(openPath.startsWith('M ') && !openPath.endsWith('Z'));

  assert.ok(VIETNAM_RIVERS.length >= 6);
  assert.ok(COASTAL_ISLETS.length >= 6);

  const hoaLo = HERITAGE_SITES.find((s) => s.id === 'hoa-lo')!;
  const focus = projectVietnamCoord(hoaLo.coordinates.lat, hoaLo.coordinates.lng);
  const zoomed = getCustomMapViewBox('all', 2.0, focus);

  assert.ok(zoomed.x >= 0 && zoomed.y >= 0);
  assert.ok(zoomed.x + zoomed.width <= MAP_WIDTH);
  assert.ok(zoomed.y + zoomed.height <= MAP_HEIGHT);

  const baseRatio = MAP_WIDTH / MAP_HEIGHT;
  const zoomedRatio = zoomed.width / zoomed.height;
  assert.ok(Math.abs(baseRatio - zoomedRatio) < 0.01);
});

test('postcard guestbook helpers normalize legacy records, build postmarks, filter by zone, and cycle randomly', () => {
  assert.equal(SEED_TRIBUTES.length, 0);

  const postmark = buildPostmarkLabel('Quận Hoàn Kiếm, Hà Nội', new Date(2026, 11, 13));
  assert.equal(postmark, 'HÀ NỘI · 12.2026');

  const legacy = normalizeTributeRecord(
    {
      id: 'legacy-1',
      author: 'Hải Đăng',
      siteName: 'Di tích Nhà tù Hỏa Lò',
      message: 'Một trải nghiệm lắng đọng sâu sắc về ý chí kiên cường.',
      dateLabel: 'Tháng 11, 2026',
    },
    HERITAGE_SITES
  );
  assert.equal(legacy.zone, 'north');
  assert.equal(legacy.emblem, 'chrysanthemum');
  assert.equal(legacy.offeringsCount, 1);
  assert.equal(legacy.fact, '');
  assert.ok(legacy.postmark.includes('HÀ NỘI'));

  const fixtureTributes = [
    legacy,
    normalizeTributeRecord(
      {
        id: 'fixture-2',
        author: 'Bạn đọc',
        siteName: 'Di tích Quốc gia đặc biệt Thành cổ Quảng Trị',
        message: 'Ghi chú thử nghiệm tại Thành cổ Quảng Trị.',
        dateLabel: 'Tháng 12, 2026',
      },
      HERITAGE_SITES
    ),
  ];

  const centralOnly = filterTributesByZone(fixtureTributes, 'central');
  assert.equal(centralOnly.length, 1);
  assert.ok(centralOnly.every((t) => t.zone === 'central'));

  const nextIdx = pickDifferentTributeIndex(fixtureTributes.length, 0, 0.25);
  assert.notEqual(nextIdx, 0);
  assert.ok(nextIdx >= 1 && nextIdx < fixtureTributes.length);
});

test('post-visit emotion stats and archive visit log helpers track research metrics accurately', () => {
  const sample = [
    normalizeTributeRecord(
      {
        id: 't1',
        author: 'An',
        siteName: 'Di tích Nhà tù Hỏa Lò',
        message: 'Rất xúc động và về nhà đã đọc thêm tư liệu lịch sử.',
        dateLabel: 'Tháng 12, 2026',
        emotion: 'moved',
        followUpStatus: 'researched',
        fact: '  Cổng chính giữ nguyên dòng chữ Maison Centrale từ năm 1896.  ',
      },
      HERITAGE_SITES
    ),
    normalizeTributeRecord(
      {
        id: 't2',
        author: 'Bình',
        siteName: 'Di tích Quốc gia đặc biệt Thành cổ Quảng Trị',
        message: 'Lặng người trước những kỷ vật tại bảo tàng.',
        dateLabel: 'Tháng 12, 2026',
        emotion: 'reflective',
        followUpStatus: 'planning',
      },
      HERITAGE_SITES
    ),
    normalizeTributeRecord(
      {
        id: 't3',
        author: 'Chi',
        siteName: 'Khu di tích Địa đạo Củ Chi',
        message: 'Chuyến đi rất ý nghĩa dù mình chưa kịp tìm hiểu sâu thêm.',
        dateLabel: 'Tháng 12, 2026',
        emotion: 'grateful',
        followUpStatus: 'not-yet',
      },
      HERITAGE_SITES
    ),
  ];

  assert.equal(sample[0].fact, 'Cổng chính giữ nguyên dòng chữ Maison Centrale từ năm 1896.');
  const stats = computeGuestbookResearchStats(sample);
  assert.equal(stats.total, 3);
  assert.equal(stats.researchedCount, 1);
  assert.equal(stats.planningCount, 1);
  assert.equal(stats.notYetCount, 1);
  assert.equal(stats.factsCount, 1);
  assert.equal(stats.researchedRatePercent, 33);
  assert.equal(stats.emotionCounts.moved, 1);
  assert.equal(stats.emotionCounts.reflective, 1);
  assert.equal(stats.emotionCounts.grateful, 1);
  assert.equal(stats.emotionCounts.troubled, 0);

  const initial = createDefaultArchiveVisitLog();
  assert.equal(initial.totalVisits, 0);
  assert.equal(formatVisitDateLabel(initial.lastVisitedAt), 'Chưa có lượt truy cập');

  const d1 = new Date(2026, 11, 18, 20, 47, 0);
  const visitedOnce = recordArchiveVisit(initial, d1);
  assert.equal(visitedOnce.totalVisits, 1);
  assert.equal(visitedOnce.recentTimestamps.length, 1);
  assert.equal(formatVisitDateLabel(visitedOnce.lastVisitedAt), '18/12/2026 · 20:47');

  const clickedHoaLo = recordArchiveVisit(visitedOnce, d1, 'hoa-lo');
  assert.equal(clickedHoaLo.totalVisits, 1);
  assert.equal(clickedHoaLo.siteClicks['hoa-lo'], 1);

  const parsed = parseArchiveVisitLog(JSON.stringify(clickedHoaLo));
  assert.deepEqual(parsed, clickedHoaLo);

  const corrupt = parseArchiveVisitLog('{not-json');
  assert.deepEqual(corrupt, initial);
});
