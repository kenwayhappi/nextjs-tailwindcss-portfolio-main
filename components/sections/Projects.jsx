/* eslint-disable @next/next/no-img-element */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import {
	ArrowUpRightSvg,
	CloseSvg,
	ExpandSvg,
	DiamondBulletSvg,
} from '../shared/CustomIcons';

const easeExpo = [0.22, 1, 0.36, 1];

const projectsMeta = [
	{
		id: 'tcf-simulator',
		category: 'Fullstack Web',
		link: 'https://dokar-canada.com/',
		featured: false,
		tech: ['Next.js', 'Vercel Cloud', 'Supabase PostgreSQL', 'Gemini AI', 'Audio Engine'],
		images: ['/dokar-home.png', '/tcf.png', '/tcf-dashboard.png'],
	},
	{
		id: 'auditflow',
		category: 'WordPress',
		link: 'https://auditflowsarl.com',
		featured: false,
		tech: ['WordPress', 'PHP 8', 'Astra Child Theme', 'Vanilla JS', 'Custom Post Types', 'JSON-LD'],
		images: ['/auditflow.png'],
	},
	{
		id: 'smartcollect',
		category: 'Mobile & API',
		link: null,
		featured: true,
		tech: ['Laravel 12 API', 'Expo React Native', 'MySQL', 'Leaflet.js', 'GPS'],
		images: ['/images/mobile-project-1.jpg', '/images/mobile-project-2.jpg'],
	},
	{
		id: 'almanac',
		category: 'Fullstack Web',
		link: 'https://almanac-4yt5.onrender.com/',
		featured: false,
		tech: ['Laravel 11', 'PostgreSQL', 'Docker', 'Hostinger', 'Supervisord'],
		images: ['/ac.png', '/DAS.png'],
	},
	{
		id: 'slz',
		category: 'Fullstack Web',
		link: 'https://slz-seven.vercel.app/',
		featured: false,
		tech: ['Next.js', 'React', 'TailwindCSS', 'Vercel Cloud'],
		images: ['/ac1.png', '/dash1.png'],
	},
	{
		id: 'laravel-voting',
		category: 'Fullstack Web',
		link: null,
		featured: false,
		tech: ['Laravel Sanctum', 'MySQL', 'Audit Anti-Fraude', 'PDF Reports'],
		images: ['/images/web-project-1.jpg'],
	},
	{
		id: 'r-shiny',
		category: 'Data Analytics',
		link: 'https://kenwaydev.shinyapps.io/ACM-teste/',
		featured: false,
		tech: ['R Language', 'R Shiny', 'ggplot2', 'Cloud Deploy'],
		images: ['/images/web-project-2.jpg'],
	},
	{
		id: 'defgi',
		category: 'WordPress',
		link: 'https://defgi.org/',
		featured: false,
		tech: ['WordPress', 'Elementor', 'SEO', 'Responsive'],
		images: ['/images/ui-project-1.jpg'],
	},
	{
		id: 'awatechno',
		category: 'WordPress',
		link: 'https://awatechno.com/',
		featured: false,
		tech: ['Next.js', 'WordPress API', 'TailwindCSS', 'Web Design'],
		images: ['/images/ui-project-2.jpg'],
	},
];

const filterCategories = ['Mobile & API', 'Fullstack Web', 'Data Analytics', 'WordPress'];

const getImageLabel = (projectId, index, lang) => {
	const prefix = `0${index + 1}`;
	if (projectId === 'almanac' || projectId === 'slz') {
		return index === 0
			? `${prefix} · ${lang === 'fr' ? "Page d'accueil" : 'Homepage'}`
			: `${prefix} · Dashboard Admin`;
	}
	if (projectId === 'tcf-simulator') {
		if (index === 0) return `${prefix} · dokar-canada.com`;
		return index === 1
			? `${prefix} · ${lang === 'fr' ? 'Simulateur & Épreuves' : 'Exam Simulator'}`
			: `${prefix} · ${lang === 'fr' ? 'Tableau de Bord' : 'Dashboard'}`;
	}
	if (projectId === 'auditflow') {
		return `${prefix} · auditflowsarl.com`;
	}
	return `${prefix} · ${lang === 'fr' ? 'Aperçu' : 'Preview'}`;
};

