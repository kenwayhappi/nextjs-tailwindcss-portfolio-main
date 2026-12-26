import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import { ArrowRightSvg, DownloadSvg } from '../shared/CustomIcons';

const Hero3DCanvas = dynamic(() => import('../canvas/Hero3DCanvas'), { ssr: false });
const Hero3DMonogram = dynamic(() => import('../canvas/Hero3DMonogram'), { ssr: false });

const easeExpo = [0.22, 1, 0.36, 1];

const DoualaClock = () => {
	const [time, setTime] = useState('');

	useEffect(() => {
		const update = () => {
			try {
				const formatted = new Intl.DateTimeFormat('fr-FR', {
					timeZone: 'Africa/Douala',
					hour: '2-digit',
					minute: '2-digit',
					second: '2-digit',
				}).format(new Date());
				setTime(formatted);
			} catch {
				setTime('');
			}
		};
		update();
		const id = setInterval(update, 1000);
		return () => clearInterval(id);
	}, []);

	if (!time) return null;
	return <span>DOUALA · {time} UTC+1</span>;
};

const Hero = () => {
	const { lang, t } = useLanguage();
	const h = t.hero;

	const sectionRef = useRef(null);
	const progressRef = useRef(0);
	const [scrollProg, setScrollProg] = useState(0);
	const [isDesktop, setIsDesktop] = useState(true);

	useEffect(() => {
		const updateViewport = () => setIsDesktop(window.innerWidth >= 1024);
		updateViewport();

		const handleScroll = () => {
			if (!sectionRef.current) return;
			const rect = sectionRef.current.getBoundingClientRect();
			const scrollable = rect.height - window.innerHeight;
			if (scrollable <= 0) {
				progressRef.current = 0;
				setScrollProg(0);
				return;
			}
			const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
			progressRef.current = raw;
			setScrollProg(raw);
		};

		const onResize = () => {
			updateViewport();
			handleScroll();
		};

		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', onResize);
		};
	}, []);

	// Stage 1 (Bio + Large Portrait) smoothly fades & drifts up (0.06 -> 0.44)
	const stage1Opacity = Math.max(0, Math.min(1, 1 - (scrollProg - 0.06) / 0.36));
	const stage1TranslateY = -scrollProg * 58;

	// Stage 2 (Centered Manifesto over 3D Monogram) rises in cleanly (0.48 -> 0.84)
	const stage2Opacity = Math.max(0, Math.min(1, (scrollProg - 0.48) / 0.34));
	const stage2TranslateY = (1 - stage2Opacity) * 36;

	// 3D Monogram visibility & glide:
	// On desktop: starts softly on the right behind portrait, glides to dead center & full opacity as you scroll
	// On mobile: fades in cleanly from subtle backdrop to full center stage as you scroll
	const logoShiftX = isDesktop ? (1 - Math.min(1, scrollProg / 0.68)) * 20 : 0;
	const logoLayerOpacity = Math.min(1, 0.28 + scrollProg * 1.15);

	const dossierItems =
		lang === 'fr'
			? [
					{ label: 'STATUT', value: 'Freelance Full Stack' },
					{ label: 'FORMATION', value: 'Master 2 Pro · Génie Logiciel' },
					{ label: 'STACK CŒUR', value: 'Next.js · Laravel 12 · React Native' },
					{ label: 'BASE', value: 'Douala, Cameroun · Remote' },
			  ]
			: [
					{ label: 'STATUS', value: 'Freelance Full Stack' },
					{ label: 'EDUCATION', value: "Master's 2 Pro · Software Eng." },
					{ label: 'CORE STACK', value: 'Next.js · Laravel 12 · React Native' },
					{ label: 'BASE', value: 'Douala, Cameroon · Remote' },
			  ];

	return (
		<section className="relative">
			{/* Sticky 2-Stage 3D Scrollytelling Hero — Active on BOTH Mobile (185vh) & Desktop (215vh) */}
			<div ref={sectionRef} className="relative h-[185vh] lg:h-[215vh]">
				<div className="sticky top-0 h-[100svh] flex flex-col justify-center relative overflow-hidden pt-14 pb-8 lg:py-0">
					{/* Ambient Perspective Canvas */}
					<Hero3DCanvas />

					{/* Interactive 3D Monogram Layer — Glides & spins 180deg into center stage on BOTH Mobile & Desktop */}
					<div
						className="flex items-center justify-center absolute inset-0 pointer-events-none z-10"
						style={{
							opacity: logoLayerOpacity,
							transform: `translate3d(${logoShiftX}%, 0, 0)`,
							transition: 'transform 60ms linear',
						}}
					>
						<div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[500px] lg:h-[500px] pointer-events-auto">
							<div className="pointer-events-none absolute inset-10 rounded-full bg-cobalt-500/20 blur-[80px]" />
							<Hero3DMonogram progressRef={progressRef} />

							{/* Interactive drag hint (visible during Stage 2 when 3D logo is center stage) */}
							<div
								style={{ opacity: stage2Opacity }}
								className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-carbon-950/80 border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-titanium-200 flex items-center gap-2 whitespace-nowrap"
							>
								<span className="w-1.5 h-1.5 rounded-full bg-cobalt-400 animate-pulse-subtle" />
								<span>{lang === 'fr' ? 'HM 3D · Glissez pour pivoter' : 'HM 3D · Drag to rotate'}</span>
							</div>
						</div>
					</div>

					{/* Stage 1 Content — Prominent Portrait + Bold Hero Typography */}
					<div
						className="relative z-20"
						style={{
							opacity: stage1Opacity,
							transform: `translate3d(0, ${stage1TranslateY}px, 0)`,
							pointerEvents: stage1Opacity < 0.15 ? 'none' : 'auto',
						}}
					>
						{/* Top Telemetry Strip */}
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, ease: easeExpo }}
							className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-8 lg:mb-10"
						>
							<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full titanium-surface font-mono text-[10px] sm:text-[11px] tracking-wide">
								<span className="w-2 h-2 rounded-full bg-liveGreen animate-pulse-subtle" />
								<span className="text-titanium-800 dark:text-titanium-200 font-medium">{h.available}</span>
							</div>
							<div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-titanium-500 dark:text-titanium-400">
								<DoualaClock />
							</div>
						</motion.div>

						<div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
							{/* Left — Name, Role, Bio & CTAs */}
							<div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
								<motion.p
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.55, delay: 0.06, ease: easeExpo }}
									className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-cobalt-600 dark:text-cobalt-400 mb-2.5 sm:mb-4"
								>
									{h.role}
								</motion.p>

								<h1 className="font-display text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-bold tracking-[-0.04em] leading-[0.95] mb-3 sm:mb-5">
									<span className="block overflow-hidden">
										<motion.span
											initial={{ y: '105%' }}
											animate={{ y: '0%' }}
											transition={{ duration: 0.75, delay: 0.1, ease: easeExpo }}
											className="block titanium-heading-gradient"
										>
											Happi
										</motion.span>
									</span>
									<span className="block overflow-hidden">
										<motion.span
											initial={{ y: '105%' }}
											animate={{ y: '0%' }}
											transition={{ duration: 0.75, delay: 0.18, ease: easeExpo }}
											className="block cobalt-text-gradient"
										>
											Mathis.
										</motion.span>
									</span>
								</h1>

								<motion.p
									initial={{ opacity: 0, y: 14 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.65, delay: 0.28, ease: easeExpo }}
									className="text-xs sm:text-base lg:text-lg text-titanium-600 dark:text-titanium-300 max-w-xl leading-relaxed mb-6 sm:mb-8 line-clamp-3 sm:line-clamp-none"
								>
									<strong className="font-semibold text-titanium-900 dark:text-white">{h.location}</strong> — {h.description}
								</motion.p>

								<motion.div
									initial={{ opacity: 0, y: 14 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.65, delay: 0.36, ease: easeExpo }}
									className="flex flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto"
								>
									<a
										href="https://wa.me/237673563269"
										target="_blank"
										rel="noopener noreferrer"
										className="flex-1 sm:flex-initial group inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white font-semibold text-xs sm:text-sm transition-all duration-200 shadow-lg shadow-cobalt-600/25 hover:-translate-y-0.5 whitespace-nowrap"
									>
										<span>{h.contactBtn}</span>
										<ArrowRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
									</a>

									<a
										href="/cv2026.pdf"
										download
										className="flex-1 sm:flex-initial group inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl titanium-surface hover:border-cobalt-500/50 text-titanium-900 dark:text-white font-semibold text-xs sm:text-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
									>
										<DownloadSvg className="w-4 h-4 text-cobalt-500 dark:text-cobalt-400 transition-transform duration-200 group-hover:translate-y-0.5" />
										<span>{h.cvBtn}</span>
									</a>
								</motion.div>
							</div>

							{/* Right (Top on Mobile) — Large, Clear, Studio-Framed Portrait */}
							<motion.div
								initial={{ opacity: 0, scale: 0.94 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.8, delay: 0.16, ease: easeExpo }}
								className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
							>
								<SpotlightCard className="w-[170px] sm:w-[230px] lg:w-[320px] xl:w-[350px] p-2 sm:p-3 shadow-2xl shadow-cobalt-900/20 border-cobalt-500/30">
									<div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-carbon-900">
										<Image
											src="/profile.jpg"
											alt="Happi Mathis — Ingénieur Logiciel Full Stack"
											fill
											priority
											sizes="(max-width: 640px) 170px, (max-width: 1024px) 230px, 350px"
											className="object-cover object-top transition-transform duration-700 ease-out hover:scale-105"
										/>
										<div className="absolute inset-0 bg-gradient-to-t from-carbon-950/75 via-transparent to-transparent" />
										<div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg sm:rounded-xl bg-carbon-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-titanium-100">
											<span className="truncate">ENSPD · IAI</span>
											<span className="text-cobalt-400 font-semibold flex-shrink-0">M2 PRO</span>
										</div>
									</div>
								</SpotlightCard>
							</motion.div>
						</div>
					</div>

					{/* Stage 2 Centered Manifesto — Works on BOTH Mobile & Desktop as you scroll */}
					<div
						className="flex flex-col items-center justify-end text-center absolute inset-0 pb-12 sm:pb-16 lg:pb-20 px-4 z-20 pointer-events-none"
						style={{
							opacity: stage2Opacity,
							transform: `translate3d(0, ${stage2TranslateY}px, 0)`,
						}}
					>
						<p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.24em] text-cobalt-500 dark:text-cobalt-400 mb-2.5">
							HAPPI MATHIS · 01 — 02
						</p>
						<h2 className="font-display text-3xl sm:text-5xl xl:text-6xl font-bold tracking-[-0.03em] leading-tight text-titanium-900 dark:text-white mb-3">
							{lang === 'fr' ? (
								<>
									Imaginer. Construire.
									<br />
									<span className="cobalt-text-gradient">Déployer.</span>
								</>
							) : (
								<>
									Design. Engineer.
									<br />
									<span className="cobalt-text-gradient">Deliver.</span>
								</>
							)}
						</h2>
						<p className="text-xs sm:text-base text-titanium-600 dark:text-titanium-300 max-w-md sm:max-w-lg">
							{lang === 'fr'
								? 'La rigueur du génie logiciel au service de vos plateformes web & mobiles.'
								: 'Software engineering rigor powering modern web & mobile platforms.'}
						</p>
					</div>

					{/* Right-Edge Vertical Scroll Indicator */}
					<div className="hidden sm:flex flex-col items-center gap-3 absolute right-1 lg:right-2 top-1/2 -translate-y-1/2 z-30 pointer-events-none">
						<span className="font-mono text-[9px] uppercase tracking-[0.2em] text-titanium-500 [writing-mode:vertical-rl]">
							SCROLL / 01
						</span>
						<div className="flex flex-col gap-1.5">
							{[0, 0.45, 0.8].map((threshold, idx) => {
								const active = scrollProg >= threshold;
								return (
									<span
										key={idx}
										className={`block h-0.5 transition-all duration-300 ${
											active ? 'w-4 bg-cobalt-400' : 'w-2 bg-titanium-600/50'
										}`}
									/>
								);
							})}
						</div>
					</div>
				</div>
			</div>

			{/* Precision Telemetry Bento Strip */}
			<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{dossierItems.map((cell, idx) => (
					<SpotlightCard key={idx} className="p-5">
						<p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt-600 dark:text-cobalt-400 mb-1.5">
							0{idx + 1} · {cell.label}
						</p>
						<p className="text-sm font-semibold text-titanium-900 dark:text-white tracking-tight">
							{cell.value}
						</p>
					</SpotlightCard>
				))}
			</div>
		</section>
	);
};

export default Hero;
