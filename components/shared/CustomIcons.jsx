/* Bespoke Precision Titanium & Cobalt SVG Glyphs — Zero Icon Libraries */

export const MonogramMark = ({ className = 'w-9 h-9' }) => (
	<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<rect x="1.5" y="1.5" width="37" height="37" rx="10" stroke="url(#hmBorder)" strokeWidth="1.35" />
		<path d="M11.5 27V13M11.5 20H18.5M18.5 13V27" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
		<path d="M22.5 27V13L26.5 19.5L30.5 13V27" stroke="url(#hmCobalt)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
		<defs>
			<linearGradient id="hmBorder" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
				<stop offset="0%" stopColor="#60A5FA" stopOpacity="0.65" />
				<stop offset="100%" stopColor="#94A3B8" stopOpacity="0.2" />
			</linearGradient>
			<linearGradient id="hmCobalt" x1="22" y1="13" x2="31" y2="27" gradientUnits="userSpaceOnUse">
				<stop offset="0%" stopColor="#93C5FD" />
				<stop offset="100%" stopColor="#3B82F6" />
			</linearGradient>
		</defs>
	</svg>
);

export const ArrowUpRightSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M4.25 11.75L11.75 4.25M11.75 4.25H5.75M11.75 4.25V10.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const ArrowRightSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M2.5 8H17M17 8L12 3.25M17 8L12 12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const ArrowLeftSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M17.5 8H3M3 8L8 3.25M3 8L8 12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const ArrowUpSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M8 13.5V2.75M8 2.75L3.75 7M8 2.75L12.25 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const DownloadSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M8 2.25V10.25M8 10.25L4.75 7M8 10.25L11.25 7M2.75 13.25H13.25" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const CloseSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
	</svg>
);

export const ExpandSvg = ({ className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<path d="M2.5 6V2.5H6M10 2.5H13.5V6M13.5 10V13.5H10M6 13.5H2.5V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const ThemeGlyphSvg = ({ isDark, className = 'w-4 h-4' }) => (
	<svg viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		{isDark ? (
			<>
				<circle cx="9" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.4" />
				<path d="M9 1.75V3.5M9 14.5V16.25M1.75 9H3.5M14.5 9H16.25M3.8 3.8L5.1 5.1M12.9 12.9L14.2 14.2M14.2 3.8L12.9 5.1M5.1 12.9L3.8 14.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
			</>
		) : (
			<path d="M14.5 10.8A5.8 5.8 0 0 1 7.2 3.5a6 6 0 1 0 7.3 7.3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
		)}
	</svg>
);

export const MenuToggleSvg = ({ isOpen, className = 'w-5 h-5' }) => (
	<svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		{isOpen ? (
			<path d="M4.5 4.5L17.5 17.5M17.5 4.5L4.5 17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
		) : (
			<>
				<path d="M3 7.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
				<path d="M7.5 14.5H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
			</>
		)}
	</svg>
);

export const DiamondBulletSvg = ({ className = 'w-2.5 h-2.5' }) => (
	<svg viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
		<rect x="5" y="1" width="5.6" height="5.6" rx="1" transform="rotate(45 5 1)" stroke="currentColor" strokeWidth="1.35" />
	</svg>
);

/* Precision Engineering Discipline SVGs */
export const DisciplineGlyph = ({ index, className = 'w-5 h-5' }) => {
	const glyphs = [
		<svg key="arch" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
			<rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
			<rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
			<path d="M10 6.5H17.5V14M6.5 10V17.5H14" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.6" />
		</svg>,
		<svg key="back" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
			<path d="M4 7H20M4 12H20M4 17H13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
			<circle cx="18" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.4" />
		</svg>,
		<svg key="front" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
			<rect x="3" y="4" width="13" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
			<rect x="12" y="8" width="9" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" />
		</svg>,
		<svg key="db" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
			<ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="currentColor" strokeWidth="1.4" />
			<path d="M4.5 6V18C4.5 19.55 7.86 20.8 12 20.8C16.14 20.8 19.5 19.55 19.5 18V6" stroke="currentColor" strokeWidth="1.4" />
			<path d="M4.5 12C4.5 13.55 7.86 14.8 12 14.8C16.14 14.8 19.5 13.55 19.5 12" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.55" />
		</svg>,
		<svg key="data" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
			<path d="M3 19.5H21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
			<path d="M5 16L9.5 11L13.5 13.5L19 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
			<circle cx="19" cy="6.5" r="2" fill="currentColor" />
		</svg>,
		<svg key="infra" viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
			<polygon points="12,3 20.5,7.8 20.5,16.2 12,21 3.5,16.2 3.5,7.8" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
			<path d="M12 3V21M3.5 7.8L20.5 16.2M20.5 7.8L3.5 16.2" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.4" />
		</svg>,
	];
	return glyphs[index % glyphs.length];
};
