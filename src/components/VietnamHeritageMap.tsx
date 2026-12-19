import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowUpRight, ExternalLink, Layers, MapPin, Navigation } from 'lucide-react';
import type { HeritageSite, VietnamZone } from '../types/heritage';
import { formatVietnamCoordinates } from '../utils/vietnamMapProjection';
import { HeritageImage } from './HeritageImage';

interface VietnamHeritageMapProps {
  sites: HeritageSite[];
  selectedSiteId: string;
  vietnamZone: VietnamZone;
  zoneCounts: Record<VietnamZone, number>;
  onSelectSite: (siteId: string) => void;
  onZoneChange: (zone: VietnamZone) => void;
  onOpenGuide: (site: HeritageSite) => void;
}

type MapLayerId = 'street' | 'osm' | 'satellite';

const MAP_LAYERS: Record<
  MapLayerId,
  { label: string; url: string; attribution: string; maxZoom: number }
> = {
  street: {
    label: 'Đường phố',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19,
  },
  osm: {
    label: 'Địa hình',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19,
  },
  satellite: {
    label: 'Vệ tinh',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18,
  },
};

const MAP_ZONE_TABS: { id: VietnamZone; label: string }[] = [
  { id: 'all', label: 'Toàn quốc' },
  { id: 'north', label: 'Miền Bắc' },
  { id: 'central', label: 'Miền Trung' },
  { id: 'south', label: 'Miền Nam' },
];

