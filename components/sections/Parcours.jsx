import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import { DiamondBulletSvg } from '../shared/CustomIcons';

const easeExpo = [0.22, 1, 0.36, 1];

const TimelineCard = ({ item, isExperience, index, currentBadge }) => (
	<motion.div
		initial={{ opacity: 0, y: 16 }}
		whileInView={{ opacity: 1, y: 0 }}
		viewport={{ once: true, margin: '-40px' }}
		transition={{ duration: 0.5, delay: index * 0.06, ease: easeExpo }}
	>
		<SpotlightCard className="p-6 group">
			<div className="flex flex-wrap items-center justify-between gap-2 mb-2">
				<span className="font-mono text-[11px] font-semibold text-cobalt-600 dark:text-cobalt-400">
					{item.year}
				</span>
				<span className="font-mono text-[11px] text-titanium-500 dark:text-titanium-400">
					{item.location}
				</span>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-2 mb-1">
				<h4 className="font-display text-base sm:text-lg font-bold text-titanium-900 dark:text-white group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
					{isExperience ? item.title : item.degree}
				</h4>
				{isExperience && item.current && (
					<span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-liveGreen/10 border border-liveGreen/30 text-liveGreen">
						{currentBadge}
					</span>
				)}
			</div>

			<p className="text-sm font-medium text-titanium-600 dark:text-titanium-300 mb-3">
				{isExperience ? item.company : item.school}
			</p>

			{isExperience && item.tasks && (
				<ul className="space-y-2 pt-3 mt-3 border-t border-titanium-900/10 dark:border-white/[0.08]">
					{item.tasks.map((task, i) => (
						<li
							key={i}
							className="flex items-start gap-2.5 text-xs sm:text-sm text-titanium-600 dark:text-titanium-400 leading-relaxed"
						>
							<DiamondBulletSvg className="w-2.5 h-2.5 text-cobalt-500 flex-shrink-0 mt-1.5" />
							<span>{task}</span>
						</li>
					))}
				</ul>
			)}

			{item.tags && item.tags.length > 0 && (
				<div className="flex flex-wrap gap-1.5 mt-4">
					{item.tags.map((tag) => (
						<span
							key={tag}
							className="px-2.5 py-0.5 rounded-md font-mono text-[10px] bg-titanium-100 dark:bg-white/[0.04] border border-titanium-900/10 dark:border-white/[0.08] text-titanium-600 dark:text-titanium-400"
						>
							{tag}
						</span>
					))}
				</div>
			)}
		</SpotlightCard>
	</motion.div>
);

const Parcours = () => {
	const { lang, t } = useLanguage();
	const p = t.parcours;
	const [activeTab, setActiveTab] = useState('all');

	const tabs = [
		{ id: 'all', label: lang === 'fr' ? 'Tout' : 'All' },
		{ id: 'experience', label: p.experienceTitle },
		{ id: 'education', label: p.formationTitle },
	];

	return (
		<section id="parcours" className="scroll-mt-24 py-8">
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: '-80px' }}
				transition={{ duration: 0.65, ease: easeExpo }}
				className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
			>
				<div>
					<p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400 mb-2">
						02 · {p.formationTitle} &amp; {p.experienceTitle}
					</p>
					<h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-titanium-900 dark:text-white">
						{p.title} <span className="cobalt-text-gradient">{p.titleHighlight}</span>
					</h2>
				</div>

				{/* Segmented Pill Switcher */}
				<div className="inline-flex p-1 rounded-xl titanium-surface self-start md:self-auto">
					{tabs.map((tab) => (
						<button
							key={tab.id}
							onClick={() => setActiveTab(tab.id)}
							className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all duration-200 ${
								activeTab === tab.id
									? 'bg-cobalt-600 text-white shadow-sm'
									: 'text-titanium-600 dark:text-titanium-400 hover:text-titanium-900 dark:hover:text-white'
							}`}
						>
							{tab.label}
						</button>
					))}
				</div>
			</motion.div>

			<div className={`grid gap-8 ${activeTab === 'all' ? 'lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'}`}>
				{(activeTab === 'all' || activeTab === 'experience') && (
					<div className="space-y-4">
						<div className="flex items-center justify-between px-1">
							<h3 className="font-mono text-xs uppercase tracking-[0.18em] text-titanium-500 dark:text-titanium-400 font-semibold">
								{p.experienceTitle}
							</h3>
							<span className="font-mono text-xs text-cobalt-500">0{p.experience.length}</span>
						</div>
						{p.experience.map((item, index) => (
							<TimelineCard
								key={index}
								item={item}
								isExperience={true}
								index={index}
								currentBadge={p.currentBadge}
							/>
						))}
					</div>
				)}

				{(activeTab === 'all' || activeTab === 'education') && (
					<div className="space-y-4">
						<div className="flex items-center justify-between px-1">
							<h3 className="font-mono text-xs uppercase tracking-[0.18em] text-titanium-500 dark:text-titanium-400 font-semibold">
								{p.formationTitle}
							</h3>
							<span className="font-mono text-xs text-cobalt-500">0{p.education.length}</span>
						</div>
						{p.education.map((item, index) => (
							<TimelineCard
								key={index}
								item={item}
								isExperience={false}
								index={index}
								currentBadge={p.currentBadge}
							/>
						))}
					</div>
				)}
			</div>
		</section>
	);
};

export default Parcours;
