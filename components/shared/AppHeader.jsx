import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../../contexts/LanguageContext';
import useThemeSwitcher from '../../hooks/useThemeSwitcher';
import {
	MonogramMark,
	DownloadSvg,
	ThemeGlyphSvg,
	MenuToggleSvg,
} from './CustomIcons';

const AppHeader = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const { lang, t, toggleLang } = useLanguage();
	const { theme, toggleTheme, mounted } = useThemeSwitcher();

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 28);
		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const navLinks = [
		{ name: t.nav.about, href: '#about' },
		{ name: t.nav.parcours, href: '#parcours' },
		{ name: t.nav.projects, href: '#projects' },
		{ name: t.nav.contact, href: '#contact' },
	];

	return (
		<header
			className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
				scrolled
					? 'bg-white/80 dark:bg-carbon-950/80 backdrop-blur-2xl border-b border-titanium-900/10 dark:border-white/[0.08] py-3 shadow-sm dark:shadow-none'
					: 'bg-transparent py-5'
			}`}
		>
			<div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex justify-between items-center">
				{/* Brand Monogram */}
				<Link href="/" className="flex items-center gap-3 group">
					<MonogramMark className="w-9 h-9 text-titanium-900 dark:text-white transition-transform duration-300 group-hover:scale-105" />
					<div className="flex flex-col">
						<span className="font-display text-sm font-bold tracking-tight text-titanium-900 dark:text-white leading-none">
							Happi Mathis
						</span>
						<span className="font-mono text-[10px] tracking-[0.14em] text-cobalt-600 dark:text-cobalt-400 mt-1">
							FULLSTACK · M2 PRO
						</span>
					</div>
				</Link>

				{/* Desktop Floating Pill Nav (Linear / Apple Pro style) */}
				<nav className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full titanium-surface">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="px-4 py-1.5 rounded-full text-xs font-medium text-titanium-600 dark:text-titanium-300 hover:text-titanium-900 dark:hover:text-white hover:bg-titanium-100 dark:hover:bg-white/[0.06] transition-all duration-200"
						>
							{link.name}
						</a>
					))}
				</nav>

				{/* Desktop Right Controls */}
				<div className="hidden md:flex items-center gap-2.5">
					{mounted && (
						<button
							onClick={toggleTheme}
							aria-label="Toggle Dark/Light Mode"
							className="w-9 h-9 rounded-xl flex items-center justify-center titanium-surface text-titanium-700 dark:text-titanium-300 hover:border-cobalt-500/50 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-all duration-200"
						>
							<ThemeGlyphSvg isDark={theme === 'dark'} className="w-4 h-4" />
						</button>
					)}

					<button
						onClick={toggleLang}
						aria-label="Toggle language"
						className="h-9 px-3 rounded-xl flex items-center gap-1 font-mono text-xs titanium-surface text-titanium-500 dark:text-titanium-400 hover:border-cobalt-500/50 transition-all duration-200"
					>
						<span className={lang === 'fr' ? 'text-cobalt-600 dark:text-cobalt-400 font-semibold' : ''}>
							FR
						</span>
						<span className="opacity-35">/</span>
						<span className={lang === 'en' ? 'text-cobalt-600 dark:text-cobalt-400 font-semibold' : ''}>
							EN
						</span>
					</button>

					<a
						href="/cv2026.pdf"
						download
						className="h-9 px-4 rounded-xl flex items-center gap-2 bg-titanium-900 dark:bg-white text-white dark:text-carbon-950 hover:bg-cobalt-600 dark:hover:bg-cobalt-400 dark:hover:text-carbon-950 font-mono text-xs font-semibold transition-all duration-200 shadow-sm"
					>
						<DownloadSvg className="w-3.5 h-3.5" />
						<span>{t.nav.cvBtn}</span>
					</a>
				</div>

				{/* Mobile Controls */}
				<div className="md:hidden flex items-center gap-2">
					{mounted && (
						<button
							onClick={toggleTheme}
							aria-label="Toggle Dark/Light Mode"
							className="w-9 h-9 rounded-xl flex items-center justify-center titanium-surface text-titanium-800 dark:text-titanium-200"
						>
							<ThemeGlyphSvg isDark={theme === 'dark'} className="w-4 h-4" />
						</button>
					)}

					<button
						onClick={toggleLang}
						aria-label="Toggle language"
						className="h-9 px-2.5 rounded-xl flex items-center gap-1 font-mono text-xs titanium-surface text-titanium-600 dark:text-titanium-300"
					>
						<span className={lang === 'fr' ? 'text-cobalt-600 dark:text-cobalt-400 font-semibold' : ''}>FR</span>
						<span className="opacity-35">/</span>
						<span className={lang === 'en' ? 'text-cobalt-600 dark:text-cobalt-400 font-semibold' : ''}>EN</span>
					</button>

					<button
						className="w-9 h-9 rounded-xl flex items-center justify-center titanium-surface text-titanium-900 dark:text-white"
						onClick={() => setIsOpen(!isOpen)}
						aria-label="Toggle navigation"
					>
						<MenuToggleSvg isOpen={isOpen} className="w-4 h-4" />
					</button>
				</div>
			</div>

			{/* Mobile Nav Menu (Clean unmount, no click trapping) */}
			{isOpen && (
				<nav className="md:hidden mt-3 mx-5 rounded-2xl titanium-surface bg-white/95 dark:bg-carbon-900/95 p-5 shadow-2xl">
					<div className="flex flex-col divide-y divide-titanium-900/10 dark:divide-white/[0.08]">
						{navLinks.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={() => setIsOpen(false)}
								className="py-3.5 text-sm font-medium text-titanium-800 dark:text-titanium-100 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors"
							>
								{link.name}
							</a>
						))}
						<div className="pt-4">
							<a
								href="/cv2026.pdf"
								download
								className="w-full py-3 rounded-xl flex items-center justify-center gap-2 bg-cobalt-600 hover:bg-cobalt-500 text-white font-mono text-xs font-semibold transition-colors"
							>
								<DownloadSvg className="w-4 h-4" />
								<span>{t.nav.cvBtnFull}</span>
							</a>
						</div>
					</div>
				</nav>
			)}
		</header>
	);
};

export default AppHeader;