/* Sticky Full-Cover Stack Card — Same top anchor + smooth fade/scale away as the next card covers it */
const StickyStackCard = ({ project, onClick, index, total, lang }) => {
	const num = String(index + 1).padStart(2, '0');
	const totalStr = String(total).padStart(2, '0');

	return (
		<div
			className="sticky top-[88px] pb-6 bg-titanium-50 dark:bg-carbon-950"
			style={{
				zIndex: index + 10,
			}}
		>
			<SpotlightCard
				onClick={() => onClick(project)}
				role="button"
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						onClick(project);
					}
				}}
				className="cursor-pointer group bg-white dark:bg-[#0B0F17] shadow-2xl shadow-titanium-900/20 dark:shadow-black/80 border border-titanium-900/15 dark:border-white/[0.12] hover:border-cobalt-500/60 lg:h-[430px]"
			>
				<div className="grid lg:grid-cols-12 items-stretch h-full">
					{/* Left Visual Showcase */}
					{project.images && project.images.length > 0 && (
						<div className="lg:col-span-6 relative h-56 sm:h-72 lg:h-full overflow-hidden bg-carbon-950 border-b lg:border-b-0 lg:border-r border-titanium-900/10 dark:border-white/[0.08]">
							<img
								src={project.images[0]}
								alt={project.title}
								className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-carbon-950/60 via-transparent to-transparent opacity-65 group-hover:opacity-35 transition-opacity duration-300" />

							<div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-carbon-950/85 backdrop-blur-md border border-white/15 font-mono text-[11px] text-white font-semibold">
								{num} / {totalStr}
							</div>

							<div className="absolute bottom-4 right-4 px-3 py-1 rounded-lg bg-carbon-950/85 backdrop-blur-md text-titanium-100 font-mono text-[10px] tracking-wider uppercase border border-white/10">
								{String(project.images.length).padStart(2, '0')}{' '}
								{project.images.length > 1
									? lang === 'fr'
										? 'vues'
										: 'views'
									: lang === 'fr'
									? 'vue'
									: 'view'}
							</div>
						</div>
					)}

					{/* Right Content Panel */}
					<div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5 overflow-hidden">
						<div>
							<div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 font-mono text-[11px]">
								<span className="text-cobalt-600 dark:text-cobalt-400 font-semibold uppercase tracking-[0.14em]">
									{project.category}
								</span>
								<div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-titanium-100 dark:bg-white/[0.06] text-[10px] tracking-wider uppercase">
									<span
										className={`w-1.5 h-1.5 rounded-full ${
											project.isLocal ? 'bg-amber-400' : 'bg-liveGreen'
										}`}
									/>
									<span className="text-titanium-700 dark:text-titanium-300 font-medium">
										{project.isLocal ? 'Local' : 'En Ligne'}
									</span>
								</div>
							</div>

							<h3 className="font-display text-2xl sm:text-3xl font-bold text-titanium-900 dark:text-white tracking-tight leading-snug group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors mb-2 line-clamp-2">
								{project.title}
							</h3>

							{project.subtitle && (
								<p className="font-mono text-xs text-cobalt-600 dark:text-cobalt-400/90 mb-3 truncate">
									{project.subtitle}
								</p>
							)}

							<p className="text-titanium-600 dark:text-titanium-300 text-sm leading-relaxed line-clamp-3">
								{project.summary}
							</p>
						</div>

						<div className="space-y-4">
							<div className="flex flex-wrap gap-1.5">
								{project.tech.slice(0, 5).map((t, i) => (
									<span
										key={i}
										className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-titanium-100 dark:bg-white/[0.05] border border-titanium-900/10 dark:border-white/[0.08] text-titanium-700 dark:text-titanium-300"
									>
										{t}
									</span>
								))}
							</div>

							<div className="pt-4 border-t border-titanium-900/10 dark:border-white/[0.08] flex items-center justify-between">
								<span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-titanium-900 dark:text-white group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
									<span>{lang === 'fr' ? 'Ouvrir le dossier complet' : 'Open full case study'}</span>
									<ArrowUpRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								</span>
								{project.link && (
									<a
										href={project.link}
										target="_blank"
										rel="noopener noreferrer"
										onClick={(e) => e.stopPropagation()}
										className="px-3.5 py-1.5 rounded-lg bg-cobalt-600 hover:bg-cobalt-500 text-white font-mono text-[11px] font-semibold transition-colors"
									>
										{lang === 'fr' ? 'Visiter ↗' : 'Visit ↗'}
									</a>
								)}
							</div>
						</div>
					</div>
				</div>
			</SpotlightCard>
		</div>
	);
};