const ZONE_BOUNDS: Record<VietnamZone, L.LatLngBoundsExpression> = {
  all: [
    [8.3, 102.0],
    [23.5, 111.5],
  ],
  north: [
    [19.7, 102.2],
    [23.5, 107.6],
  ],
  central: [
    [12.0, 105.6],
    [19.5, 109.6],
  ],
  south: [
    [8.3, 103.5],
    [12.0, 107.8],
  ],
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildMarkerIcon(indexNumber: number, isActive: boolean): L.DivIcon {
  const size = isActive ? 32 : 24;
  const bg = isActive ? '#9E2A2B' : '#6B3E26';
  const ring = isActive ? '0 0 0 4px rgba(158, 42, 43, 0.25), 0 3px 10px rgba(35,30,26,0.32)' : '0 2px 6px rgba(35,30,26,0.28)';
  const fontSize = isActive ? 11 : 10;

  return L.divIcon({
    className: 'kyuc-leaflet-marker-wrap',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:9999px;background:${bg};color:#FAF7F2;border:2px solid #FFFDF9;box-shadow:${ring};font-family:'Be Vietnam Pro',sans-serif;font-size:${fontSize}px;font-weight:600;line-height:1;transition:transform 150ms ease;">${indexNumber}</span>`,
  });
}

function buildPopupContent(site: HeritageSite): string {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.coordinates.lat},${site.coordinates.lng}`;
  const coordsText = formatVietnamCoordinates(site.coordinates.lat, site.coordinates.lng);

  return `
    <div class="kyuc-popup-card">
      <div class="kyuc-popup-media">
        <img src="${escapeHtml(site.imageUrl)}" alt="${escapeHtml(site.name)}" class="heritage-photo-grade" />
      </div>
      <div class="kyuc-popup-body">
        <p class="kyuc-popup-meta">${escapeHtml(site.vietnamZoneLabel)} · ${escapeHtml(site.period)}</p>
        <h4 class="kyuc-popup-title">${escapeHtml(site.name)}</h4>
        <div class="kyuc-popup-address">
          <span class="kyuc-popup-address-label">Địa chỉ:</span>
          <span>${escapeHtml(site.practicalInfo.address)}</span>
        </div>
        <p class="kyuc-popup-coords">${escapeHtml(coordsText)}</p>
        <div class="kyuc-popup-actions">
          <button type="button" data-open-guide="${escapeHtml(site.id)}" class="kyuc-popup-btn-primary">
            Mở cẩm nang tham quan
          </button>
          <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="kyuc-popup-btn-link">
            Chỉ đường Maps
          </a>
        </div>
      </div>
    </div>
  `;
}

export function VietnamHeritageMap({
  sites,
  selectedSiteId,
  vietnamZone,
  zoneCounts,
  onSelectSite,
  onZoneChange,
  onOpenGuide,
}: VietnamHeritageMapProps) {
  const [layerId, setLayerId] = useState<MapLayerId>('street');
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());
  const openGuideRef = useRef(onOpenGuide);
  const selectSiteRef = useRef(onSelectSite);
  const sitesRef = useRef(sites);
  const shouldOpenPopupRef = useRef(false);
  const prevZoneRef = useRef<VietnamZone>(vietnamZone);
  const pendingMoveEndRef = useRef<(() => void) | null>(null);

  openGuideRef.current = onOpenGuide;
  selectSiteRef.current = onSelectSite;
  sitesRef.current = sites;

  const activeSite = sites.find((s) => s.id === selectedSiteId) ?? sites[0] ?? null;

  const clearPendingMoveEnd = (map: L.Map) => {
    if (pendingMoveEndRef.current) {
      map.off('moveend', pendingMoveEndRef.current);
      pendingMoveEndRef.current = null;
    }
  };

  const focusMarkerWithPopup = (map: L.Map, marker: L.Marker, site: HeritageSite) => {
    clearPendingMoveEnd(map);
    const targetZoom = Math.max(map.getZoom(), 13);
    const markerLatLng = L.latLng(site.coordinates.lat, site.coordinates.lng);
    const mapHeight = map.getSize().y || 520;
    // Shift camera target upward so the marker sits in the lower third and the popup photo never clips.
    const verticalOffsetPx = Math.min(165, Math.max(125, Math.round(mapHeight * 0.29)));
    const projected = map.project(markerLatLng, targetZoom);
    const targetCenter = map.unproject(L.point(projected.x, projected.y - verticalOffsetPx), targetZoom);

    const openPopup = () => {
      pendingMoveEndRef.current = null;
      marker.openPopup();
    };

    const alreadyAtTarget =
      map.getZoom() === targetZoom && map.getCenter().distanceTo(targetCenter) < 15;

    if (alreadyAtTarget) {
      marker.openPopup();
      return;
    }

    map.closePopup();
    map.stop();
    pendingMoveEndRef.current = openPopup;
    map.once('moveend', openPopup);
    map.flyTo(targetCenter, targetZoom, { duration: 0.55 });
  };

  // Initialize Leaflet Map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) {
      return;
    }

    const map = L.map(container, {
      center: [16.05, 106.5],
      zoom: 6,
      minZoom: 5,
      maxZoom: 18,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.control.scale({ position: 'bottomleft', imperial: false, maxWidth: 110 }).addTo(map);

    const cfg = MAP_LAYERS.street;
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);

    // Subtle East Sea sovereignty labels (Hoàng Sa & Trường Sa)
    const sovereigntyLabels: { pos: L.LatLngExpression; name: string; sub: string }[] = [
      { pos: [16.5, 111.8], name: 'QĐ. Hoàng Sa', sub: '(Việt Nam)' },
      { pos: [10.1, 113.8], name: 'QĐ. Trường Sa', sub: '(Việt Nam)' },
    ];
    for (const item of sovereigntyLabels) {
      L.marker(item.pos, {
        interactive: false,
        icon: L.divIcon({
          className: 'kyuc-sea-label',
          iconSize: [120, 32],
          iconAnchor: [60, 16],
          html: `<div style="text-align:center;font-family:'Be Vietnam Pro',sans-serif;font-size:10px;line-height:1.25;color:#5A4D3E;text-shadow:0 0 3px #FAF7F2,0 0 5px #FAF7F2;pointer-events:none;white-space:nowrap;"><strong>${item.name}</strong><br/><span style="font-size:9px;opacity:0.85;">${item.sub}</span></div>`,
        }),
      }).addTo(map);
    }

    markersLayerRef.current = L.layerGroup().addTo(map);

    // Delegate click on "Mở cẩm nang tham quan" inside Leaflet popup HTML
    const handlePopupClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest('[data-open-guide]') as HTMLElement | null;
      if (!btn) return;
      const siteId = btn.getAttribute('data-open-guide');
      const matched = sitesRef.current.find((s) => s.id === siteId);
      if (matched) {
        openGuideRef.current(matched);
      }
    };

    container.addEventListener('click', handlePopupClick);
    map.fitBounds(ZONE_BOUNDS[vietnamZone], { padding: [26, 26] });
    mapRef.current = map;

    return () => {
      clearPendingMoveEnd(map);
      container.removeEventListener('click', handlePopupClick);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
      markerMapRef.current.clear();
    };
  }, []);

  // Swap tile layer when user changes map style
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = MAP_LAYERS[layerId];
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
  }, [layerId]);

  // Fit bounds when regional zone filter changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (prevZoneRef.current !== vietnamZone) {
      prevZoneRef.current = vietnamZone;
      shouldOpenPopupRef.current = false;
      clearPendingMoveEnd(map);
      map.closePopup();
      map.flyToBounds(ZONE_BOUNDS[vietnamZone], {
        padding: [28, 28],
        duration: 0.7,
        maxZoom: vietnamZone === 'all' ? 6 : 8,
      });
    }
  }, [vietnamZone]);

  // Rebuild markers only when the filtered sites array changes
  useEffect(() => {
    const group = markersLayerRef.current;
    const map = mapRef.current;
    if (!group || !map) return;

    group.clearLayers();
    markerMapRef.current.clear();

    sites.forEach((site, idx) => {
      const isActive = site.id === selectedSiteId;
      const marker = L.marker([site.coordinates.lat, site.coordinates.lng], {
        icon: buildMarkerIcon(idx + 1, isActive),
        zIndexOffset: isActive ? 1000 : idx,
        title: site.name,
        alt: `${site.name} — ${site.practicalInfo.address}`,
      });

      marker.bindPopup(buildPopupContent(site), {
        maxWidth: 290,
        minWidth: 245,
        className: 'kyuc-leaflet-popup',
        autoPan: true,
        autoPanPaddingTopLeft: [18, 20],
        autoPanPaddingBottomRight: [18, 18],
      });

      marker.on('click', () => {
        shouldOpenPopupRef.current = true;
        selectSiteRef.current(site.id);
      });

      marker.addTo(group);
      markerMapRef.current.set(site.id, marker);
    });
  }, [sites]);

  // Update active marker styling in place so open popups never get torn down
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    sites.forEach((site, idx) => {
      const marker = markerMapRef.current.get(site.id);
      if (!marker) return;
      const isActive = activeSite?.id === site.id;
      marker.setIcon(buildMarkerIcon(idx + 1, isActive));
      marker.setZIndexOffset(isActive ? 1000 : idx);
    });

    if (activeSite && shouldOpenPopupRef.current) {
      const activeMarker = markerMapRef.current.get(activeSite.id);
      if (activeMarker) {
        focusMarkerWithPopup(map, activeMarker, activeSite);
      }
      shouldOpenPopupRef.current = false;
    }
  }, [sites, activeSite?.id]);

  const handleSelectFromListOrPin = (site: HeritageSite) => {
    shouldOpenPopupRef.current = true;
    onSelectSite(site.id);
    const map = mapRef.current;
    const marker = markerMapRef.current.get(site.id);
    if (map && marker) {
      focusMarkerWithPopup(map, marker, site);
      shouldOpenPopupRef.current = false;
    }
  };

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    clearPendingMoveEnd(map);
    map.closePopup();
    map.flyToBounds(ZONE_BOUNDS[vietnamZone], {
      padding: [28, 28],
      duration: 0.6,
      maxZoom: vietnamZone === 'all' ? 6 : 8,
    });
  };

  return (
    <section id="ban-do" className="py-16 lg:py-24 border-b border-[#E2DACB] bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Minimalist Zone Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2DACB]">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9E2A2B] mb-2">
              Bản đồ tương tác · Đường phố &amp; Vệ tinh
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1A] text-balance">
              Bản đồ Ký ức Việt Nam
            </h2>
            <p className="mt-2 text-sm text-[#635950]">
              Chạm vào bất kỳ ghim đánh số nào trên bản đồ để xem địa chỉ cụ thể từng khu di tích và mở chỉ đường.
            </p>
          </div>

          <div
            role="group"
            aria-label="Phóng to vùng miền trên bản đồ"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 shrink-0"
          >
            {MAP_ZONE_TABS.map((tab) => {
              const isActive = vietnamZone === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onZoneChange(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap tabular-nums min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26] ${
                    isActive
                      ? 'bg-[#6B3E26] text-[#FAF7F2]'
                      : 'text-[#635950] hover:text-[#231E1A] border border-[#E2DACB] hover:border-[#B58938]'
                  }`}
                >
                  {tab.label} ({zoneCounts[tab.id]})
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Split: Real Leaflet Street/Satellite Map + Spotlight & Index */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive Leaflet Map Canvas */}
          <div className="lg:col-span-7 bg-[#EFE8DA] border border-[#D4C7B2] p-2.5 sm:p-3">
            {/* Compact Map Toolbar */}
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
              <div
                role="group"
                aria-label="Chọn chế độ hiển thị bản đồ"
                className="inline-flex items-center gap-1 bg-[#FAF7F2] border border-[#D4C7B2] p-0.5"
              >
                <span className="hidden sm:inline-flex items-center gap-1 px-2 text-[11px] text-[#635950]">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lớp:</span>
                </span>
                {(Object.keys(MAP_LAYERS) as MapLayerId[]).map((id) => {
                  const isActive = layerId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setLayerId(id)}
                      aria-pressed={isActive}
                      className={`px-2.5 py-1 text-[11px] font-medium transition-colors min-h-[30px] ${
                        isActive
                          ? 'bg-[#6B3E26] text-[#FAF7F2]'
                          : 'text-[#635950] hover:text-[#231E1A] hover:bg-[#EFE8DA]'
                      }`}
                    >
                      {MAP_LAYERS[id].label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleResetView}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-[#635950] hover:text-[#231E1A] bg-[#FAF7F2] border border-[#D4C7B2] hover:border-[#6B3E26] transition-colors min-h-[32px]"
              >
                <Navigation className="w-3 h-3" aria-hidden="true" />
                <span>Xem toàn vùng</span>
              </button>
            </div>

            <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[580px] border border-[#C7B89E] bg-[#EAE3D5] isolate z-0 overflow-hidden">
              <div
                ref={mapContainerRef}
                data-testid="leaflet-map-canvas"
                className="w-full h-full"
                aria-label={`Bản đồ tương tác vị trí ${sites.length} di tích lịch sử Việt Nam`}
              />
            </div>

            <div className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#635950]">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9E2A2B] inline-block" />
                  <span>Đang chọn</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6B3E26] inline-block" />
                  <span>Di tích lịch sử</span>
                </span>
              </div>
              <span className="tabular-nums font-medium">{sites.length} địa điểm hiển thị</span>
            </div>
          </div>

          {/* Right Column: Selected Site Spotlight (with exact Address!) + Scrollable Index */}
          <div className="lg:col-span-5 space-y-6">
            {activeSite ? (
              <div className="bg-[#FFFDF9] border border-[#E2DACB] p-4 sm:p-5" data-testid="map-spotlight">
                <div className="aspect-[16/10] overflow-hidden bg-[#EFE8DA] mb-4">
                  <HeritageImage
                    src={activeSite.imageUrl}
                    alt={activeSite.imageCaption}
                    title={activeSite.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-xs text-[#9E2A2B] font-medium tabular-nums">
                  {activeSite.vietnamZoneLabel} · {activeSite.period}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#231E1A] leading-snug">
                  {activeSite.name}
                </h3>

                {/* Highlighted Exact Street Address */}
                <div className="mt-3 p-3 bg-[#FAF7F2] border border-[#E2DACB] flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#9E2A2B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs leading-relaxed">
                    <span className="block font-medium text-[#231E1A]">Địa chỉ cụ thể</span>
                    <span className="text-[#5C5248]">{activeSite.practicalInfo.address}</span>
                    <span className="block mt-1 text-[11px] text-[#7D7063] tabular-nums">
                      {formatVietnamCoordinates(activeSite.coordinates.lat, activeSite.coordinates.lng)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenGuide(activeSite)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#6B3E26] text-[#FAF7F2] hover:bg-[#55301D] transition-colors min-h-[38px] whitespace-nowrap"
                  >
                    <span>Mở cẩm nang tham quan</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activeSite.coordinates.lat},${activeSite.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#6B3E26] border border-[#D4C7B2] bg-[#FAF7F2] hover:border-[#6B3E26] transition-colors min-h-[38px] whitespace-nowrap"
                  >
                    <span>Mở Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="border border-[#E2DACB] bg-[#FFFDF9] p-5 text-sm text-[#635950]">
                Không có di tích nào khớp với bộ lọc hiện tại để hiển thị trên bản đồ.
              </div>
            )}

            {/* Compact Numbered Site Index */}
            <div>
              <p className="text-xs font-medium text-[#635950] mb-2.5">
                Danh sách tọa độ ({sites.length}) — bấm để phóng tới địa chỉ
              </p>
              <div className="max-h-[250px] overflow-y-auto divide-y divide-[#E2DACB] border-y border-[#E2DACB] bg-[#FFFDF9]">
                {sites.map((site, idx) => {
                  const isActive = activeSite?.id === site.id;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => handleSelectFromListOrPin(site)}
                      className={`w-full text-left py-2.5 px-3 flex items-baseline justify-between gap-3 transition-colors ${
                        isActive ? 'bg-[#EFE8DA]' : 'hover:bg-[#F5EFE4]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="text-xs font-medium text-[#9E2A2B] tabular-nums w-5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-sm truncate ${
                            isActive ? 'font-semibold text-[#231E1A]' : 'text-[#231E1A]'
                          }`}
                        >
                          {site.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#635950] shrink-0 hidden sm:inline">
                        {site.location}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
