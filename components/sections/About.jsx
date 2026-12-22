import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import { DisciplineGlyph, DiamondBulletSvg } from '../shared/CustomIcons';

const easeExpo = [0.22, 1, 0.36, 1];

const stackTicker = [
	'NEXT.JS',
	'REACT',
	'REACT NATIVE',
	'LARAVEL 12',
	'PHP 8',
	'NODE.JS',
	'POSTGRESQL',
	'SUPABASE',
	'WORDPRESS SUR-MESURE',
	'DOCKER',
	'TAILWIND CSS',
	'R SHINY',
	'GEMINI AI',
];

const aiTools = ['Cursor', 'GitHub Copilot', 'Claude', 'AI Engineering'];

const About = () => {
	const { t } = useLanguage();
	const a = t.about;

	return (
		<section id="about" className="scroll-mt-24 py-8">
			{/* Section Header */}
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: '-80px' }}
				transition={{ duration: 0.65, ease: easeExpo }}
				className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
			>
				<div>
					<p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400 mb-2">
						01 · {a.whoTitle}
					</p>
					<h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-titanium-900 dark:text-white">
						{a.title} <span className="cobalt-text-gradient">{a.titleHighlight}</span>
					</h2>
				</div>
				<p className="font-mono text-xs text-titanium-500 dark:text-titanium-400">
					{a.locationLabel} · {a.languagesLabel}
				</p>
			</motion.div>

			{/* Bento Grid with Mouse Spotlight Cards */}
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
				{/* Bio Narrative */}
				<SpotlightCard className="lg:col-span-7 p-7 sm:p-8">
					<div className="space-y-4">
						<p className="text-base sm:text-lg leading-relaxed text-titanium-800 dark:text-titanium-200">
							{a.whoP1}
							<strong className="font-semibold text-cobalt-600 dark:text-cobalt-400">
								{a.whoP1Bold}
							</strong>
							{a.whoP1Rest}
						</p>
						<p className="text-sm sm:text-base leading-relaxed text-titanium-600 dark:text-titanium-400">
							{a.whoP2Start}
							<strong className="font-semibold text-titanium-900 dark:text-white">
								{a.whoP2Bold}
							</strong>
							{a.whoP2End}
						</p>
					</div>
				</SpotlightCard>

				{/* AI & Agile Methodology */}
				<SpotlightCard className="lg:col-span-5 p-7 sm:p-8">
					<div className="flex flex-col justify-between h-full gap-6">
						<div>
							<div className="flex items-center justify-between mb-3">
								<h3 className="font-display text-lg font-bold text-titanium-900 dark:text-white">
									{a.aiTitle}
								</h3>
								<span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt-600 dark:text-cobalt-400">
									WORKFLOW
								</span>
							</div>
							<p className="text-sm text-titanium-600 dark:text-titanium-400 leading-relaxed mb-4">
								{a.aiText}
							</p>
							<div className="flex flex-wrap gap-2">
								{aiTools.map((tool) => (
									<span
										key={tool}
										className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-cobalt-500/10 border border-cobalt-500/20 text-cobalt-700 dark:text-cobalt-300"
									>
										{tool}
									</span>
								))}
							</div>
						</div>

						<div className="pt-5 border-t border-titanium-900/10 dark:border-white/[0.08]">
							<p className="font-mono text-[11px] uppercase tracking-[0.16em] text-titanium-500 dark:text-titanium-400 mb-3">
								{a.methodTitle}
							</p>
							<ul className="space-y-2">
								{a.methodItems.map((item, idx) => (
									<li
										key={idx}
										className="flex items-center gap-2.5 text-xs sm:text-sm text-titanium-700 dark:text-titanium-300"
									>
										<DiamondBulletSvg className="w-2.5 h-2.5 text-cobalt-500 flex-shrink-0" />
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</SpotlightCard>
			</div>

			{/* 6 Engineering Disciplines Spotlight Grid */}
			<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{a.skills.map((skill, index) => (
					<motion.div
						key={index}
						initial={{ opacity: 0, y: 16 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: '-40px' }}
						transition={{ duration: 0.5, delay: index * 0.05, ease: easeExpo }}
					>
						<SpotlightCard className="p-6 h-full group">
							<div className="flex items-center justify-between mb-4">
								<div className="w-10 h-10 rounded-xl bg-cobalt-500/10 border border-cobalt-500/20 flex items-center justify-center text-cobalt-600 dark:text-cobalt-400">
									<DisciplineGlyph index={index} className="w-5 h-5" />
								</div>
								<span className="font-mono text-[11px] text-titanium-400">0{index + 1}</span>
							</div>
							<h4 className="font-display text-base font-bold text-titanium-900 dark:text-white mb-1.5">
								{skill.title}
							</h4>
							<p className="font-mono text-xs text-titanium-500 dark:text-titanium-400 leading-relaxed">
								{skill.tech}
							</p>
						</SpotlightCard>
					</motion.div>
				))}
			</div>

			{/* Precision Stack Ticker */}
			<div className="mt-10 py-3.5 rounded-xl titanium-surface overflow-hidden">
				<div className="flex w-max animate-marquee">
					{[...stackTicker, ...stackTicker].map((item, idx) => (
						<span
							key={idx}
							className="inline-flex items-center gap-6 px-5 font-mono text-[11px] tracking-[0.18em] text-titanium-500 dark:text-titanium-400 whitespace-nowrap"
						>
							<span>{item}</span>
							<span className="w-1 h-1 rounded-full bg-cobalt-500/70" />
						</span>
					))}
				</div>
			</div>
		</section>
	);
};

export default About;