/* Compact Grid Card */
const GridProjectCard = ({ project, onClick, index, lang }) => {
	const num = String(index + 1).padStart(2, '0');

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-40px' }}
			transition={{ delay: (index % 3) * 0.05, duration: 0.5, ease: easeExpo }}
		>
			<SpotlightCard
				onClick={() => onClick(project)}
				role="button"
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						onClick(project);
					}
				}}
				className="h-full cursor-pointer group hover:-translate-y-1 transition-transform duration-300"
			>
				<div className="px-5 py-3 border-b border-titanium-900/10 dark:border-white/[0.08] flex items-center justify-between gap-3 font-mono text-[11px]">
					<div className="flex items-center gap-2.5">
						<span className="text-cobalt-600 dark:text-cobalt-400 font-semibold">{num}</span>
						<span className="text-titanium-500 dark:text-titanium-400">{project.category}</span>
					</div>
					<div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-titanium-100 dark:bg-white/[0.05] text-[10px] tracking-wider uppercase">
						<span className={`w-1.5 h-1.5 rounded-full ${project.isLocal ? 'bg-amber-400' : 'bg-liveGreen'}`} />
						<span className="text-titanium-700 dark:text-titanium-300 font-medium">
							{project.isLocal ? 'Local' : 'En Ligne'}
						</span>
					</div>
				</div>

				{project.images && project.images.length > 0 && (
					<div className="relative w-full h-48 sm:h-52 overflow-hidden bg-carbon-950 border-b border-titanium-900/10 dark:border-white/[0.08]">
						<img
							src={project.images[0]}
							alt={project.title}
							className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
						/>
					</div>
				)}

				<div className="p-6 flex-1 flex flex-col justify-between gap-5">
					<div>
						<h3 className="font-display text-lg sm:text-xl font-bold text-titanium-900 dark:text-white tracking-tight leading-snug group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors mb-1.5">
							{project.title}
						</h3>
						<p className="text-titanium-600 dark:text-titanium-400 text-xs sm:text-sm leading-relaxed">
							{project.summary}
						</p>
					</div>

					<div className="pt-3.5 border-t border-titanium-900/10 dark:border-white/[0.08] flex items-center justify-between font-mono text-xs">
						<span className="text-titanium-900 dark:text-white font-medium group-hover:text-cobalt-600 dark:group-hover:text-cobalt-400 transition-colors">
							{lang === 'fr' ? 'Voir le dossier' : 'View case study'}
						</span>
						<ArrowUpRightSvg className="w-4 h-4 text-titanium-500 group-hover:text-cobalt-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
					</div>
				</div>
			</SpotlightCard>
		</motion.div>
	);
};

