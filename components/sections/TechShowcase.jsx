import { useState, useEffect, useRef, useMemo } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import { TECH_STACK } from '../shared/TechIcons';
import { ArrowUpRightSvg } from '../shared/CustomIcons';

const CATEGORIES = [
	{ id: 'ALL', fr: 'Tout', en: 'All' },
	{ id: 'Frontend', fr: 'Frontend', en: 'Frontend' },
	{ id: 'Backend', fr: 'Backend', en: 'Backend' },
	{ id: 'Base de données', fr: 'Base de données', en: 'Databases' },
	{ id: 'Mobile', fr: 'Mobile', en: 'Mobile' },
];

/* Real Interactive 3D Fibonacci Sphere with Mouse Drag + Smooth Inertia */
const InteractiveTechGlobe = ({ items }) => {
	const containerRef = useRef(null);
	const [rotation, setRotation] = useState({ x: 0.25, y: 0 });
	const [hoveredId, setHoveredId] = useState(null);
	const dragRef = useRef({ active: false, lastX: 0, lastY: 0, velX: 0.0025, velY: 0.006 });

	// Compute even Fibonacci sphere points
	const basePoints = useMemo(() => {
		const n = items.length;
		const goldenAngle = Math.PI * (3 - Math.sqrt(5));
		return items.map((item, i) => {
			const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2;
			const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
			const theta = goldenAngle * i;
			return {
				...item,
				x: Math.cos(theta) * radiusAtY,
				y,
				z: Math.sin(theta) * radiusAtY,
			};
		});
	}, [items]);

	useEffect(() => {
		let frameId;
		const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const tick = () => {
			if (!dragRef.current.active && !reduced) {
				// Gentle auto-spin + smooth inertia decay
				dragRef.current.velY += (0.0055 - dragRef.current.velY) * 0.03;
				dragRef.current.velX += (0.0018 - dragRef.current.velX) * 0.03;
				setRotation((prev) => ({
					x: prev.x + dragRef.current.velX,
					y: prev.y + dragRef.current.velY,
				}));
			}
			frameId = requestAnimationFrame(tick);
		};

		frameId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frameId);
	}, []);

	const handlePointerDown = (e) => {
		dragRef.current.active = true;
		dragRef.current.lastX = e.clientX;
		dragRef.current.lastY = e.clientY;
	};

	const handlePointerMove = (e) => {
		if (!dragRef.current.active) return;
		const dx = e.clientX - dragRef.current.lastX;
		const dy = e.clientY - dragRef.current.lastY;
		dragRef.current.lastX = e.clientX;
		dragRef.current.lastY = e.clientY;
		dragRef.current.velY = dx * 0.006;
		dragRef.current.velX = -dy * 0.006;
		setRotation((prev) => ({
			x: prev.x - dy * 0.008,
			y: prev.y + dx * 0.008,
		}));
	};

	const handlePointerUp = () => {
		dragRef.current.active = false;
	};

	const cosX = Math.cos(rotation.x);
	const sinX = Math.sin(rotation.x);
	const cosY = Math.cos(rotation.y);
	const sinY = Math.sin(rotation.y);
	const radius = 155;

	const projected = basePoints
		.map((p) => {
			// Rotate around Y then X
			const x1 = p.x * cosY - p.z * sinY;
			const z1 = p.z * cosY + p.x * sinY;
			const y2 = p.y * cosX - z1 * sinX;
			const z2 = z1 * cosX + p.y * sinX;
			const perspective = 380 / (380 - z2 * radius);
			return {
				...p,
				screenX: x1 * radius * perspective,
				screenY: y2 * radius * perspective,
				zDepth: z2,
				scale: Math.max(0.62, Math.min(1.22, 0.78 + (z2 + 1) * 0.24)),
				opacity: Math.max(0.28, Math.min(1, 0.35 + (z2 + 1) * 0.36)),
			};
		})
		.sort((a, b) => a.zDepth - b.zDepth);

	return (
		<div
			ref={containerRef}
			onPointerDown={handlePointerDown}
			onPointerMove={handlePointerMove}
			onPointerUp={handlePointerUp}
			onPointerLeave={handlePointerUp}
			className="relative w-full h-[380px] sm:h-[430px] rounded-2xl titanium-surface overflow-hidden select-none cursor-grab active:cursor-grabbing flex items-center justify-center"
		>
			{/* Subtle Orbital Sphere Rings */}
			<div className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] rounded-full border border-cobalt-500/15" />
			<div className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[250px] sm:h-[250px] rounded-full border border-dashed border-titanium-400/15" />
			<div className="pointer-events-none absolute w-[260px] h-[260px] rounded-full bg-cobalt-500/[0.06] blur-3xl" />

			{/* Projected 3D Tech Nodes */}
			{projected.map((node) => {
				const IconComp = node.Icon;
				const isHovered = hoveredId === node.id;
				return (
					<a
						key={node.id}
						href={node.url}
						target="_blank"
						rel="noopener noreferrer"
						onMouseEnter={() => setHoveredId(node.id)}
						onMouseLeave={() => setHoveredId(null)}
						onClick={(e) => {
							if (Math.abs(dragRef.current.velX) > 0.04 || Math.abs(dragRef.current.velY) > 0.04) {
								e.preventDefault();
							}
						}}
						style={{
							transform: `translate3d(${node.screenX}px, ${node.screenY}px, 0) scale(${isHovered ? node.scale * 1.15 : node.scale})`,
							opacity: isHovered ? 1 : node.opacity,
							zIndex: isHovered ? 50 : Math.round((node.zDepth + 1) * 20),
						}}
						className="absolute flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-carbon-900/90 border border-titanium-900/10 dark:border-white/15 hover:border-cobalt-400 shadow-lg backdrop-blur-md transition-colors duration-200 whitespace-nowrap"
					>
						<IconComp className="w-5 h-5 flex-shrink-0" />
						<span className="font-mono text-xs font-semibold text-titanium-900 dark:text-white">
							{node.name}
						</span>
					</a>
				);
			})}

			{/* Subtle Interaction Hint */}
			<div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-titanium-100/80 dark:bg-carbon-950/80 border border-titanium-900/10 dark:border-white/10 font-mono text-[10px] uppercase tracking-[0.14em] text-titanium-500 dark:text-titanium-400">
				Glisser pour faire pivoter · Cliquer pour la doc
			</div>
		</div>
	);
};

