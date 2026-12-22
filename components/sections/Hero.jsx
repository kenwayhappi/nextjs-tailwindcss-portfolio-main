import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import { ArrowRightSvg, DownloadSvg } from '../shared/CustomIcons';

const Hero3DCanvas = dynamic(() => import('../canvas/Hero3DCanvas'), { ssr: false });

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
		<section className="relative pt-8 pb-10 md:pt-14 md:pb-16 overflow-hidden">
			{/* Interactive Carbon & Cobalt Horizon Canvas */}
			<Hero3DCanvas />

			<div className="relative z-10">
				{/* Top Telemetry Strip */}
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: easeExpo }}
					className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12"
				>
					<div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full titanium-surface font-mono text-[11px] tracking-wide">
						<span className="w-2 h-2 rounded-full bg-liveGreen animate-pulse-subtle" />
						<span className="text-titanium-800 dark:text-titanium-200 font-medium">{h.available}</span>
					</div>
					<div className="font-mono text-[11px] uppercase tracking-[0.16em] text-titanium-500 dark:text-titanium-400">
						<DoualaClock />
					</div>
				</motion.div>

				{/* Split Hero */}
				<div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
					{/* Left — Bold Titanium Typography */}
					<div className="lg:col-span-7 flex flex-col">
						<motion.p
							initial={{ opacity: 0, y: 12 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.55, delay: 0.06, ease: easeExpo }}
							className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400 mb-4"
						>
							{h.role}
						</motion.p>

						<h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.04em] leading-[0.95] mb-6">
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
									transition={{ duration: 0.75, delay: 0.2, ease: easeExpo }}
									className="block cobalt-text-gradient"
								>
									Mathis.
								</motion.span>
							</span>
						</h1>

						<motion.p
							initial={{ opacity: 0, y: 16 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.65, delay: 0.3, ease: easeExpo }}
							className="text-sm sm:text-base md:text-lg text-titanium-600 dark:text-titanium-400 max-w-xl leading-relaxed mb-9"
						>
							<strong className="font-semibold text-titanium-900 dark:text-white">{h.location}</strong> — {h.description}
						</motion.p>

						{/* CTAs */}
						<motion.div
							initial={{ opacity: 0, y: 14 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.65, delay: 0.38, ease: easeExpo }}
							className="flex flex-wrap items-center gap-3.5"
						>
							<a
								href="https://wa.me/237673563269"
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-cobalt-600/25 hover:-translate-y-0.5"
							>
								<span>{h.contactBtn}</span>
								<ArrowRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
							</a>

							<a
								href="/cv2026.pdf"
								download
								className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl titanium-surface hover:border-cobalt-500/50 text-titanium-900 dark:text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
							>
								<DownloadSvg className="w-4 h-4 text-cobalt-500 dark:text-cobalt-400 transition-transform duration-200 group-hover:translate-y-0.5" />
								<span>{h.cvBtn}</span>
							</a>
						</motion.div>
					</div>

					{/* Right — Smoked Titanium Portrait Card */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.22, ease: easeExpo }}
						className="lg:col-span-5 flex justify-start lg:justify-end"
					>
						<SpotlightCard className="w-full max-w-[340px] p-3">
							<div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-carbon-900">
								<Image
									src="/profile.jpg"
									alt="Happi Mathis — Ingénieur Logiciel Full Stack"
									fill
									priority
									sizes="(max-width: 768px) 300px, 340px"
									className="object-cover transition-transform duration-700 ease-out hover:scale-105"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-transparent" />
								<div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-carbon-950/75 backdrop-blur-md border border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-titanium-200">
									<span>ENSPD · IAI DOUALA</span>
									<span className="text-cobalt-400 font-semibold">M2 PRO GL</span>
								</div>
							</div>
						</SpotlightCard>
					</motion.div>
				</div>

				{/* Precision Telemetry Bento Strip */}
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.75, delay: 0.45, ease: easeExpo }}
					className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
				>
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
				</motion.div>
			</div>
		</section>
	);
};

export default Hero;
