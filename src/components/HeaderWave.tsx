/**
 * DS16 burnt-orange animated header wave with a fully saturated #DF6A34
 * underside and a soft, organic painted fade dissolving into the hero/section
 * below. Pure SVG + GPU-composited CSS transform (zero JS animation loop,
 * zero layout height impact, pointer-events: none).
 */
const PRIMARY_WAVE_PATH =
  "M 0 9.4 C 85 9.4, 175 8.2, 260 8.2 C 360 8.2, 460 10.6, 560 10.6 C 660 10.6, 760 8.5, 860 8.5 C 965 8.5, 1075 10.4, 1180 10.4 C 1270 10.4, 1355 9.4, 1440 9.4 C 1525 9.4, 1615 8.2, 1700 8.2 C 1800 8.2, 1900 10.6, 2000 10.6 C 2100 10.6, 2200 8.5, 2300 8.5 C 2405 8.5, 2515 10.4, 2620 10.4 C 2710 10.4, 2795 9.4, 2880 9.4";

const PRIMARY_WAVE_FILL_PATH = `${PRIMARY_WAVE_PATH} L 2880 16 L 0 16 Z`;

const SECONDARY_WAVE_PATH =
  "M 0 9.2 C 110 9.2, 230 10.4, 340 10.4 C 460 10.4, 580 8.0, 700 8.0 C 820 8.0, 940 10.3, 1060 10.3 C 1190 10.3, 1310 9.2, 1440 9.2 C 1550 9.2, 1670 10.4, 1780 10.4 C 1900 10.4, 2020 8.0, 2140 8.0 C 2260 8.0, 2380 10.3, 2500 10.3 C 2630 10.3, 2750 9.2, 2880 9.2";

const SECONDARY_WAVE_FILL_PATH = `${SECONDARY_WAVE_PATH} L 2880 16 L 0 16 Z`;

/* Organic asymmetric brush silhouettes — all anchored flush along y=0 and dissolving before y=44 */
const PAINT_CORE_PATH =
  "M 0 0 L 1440 0 L 1440 13 C 1388 17, 1344 11, 1296 16 C 1244 21, 1188 12, 1126 18 C 1068 23, 1012 13, 950 17 C 892 21, 836 25, 774 19 C 718 13, 662 22, 598 18 C 536 14, 482 10, 418 16 C 354 22, 298 24, 238 17 C 180 10, 122 20, 64 15 C 34 12, 14 14, 0 13 Z";

const PAINT_MID_WASH_PATH =
  "M 0 0 L 1440 0 L 1440 22 C 1396 27, 1332 20, 1272 26 C 1208 32, 1146 20, 1084 29 C 1020 37, 958 22, 896 30 C 836 37, 768 26, 704 32 C 638 38, 578 23, 514 29 C 452 35, 388 22, 324 31 C 260 39, 198 24, 134 29 C 82 33, 38 23, 0 22 Z";

const PAINT_DRY_BRUSH_PATH =
  "M 0 0 L 1440 0 L 1440 29 C 1372 34, 1304 26, 1228 36 C 1152 43, 1076 28, 1002 38 C 928 43, 856 30, 782 40 C 708 43, 636 29, 560 36 C 484 43, 410 28, 336 37 C 262 43, 190 30, 116 36 C 66 40, 28 31, 0 29 Z";

const PAINT_WISPS_PATH =
  "M 0 5 C 72 11, 148 8, 224 16 C 304 25, 376 14, 456 21 C 542 29, 616 15, 702 23 C 790 31, 868 17, 956 24 C 1040 32, 1118 19, 1202 25 C 1286 31, 1364 17, 1440 22 L 1440 0 L 0 0 Z";

export function HeaderWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none"
    >
      {/* Slowly drifting wave crest with solid #DF6A34 underside — zero gap beneath the line */}
      <div className="ds16-header-wave absolute inset-x-0 bottom-0 z-0 overflow-hidden">
        {/* Subtle companion wave for delicate organic curvature shift */}
        <svg
          viewBox="0 0 2880 16"
          preserveAspectRatio="none"
          focusable="false"
          className="ds16-header-wave-track-secondary absolute bottom-0 left-0 h-full w-[200%]"
        >
          <path
            d={SECONDARY_WAVE_FILL_PATH}
            fill="#DF6A34"
            fillOpacity="0.24"
          />
          <path
            d={SECONDARY_WAVE_PATH}
            fill="none"
            stroke="#DF6A34"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Primary fully saturated burnt-orange wave & solid lower fill */}
        <svg
          viewBox="0 0 2880 16"
          preserveAspectRatio="none"
          focusable="false"
          className="ds16-header-wave-track absolute bottom-0 left-0 h-full w-[200%]"
        >
          <path
            d={PRIMARY_WAVE_FILL_PATH}
            fill="#DF6A34"
          />
          {/* Whisper-soft upper luminous crest stroke */}
          <path
            d={PRIMARY_WAVE_PATH}
            fill="none"
            stroke="#DF6A34"
            strokeOpacity="0.12"
            strokeWidth="3.6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={PRIMARY_WAVE_PATH}
            fill="none"
            stroke="#DF6A34"
            strokeOpacity="0.96"
            strokeWidth="1.6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="ds16-header-wave-primary-stroke"
          />
        </svg>
      </div>

      {/* Stable organic painted fade extending downward into the hero/following section */}
      <div className="ds16-header-paint-fade absolute inset-x-0 z-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          focusable="false"
          className="block h-full w-full"
        >
          <defs>
            <linearGradient id="ds16-paint-solid-core" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DF6A34" stopOpacity="1" />
              <stop offset="30%" stopColor="#DF6A34" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#DC652E" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#DF6A34" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="ds16-paint-mid-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DF6A34" stopOpacity="0.98" />
              <stop offset="22%" stopColor="#DF6A34" stopOpacity="0.82" />
              <stop offset="56%" stopColor="#D8602A" stopOpacity="0.4" />
              <stop offset="84%" stopColor="#DF6A34" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#DF6A34" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="ds16-paint-dry-brush" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DF6A34" stopOpacity="0.66" />
              <stop offset="36%" stopColor="#E1723E" stopOpacity="0.28" />
              <stop offset="74%" stopColor="#DF6A34" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#DF6A34" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="ds16-paint-wisp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DF6A34" stopOpacity="0.52" />
              <stop offset="48%" stopColor="#C95522" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#DF6A34" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="ds16-paint-side-depth" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C95522" stopOpacity="0.13" />
              <stop offset="22%" stopColor="#DF6A34" stopOpacity="0" />
              <stop offset="54%" stopColor="#E37A48" stopOpacity="0.1" />
              <stop offset="78%" stopColor="#DF6A34" stopOpacity="0" />
              <stop offset="100%" stopColor="#C95522" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          <path d={PAINT_DRY_BRUSH_PATH} fill="url(#ds16-paint-dry-brush)" />
          <path d={PAINT_MID_WASH_PATH} fill="url(#ds16-paint-mid-wash)" />
          <path d={PAINT_WISPS_PATH} fill="url(#ds16-paint-wisp)" />
          <path d={PAINT_CORE_PATH} fill="url(#ds16-paint-solid-core)" />
          <path d={PAINT_MID_WASH_PATH} fill="url(#ds16-paint-side-depth)" />
        </svg>
      </div>
    </div>
  );
}