const TechShowcase = () => {
	const { lang } = useLanguage();
	const [viewMode, setViewMode] = useState('globe');
	const [activeCategory, setActiveCategory] = useState('ALL');

	const filteredStack = useMemo(
		() =>
			activeCategory === 'ALL'
				? TECH_STACK
				: TECH_STACK.filter((item) => item.category === activeCategory),
		[activeCategory]
	);

	return (
		<div className="mt-14 space-y-8">
			{/* Section Header + View Mode Switcher + Category Filters */}
			<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
				<div>
					<p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400 mb-1">
						{lang === 'fr' ? 'Technologies & Outils' : 'Technologies & Tools'}
					</p>
					<h3 className="font-display text-2xl sm:text-3xl font-bold text-titanium-900 dark:text-white">
						{lang === 'fr' ? 'Écosystème Technique Interactif' : 'Interactive Tech Ecosystem'}
					</h3>
				</div>

				{/* Globe 3D / Vue en grille Toggle */}
				<div className="inline-flex p-1 rounded-xl titanium-surface self-start lg:self-auto">
					<button
						onClick={() => setViewMode('globe')}
						className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all duration-200 ${
							viewMode === 'globe'
								? 'bg-cobalt-600 text-white shadow-sm'
								: 'text-titanium-600 dark:text-titanium-400 hover:text-titanium-900 dark:hover:text-white'
						}`}
					>
						{lang === 'fr' ? 'Globe 3D' : '3D Globe'}
					</button>
					<button
						onClick={() => setViewMode('grid')}
						className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all duration-200 ${
							viewMode === 'grid'
								? 'bg-cobalt-600 text-white shadow-sm'
								: 'text-titanium-600 dark:text-titanium-400 hover:text-titanium-900 dark:hover:text-white'
						}`}
					>
						{lang === 'fr' ? 'Vue en grille' : 'Grid View'}
					</button>
				</div>
			</div>

			{/* Category Filter Pills (Tout / Frontend / Backend / Base de données / Mobile) */}
			<div className="flex flex-wrap gap-2">
				{CATEGORIES.map((cat) => {
					const active = activeCategory === cat.id;
					return (
						<button
							key={cat.id}
							onClick={() => setActiveCategory(cat.id)}
							className={`px-4 py-2 rounded-xl font-mono text-xs font-medium transition-all duration-200 ${
								active
									? 'bg-cobalt-600 text-white shadow-md shadow-cobalt-600/20'
									: 'titanium-surface text-titanium-600 dark:text-titanium-400 hover:border-cobalt-500/40 hover:text-titanium-900 dark:hover:text-white'
							}`}
						>
							{lang === 'fr' ? cat.fr : cat.en}
						</button>
					);
				})}
			</div>

			{/* 3D Globe OR Grid View */}
			{viewMode === 'globe' ? (
				<InteractiveTechGlobe items={filteredStack} />
			) : (
				<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
					{filteredStack.map((item) => {
						const IconComp = item.Icon;
						return (
							<a
								key={item.id}
								href={item.url}
								target="_blank"
								rel="noopener noreferrer"
								className="block group"
							>
								<SpotlightCard className="p-4 h-full hover:-translate-y-0.5 transition-transform">
									<div className="flex items-center justify-between mb-3">
										<div className="w-10 h-10 rounded-xl bg-titanium-100 dark:bg-white/[0.05] border border-titanium-900/10 dark:border-white/10 flex items-center justify-center">
											<IconComp className="w-6 h-6" />
										</div>
										<ArrowUpRightSvg className="w-3.5 h-3.5 text-titanium-400 group-hover:text-cobalt-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</div>
									<p className="font-display text-sm font-bold text-titanium-900 dark:text-white group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
										{item.name}
									</p>
									<p className="font-mono text-[10px] text-titanium-500 dark:text-titanium-400 mt-0.5">
										{item.category}
									</p>
								</SpotlightCard>
							</a>
						);
					})}
				</div>
			)}

			{/* Kinetic Moving Marquee with Real Official Icons & Links */}
			<div className="space-y-3 pt-2">
				<p className="font-mono text-[11px] uppercase tracking-[0.18em] text-titanium-500 dark:text-titanium-400">
					{lang === 'fr' ? 'Technologies et outils' : 'Technologies & tools'}
				</p>
				<div className="relative py-4 rounded-2xl titanium-surface overflow-hidden group">
					{/* Edge fade masks */}
					<div className="pointer-events-none absolute inset-y-0 left-0 w-14 z-10 bg-gradient-to-r from-white dark:from-carbon-900 to-transparent" />
					<div className="pointer-events-none absolute inset-y-0 right-0 w-14 z-10 bg-gradient-to-l from-white dark:from-carbon-900 to-transparent" />

					<div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
						{[...TECH_STACK, ...TECH_STACK].map((item, idx) => {
							const IconComp = item.Icon;
							return (
								<a
									key={`${item.id}-${idx}`}
									href={item.url}
									target="_blank"
									rel="noopener noreferrer"
									className="mx-2 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-titanium-50 dark:bg-carbon-950/80 border border-titanium-900/10 dark:border-white/10 hover:border-cobalt-500/60 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
								>
									<IconComp className="w-5 h-5 flex-shrink-0" />
									<span className="font-mono text-xs font-semibold text-titanium-800 dark:text-titanium-100">
										{item.name}
									</span>
								</a>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
};

export default TechShowcase;
