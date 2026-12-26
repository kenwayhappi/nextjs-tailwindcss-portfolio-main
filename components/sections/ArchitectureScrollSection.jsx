import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

/* Scroll-Driven Exploded 3D Architecture Stack — Active on BOTH Mobile & Desktop */
const ArchitectureScrollSection = () => {
	const { lang } = useLanguage();
	const wrapperRef = useRef(null);
	const [progress, setProgress] = useState(0);
	const [isCompact, setIsCompact] = useState(false);

	useEffect(() => {
		const checkCompact = () => setIsCompact(window.innerWidth < 1024);
		checkCompact();

		const onScroll = () => {
			if (!wrapperRef.current) return;
			const rect = wrapperRef.current.getBoundingClientRect();
			const scrollable = rect.height - window.innerHeight;
			if (scrollable <= 0) {
				setProgress(0.5);
				return;
			}
			const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
			setProgress(raw);
		};

		const onResize = () => {
			checkCompact();
			onScroll();
		};

		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onResize);
		};
	}, []);

	const activeIdx = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;

	const layers =
		lang === 'fr'
			? [
					{
						num: '01',
						title: 'Expérience & interfaces',
						short: 'Interfaces',
						code: '01 · EXPERIENCE',
						tech: 'Next.js · React · React Native · TailwindCSS',
					},
					{
						num: '02',
						title: 'Logique métier & API',
						short: 'Logique & API',
						code: '02 · BUSINESS LOGIC',
						tech: 'Laravel 12 · PHP 8 · Node.js · Gemini AI',
					},
					{
						num: '03',
						title: 'Données & infrastructure',
						short: 'Données & Infra',
						code: '03 · DATA CORE',
						tech: 'PostgreSQL · Supabase · MySQL · Docker',
					},
			  ]
			: [
					{
						num: '01',
						title: 'Experience & interfaces',
						short: 'Interfaces',
						code: '01 · EXPERIENCE',
						tech: 'Next.js · React · React Native · TailwindCSS',
					},
					{
						num: '02',
						title: 'Business logic & APIs',
						short: 'Logic & API',
						code: '02 · BUSINESS LOGIC',
						tech: 'Laravel 12 · PHP 8 · Node.js · Gemini AI',
					},
					{
						num: '03',
						title: 'Data & infrastructure',
						short: 'Data & Infra',
						code: '03 · DATA CORE',
						tech: 'PostgreSQL · Supabase · MySQL · Docker',
					},
			  ];

	const scrollToStep = (idx) => {
		if (!wrapperRef.current) return;
		const rect = wrapperRef.current.getBoundingClientRect();
		const sectionTop = window.scrollY + rect.top;
		const scrollable = Math.max(1, rect.height - window.innerHeight);
		const targetRatio = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.94;
		window.scrollTo({ top: sectionTop + scrollable * targetRatio, behavior: 'smooth' });
	};

	// 3D Isometric Camera Interpolation driven by scroll progress (0 -> 1)
	const rotX = 16 + progress * 38;
	const rotZ = -6 - progress * 20;
	const rotY = -10 + progress * 14;
	const explodeGap = isCompact ? 10 + progress * 58 : 14 + progress * 92;

	const barGrowth = Math.min(1, Math.max(0.18, (progress - 0.05) / 0.5));
	const barHeights = [38, 62, 48, 82, 70, 94, 76];

	return (
		<section ref={wrapperRef} className="relative h-[220vh] lg:h-[260vh]">
			<div className="sticky top-0 h-[100svh] flex items-center pt-14 pb-6 lg:py-0">
				<div className="w-full grid lg:grid-cols-12 gap-5 lg:gap-12 items-center">
					{/* Left Column — Editorial Narrative + Synced 01 / 02 / 03 List */}
					<div className="lg:col-span-5 space-y-3 sm:space-y-5">
						<div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400">
							<span className="w-1.5 h-1.5 rounded-full bg-cobalt-500 animate-pulse-subtle" />
							<span>{lang === 'fr' ? "L'INGÉNIERIE EN MOUVEMENT" : 'ENGINEERING IN MOTION'}</span>
						</div>

						<h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.05]">
							<span className="block text-titanium-900 dark:text-white">
								{lang === 'fr' ? 'Une vision.' : 'One vision.'}
							</span>
							<span className="block cobalt-text-gradient">
								{lang === 'fr' ? 'Tout un système.' : 'One complete system.'}
							</span>
						</h2>

						<p className="hidden sm:block text-sm sm:text-base text-titanium-600 dark:text-titanium-400 leading-relaxed max-w-md">
							{lang === 'fr'
								? "De l'interface à la donnée, je construis des architectures cohérentes, sécurisées et pensées pour évoluer."
								: 'From interface to data, I engineer cohesive, secure architectures built to scale.'}
						</p>

						{/* Mobile Compact Horizontal Step Pills */}
						<div className="grid grid-cols-3 gap-2 lg:hidden">
							{layers.map((layer, idx) => {
								const isActive = activeIdx === idx;
								return (
									<button
										key={layer.num}
										type="button"
										onClick={() => scrollToStep(idx)}
										className={`px-2.5 py-2 rounded-xl text-left transition-all border ${
											isActive
												? 'bg-cobalt-600/15 border-cobalt-500 text-titanium-900 dark:text-white'
												: 'titanium-surface opacity-60'
										}`}
									>
										<span className="font-mono text-[10px] text-cobalt-500 font-bold block">
											{layer.num}
										</span>
										<span className="font-display text-[11px] font-bold leading-tight block truncate">
											{layer.short}
										</span>
									</button>
								);
							})}
						</div>

						{/* Desktop Full Vertical Step Rows */}
						<div className="hidden lg:block pt-2 border-t border-titanium-900/10 dark:border-white/[0.08]">
							{layers.map((layer, idx) => {
								const isActive = activeIdx === idx;
								return (
									<button
										key={layer.num}
										type="button"
										onClick={() => scrollToStep(idx)}
										className={`w-full text-left py-4 border-b border-titanium-900/10 dark:border-white/[0.08] flex items-center justify-between gap-4 transition-all duration-300 ${
											isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
										}`}
									>
										<div className="flex items-start gap-4">
											<span
												className={`font-mono text-xs mt-0.5 font-semibold ${
													isActive ? 'text-cobalt-600 dark:text-cobalt-400' : 'text-titanium-500'
												}`}
											>
												{layer.num}
											</span>
											<div>
												<p className="font-display text-base sm:text-lg font-bold text-titanium-900 dark:text-white">
													{layer.title}
												</p>
												<p className="font-mono text-[11px] text-titanium-500 dark:text-titanium-400 mt-0.5">
													{layer.tech}
												</p>
											</div>
										</div>
										<span
											className={`w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300 ${
												isActive
													? 'bg-cobalt-400 shadow-[0_0_12px_rgba(96,165,250,0.9)] scale-110'
													: 'bg-titanium-500/30 scale-75'
											}`}
										/>
									</button>
								);
							})}
						</div>

						{/* Horizontal Gradient Progress Bar */}
						<div className="pt-1">
							<div className="h-[2px] w-full bg-titanium-900/10 dark:bg-white/10 overflow-hidden rounded-full">
								<div
									className="h-full bg-gradient-to-r from-cobalt-600 via-cobalt-400 to-liveGreen transition-all duration-150"
									style={{ width: `${Math.max(8, progress * 100)}%` }}
								/>
							</div>
						</div>
					</div>

					{/* Right Column — Pure CSS 3D Isometric Exploded Architecture Stage */}
					<div className="lg:col-span-7 relative h-[320px] sm:h-[400px] lg:h-[520px] rounded-2xl titanium-surface overflow-hidden flex items-center justify-center">
						<div className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full border border-cobalt-500/10" />
						<div className="pointer-events-none absolute w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] rounded-full border border-dashed border-titanium-400/15" />
						<div className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] rounded-full bg-cobalt-500/10 blur-[70px]" />

						{/* HUD Telemetry */}
						<div className="pointer-events-none absolute top-4 left-4 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-titanium-500 dark:text-titanium-400">
							+ SYSTEM / EXPLODED VIEW
						</div>
						<div className="pointer-events-none absolute bottom-4 right-4 text-right font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
							<p className="text-titanium-500 dark:text-titanium-400">HM / ARCHITECTURE</p>
							<p className="text-cobalt-600 dark:text-cobalt-400 font-semibold mt-0.5">
								{layers[activeIdx].code}
							</p>
						</div>

						{/* 3D Perspective Stage */}
						<div
							className="relative w-[235px] sm:w-[320px] lg:w-[370px] h-[165px] sm:h-[210px] lg:h-[240px]"
							style={{ perspective: '1200px' }}
						>
							<div
								className="relative w-full h-full transition-transform duration-150 ease-out"
								style={{
									transformStyle: 'preserve-3d',
									transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
								}}
							>
								{/* Central Vertical Glowing Spine */}
								<div
									className="pointer-events-none absolute left-1/2 top-1/2 w-[2px] -ml-[1px] bg-gradient-to-b from-cobalt-400 via-cobalt-500 to-liveGreen transition-opacity duration-300"
									style={{
										height: `${explodeGap * 2.2}px`,
										transform: `translateY(-50%) rotateX(-90deg)`,
										opacity: Math.min(0.85, progress * 1.4),
									}}
								/>

								{/* LAYER 3 (BOTTOM) — 03 / DATA CORE */}
								<div
									className={`absolute inset-0 rounded-2xl p-3 sm:p-5 bg-carbon-950/95 border transition-all duration-300 shadow-2xl ${
										activeIdx === 2
											? 'border-liveGreen/80 shadow-[0_0_30px_rgba(16,185,129,0.25)]'
											: 'border-liveGreen/35'
									}`}
									style={{ transform: `translateZ(${-explodeGap}px)` }}
								>
									<div className="flex items-center justify-between mb-2.5 sm:mb-4 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
										<span className="text-liveGreen font-semibold">03 / DATA CORE</span>
										<span className="text-titanium-400">● PROD</span>
									</div>
									<div className="grid grid-cols-3 gap-2 h-[105px] sm:h-[135px]">
										{[
											{ label: 'POSTGRES', sub: 'Supabase' },
											{ label: 'DOCKER', sub: 'Cloud' },
											{ label: 'SECURITY', sub: 'SSL' },
										].map((box, i) => (
											<div
												key={i}
												className="rounded-xl bg-white/[0.04] border border-liveGreen/25 p-2 sm:p-3 flex flex-col justify-between"
											>
												<span className="w-5 h-1 rounded-full bg-liveGreen/70" />
												<div>
													<p className="font-mono text-[8px] sm:text-[10px] text-white font-bold">{box.label}</p>
													<p className="font-mono text-[8px] sm:text-[9px] text-titanium-400 mt-0.5">{box.sub}</p>
												</div>
											</div>
										))}
									</div>
								</div>

								{/* LAYER 2 (MIDDLE) — 02 / SERVICE CORE */}
								<div
									className={`absolute inset-0 rounded-2xl p-3 sm:p-5 bg-carbon-900/95 border transition-all duration-300 shadow-2xl ${
										activeIdx === 1
											? 'border-cobalt-400 shadow-[0_0_30px_rgba(59,130,246,0.3)]'
											: 'border-cobalt-500/35'
									}`}
									style={{ transform: 'translateZ(0px)' }}
								>
									<div className="flex items-center justify-between mb-2.5 sm:mb-3.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
										<span className="text-cobalt-400 font-semibold">02 / SERVICE CORE</span>
										<span className="text-titanium-400">● API</span>
									</div>
									<div className="grid grid-cols-3 gap-1.5 sm:gap-2 h-[105px] sm:h-[138px]">
										{['SANCTUM', 'REST API', 'NEXT SSR', 'GEMINI AI', 'PHP 8', 'WORKFLOW'].map((mod, i) => (
											<div
												key={i}
												className="rounded-lg bg-cobalt-500/10 border border-cobalt-400/25 px-2 py-1.5 flex flex-col justify-between"
											>
												<span className="w-1.5 h-1.5 rounded-full bg-cobalt-400" />
												<span className="font-mono text-[8px] sm:text-[9px] text-titanium-100 font-semibold leading-tight">
													{mod}
												</span>
											</div>
										))}
									</div>
								</div>

								{/* LAYER 1 (TOP) — 01 / EXPERIENCE */}
								<div
									className={`absolute inset-0 rounded-2xl p-3 sm:p-5 bg-carbon-900/95 border transition-all duration-300 shadow-2xl ${
										activeIdx === 0
											? 'border-cobalt-400 shadow-[0_0_32px_rgba(59,130,246,0.35)]'
											: 'border-white/20'
									}`}
									style={{ transform: `translateZ(${explodeGap}px)` }}
								>
									<div className="flex items-center justify-between mb-2.5 sm:mb-3 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]">
										<span className="text-white font-semibold">01 / EXPERIENCE</span>
										<span className="text-liveGreen">● LIVE</span>
									</div>
									<div className="grid grid-cols-12 gap-2 sm:gap-3 h-[105px] sm:h-[140px]">
										<div className="col-span-3 rounded-lg bg-white/[0.04] border border-white/10 p-1.5 sm:p-2 space-y-1.5">
											<div className="h-1.5 w-full rounded bg-cobalt-500" />
											<div className="h-1.5 w-4/5 rounded bg-white/20" />
											<div className="h-1.5 w-3/5 rounded bg-white/15" />
										</div>
										<div className="col-span-9 flex flex-col justify-between gap-1.5 sm:gap-2">
											<div className="grid grid-cols-3 gap-1">
												{[
													{ k: '99.9%', l: 'UP' },
													{ k: '60fps', l: 'UI' },
													{ k: 'SEO', l: 'PRO' },
												].map((kpi, i) => (
													<div
														key={i}
														className="rounded-md bg-white/[0.04] border border-white/10 px-1.5 py-1"
													>
														<p className="font-mono text-[9px] sm:text-[11px] font-bold text-white leading-none">
															{kpi.k}
														</p>
														<p className="font-mono text-[7px] sm:text-[8px] text-cobalt-400 mt-0.5">{kpi.l}</p>
													</div>
												))}
											</div>
											<div className="flex-1 rounded-lg bg-white/[0.03] border border-white/10 px-2 py-1.5 flex items-end justify-between gap-1">
												{barHeights.map((h, i) => (
													<div
														key={i}
														className="flex-1 rounded-t bg-gradient-to-t from-cobalt-600 to-cobalt-300 transition-all duration-300"
														style={{ height: `${Math.round(h * barGrowth)}%` }}
													/>
												))}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ArchitectureScrollSection;