const Projects = () => {
	const { lang, t } = useLanguage();
	const p = t.projects;

	const [selectedProject, setSelectedProject] = useState(null);
	const [activeFilter, setActiveFilter] = useState('ALL');
	const [layoutMode, setLayoutMode] = useState('stack');
	const [activeImageIdx, setActiveImageIdx] = useState(0);
	const [lightboxImage, setLightboxImage] = useState(null);

	const closeModal = () => {
		setSelectedProject(null);
		setActiveImageIdx(0);
		setLightboxImage(null);
	};

	const handleOpenProject = (proj) => {
		setActiveImageIdx(0);
		setLightboxImage(null);
		setSelectedProject(proj);
	};

	useEffect(() => {
		const isLocked = Boolean(selectedProject || lightboxImage);
		document.body.style.overflow = isLocked ? 'hidden' : '';

		const onKeyDown = (e) => {
			if (e.key === 'Escape') {
				if (lightboxImage) setLightboxImage(null);
				else if (selectedProject) closeModal();
			}
		};

		if (isLocked) window.addEventListener('keydown', onKeyDown);
		return () => {
			document.body.style.overflow = '';
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [selectedProject, lightboxImage]);

	const projects = projectsMeta.map((meta) => {
		const translated = p.data.find((d) => d.id === meta.id) || {};
		return { ...meta, ...translated };
	});

	const filteredProjects =
		activeFilter === 'ALL'
			? projects
			: projects.filter((proj) => proj.category === activeFilter);

	return (
		<section id="projects" className="scroll-mt-24 py-8">
			{/* Section Header + Layout Switcher + Category Filters */}
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: '-80px' }}
				transition={{ duration: 0.65, ease: easeExpo }}
				className="space-y-6 mb-12"
			>
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
					<div>
						<p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400 mb-2">
							03 · {lang === 'fr' ? 'Réalisations' : 'Selected Works'} ({String(filteredProjects.length).padStart(2, '0')})
						</p>
						<h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-titanium-900 dark:text-white">
							{p.title} <span className="cobalt-text-gradient">{p.titleHighlight}</span>
						</h2>
					</div>

					{/* Empilé (Sticky Stack) / Grille Toggle */}
					<div className="inline-flex p-1 rounded-xl titanium-surface self-start md:self-auto">
						<button
							onClick={() => setLayoutMode('stack')}
							className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all duration-200 ${
								layoutMode === 'stack'
									? 'bg-cobalt-600 text-white shadow-sm'
									: 'text-titanium-600 dark:text-titanium-400 hover:text-titanium-900 dark:hover:text-white'
							}`}
						>
							{lang === 'fr' ? 'Effet Empilé' : 'Sticky Stack'}
						</button>
						<button
							onClick={() => setLayoutMode('grid')}
							className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all duration-200 ${
								layoutMode === 'grid'
									? 'bg-cobalt-600 text-white shadow-sm'
									: 'text-titanium-600 dark:text-titanium-400 hover:text-titanium-900 dark:hover:text-white'
							}`}
						>
							{lang === 'fr' ? 'Vue Grille' : 'Grid View'}
						</button>
					</div>
				</div>

				<div className="flex flex-wrap gap-2">
					{['ALL', ...filterCategories].map((cat) => {
						const label = cat === 'ALL' ? p.filterAll : cat;
						const active = activeFilter === cat;
						return (
							<button
								key={cat}
								onClick={() => setActiveFilter(cat)}
								className={`px-4 py-2 rounded-xl font-mono text-xs font-medium transition-all duration-200 ${
									active
										? 'bg-cobalt-600 text-white shadow-md shadow-cobalt-600/20'
										: 'titanium-surface text-titanium-600 dark:text-titanium-400 hover:border-cobalt-500/40 hover:text-titanium-900 dark:hover:text-white'
								}`}
							>
								{label}
							</button>
						);
					})}
				</div>
			</motion.div>

			{/* Sticky Overlapping Stack Mode OR Grid Mode */}
			{layoutMode === 'stack' ? (
				<div className="relative space-y-10 pb-10">
					{filteredProjects.map((project, index) => (
						<StickyStackCard
							key={project.id}
							project={project}
							onClick={handleOpenProject}
							index={index}
							total={filteredProjects.length}
							lang={lang}
						/>
					))}
				</div>
			) : (
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredProjects.map((project, index) => (
						<GridProjectCard
							key={project.id}
							project={project}
							onClick={handleOpenProject}
							index={index}
							lang={lang}
						/>
					))}
				</div>
			)}

			{/* Project Modal — Clean unmount so consecutive clicks always work */}
			{selectedProject && (
				<div
					className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-carbon-950/80 backdrop-blur-md"
					onClick={closeModal}
				>
					<motion.div
						key={selectedProject.id}
						initial={{ opacity: 0, y: 16, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{ duration: 0.22, ease: easeExpo }}
						onClick={(e) => e.stopPropagation()}
						className="bg-white dark:bg-carbon-900 border border-titanium-900/10 dark:border-white/10 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
					>
						{/* Modal Header */}
						<div className="px-6 py-4 border-b border-titanium-900/10 dark:border-white/[0.08] flex items-center justify-between gap-4 bg-titanium-50 dark:bg-carbon-950/80">
							<div className="flex items-center gap-3 font-mono text-xs">
								<span className="text-cobalt-600 dark:text-cobalt-400 font-semibold">
									{selectedProject.category}
								</span>
								<span className="opacity-30">/</span>
								<span className="text-titanium-500 dark:text-titanium-400">
									{selectedProject.isLocal ? 'Local' : 'En Ligne'}
								</span>
							</div>
							<button
								onClick={closeModal}
								aria-label={p.close}
								className="w-8 h-8 rounded-lg flex items-center justify-center titanium-surface text-titanium-600 dark:text-titanium-300 hover:border-cobalt-500/50 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors"
							>
								<CloseSvg className="w-4 h-4" />
							</button>
						</div>

						{/* Modal Body */}
						<div className="p-6 md:p-8 overflow-y-auto space-y-6">
							<div>
								<h3 className="font-display text-2xl md:text-3xl font-bold text-titanium-900 dark:text-white mb-1">
									{selectedProject.title}
								</h3>
								{selectedProject.subtitle && (
									<p className="font-mono text-xs text-cobalt-600 dark:text-cobalt-400">
										{selectedProject.subtitle}
									</p>
								)}
							</div>

							{/* Gallery */}
							{selectedProject.images && selectedProject.images.length > 0 && (
								<div className="space-y-3">
									{selectedProject.images.length > 1 && (
										<div className="flex flex-wrap gap-2">
											{selectedProject.images.map((_, idx) => (
												<button
													key={idx}
													onClick={() => setActiveImageIdx(idx)}
													className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all ${
														activeImageIdx === idx
															? 'bg-cobalt-600 text-white'
															: 'titanium-surface text-titanium-600 dark:text-titanium-400 hover:border-cobalt-500/40'
													}`}
												>
													{getImageLabel(selectedProject.id, idx, lang)}
												</button>
											))}
										</div>
									)}

									<div className="relative group rounded-xl overflow-hidden border border-titanium-900/10 dark:border-white/10 bg-carbon-950">
										<img
											src={selectedProject.images[activeImageIdx] || selectedProject.images[0]}
											alt={`${selectedProject.title} preview`}
											onClick={() =>
												setLightboxImage(
													selectedProject.images[activeImageIdx] || selectedProject.images[0]
												)
											}
											className="w-full max-h-80 sm:max-h-96 object-contain cursor-pointer transition-transform duration-300 group-hover:scale-[1.01]"
										/>
										<button
											onClick={() =>
												setLightboxImage(
													selectedProject.images[activeImageIdx] || selectedProject.images[0]
												)
											}
											className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-carbon-950/85 hover:bg-cobalt-600 text-white font-mono text-xs flex items-center gap-2 border border-white/15 transition-colors"
										>
											<ExpandSvg className="w-3.5 h-3.5" />
											<span>{lang === 'fr' ? 'Agrandir' : 'Expand'}</span>
										</button>
									</div>
								</div>
							)}

							{/* Optional Structured Metadata */}
							{(selectedProject.client || selectedProject.role || selectedProject.year) && (
								<div className="grid sm:grid-cols-3 gap-3 p-4 rounded-xl bg-titanium-50 dark:bg-carbon-950/60 border border-titanium-900/10 dark:border-white/[0.08]">
									{selectedProject.client && (
										<div>
											<span className="font-mono text-[10px] uppercase tracking-wider text-titanium-500 dark:text-titanium-400 block mb-0.5">
												Client
											</span>
											<span className="text-xs font-semibold text-titanium-900 dark:text-white">
												{selectedProject.client}
											</span>
										</div>
									)}
									{selectedProject.role && (
										<div>
											<span className="font-mono text-[10px] uppercase tracking-wider text-titanium-500 dark:text-titanium-400 block mb-0.5">
												{lang === 'fr' ? 'Rôle' : 'Role'}
											</span>
											<span className="text-xs font-semibold text-titanium-900 dark:text-white">
												{selectedProject.role}
											</span>
										</div>
									)}
									{selectedProject.year && (
										<div>
											<span className="font-mono text-[10px] uppercase tracking-wider text-titanium-500 dark:text-titanium-400 block mb-0.5">
												{lang === 'fr' ? 'Année' : 'Year'}
											</span>
											<span className="text-xs font-semibold text-titanium-900 dark:text-white">
												{selectedProject.year}
											</span>
										</div>
									)}
								</div>
							)}

							<p className="text-sm sm:text-base text-titanium-700 dark:text-titanium-300 leading-relaxed">
								{selectedProject.description}
							</p>

							{selectedProject.highlights && selectedProject.highlights.length > 0 && (
								<ul className="space-y-2.5">
									{selectedProject.highlights.map((item, idx) => (
										<li
											key={idx}
											className="flex items-start gap-2.5 text-xs sm:text-sm text-titanium-600 dark:text-titanium-300 leading-relaxed"
										>
											<DiamondBulletSvg className="w-2.5 h-2.5 text-cobalt-500 flex-shrink-0 mt-1.5" />
											<span>{item}</span>
										</li>
									))}
								</ul>
							)}

							<div className="flex flex-wrap gap-2">
								{selectedProject.tech.map((tech, idx) => (
									<span
										key={idx}
										className="px-3 py-1 rounded-lg font-mono text-xs bg-cobalt-500/10 border border-cobalt-500/20 text-cobalt-700 dark:text-cobalt-300"
									>
										{tech}
									</span>
								))}
							</div>

							<div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-titanium-900/10 dark:border-white/[0.08]">
								{selectedProject.link && selectedProject.link !== '#' ? (
									<a
										href={selectedProject.link}
										target="_blank"
										rel="noopener noreferrer"
										className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white font-semibold text-sm transition-all shadow-lg shadow-cobalt-600/20"
									>
										<span>{p.visitProject}</span>
										<ArrowUpRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</a>
								) : (
									<a
										href="https://wa.me/237673563269?text=Bonjour%20Happi,%20j'aimerais%20une%20démonstration%20en%20direct%20de%20votre%20projet"
										target="_blank"
										rel="noopener noreferrer"
										className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white font-semibold text-sm transition-all shadow-lg shadow-cobalt-600/20"
									>
										<span>{lang === 'fr' ? 'Demander une Démo' : 'Request Live Demo'}</span>
										<ArrowUpRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</a>
								)}

								<button
									onClick={closeModal}
									className="px-5 py-3 rounded-xl titanium-surface text-titanium-600 dark:text-titanium-300 hover:text-titanium-900 dark:hover:text-white text-sm font-medium transition-colors"
								>
									{p.close}
								</button>
							</div>
						</div>
					</motion.div>
				</div>
			)}

			{/* Fullscreen Lightbox */}
			{lightboxImage && (
				<div
					onClick={() => setLightboxImage(null)}
					className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-carbon-950/95 backdrop-blur-lg"
				>
					<button
						onClick={() => setLightboxImage(null)}
						aria-label={p.close}
						className="absolute top-6 right-6 w-11 h-11 rounded-xl flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
					>
						<CloseSvg className="w-5 h-5" />
					</button>
					<img
						src={lightboxImage}
						alt="Project fullscreen preview"
						className="max-w-full max-h-[90vh] object-contain rounded-xl border border-white/10"
						onClick={(e) => e.stopPropagation()}
					/>
				</div>
			)}
		</section>
	);
};

export default Projects;
