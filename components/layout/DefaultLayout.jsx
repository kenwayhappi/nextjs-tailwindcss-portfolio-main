import { useEffect, useState } from 'react';
import Head from 'next/head';
import AppHeader from '../shared/AppHeader';
import AppFooter from '../shared/AppFooter';
import ScrollToTop from '../shared/ScrollToTop';

const DefaultLayout = ({ children }) => {
	const [scrollProgress, setScrollProgress] = useState(0);

	useEffect(() => {
		const handleScroll = () => {
			const total = document.documentElement.scrollHeight - window.innerHeight;
			const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
			setScrollProgress(progress);
		};
		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<>
			<Head>
				<title>Happi Mathis — Ingénieur Logiciel &amp; Développeur Full Stack</title>
				<meta
					name="description"
					content="Portfolio de Happi Mathis — Développeur Full Stack Freelance & Étudiant en Master 2 Professionnel Génie Logiciel (ENSPD Douala). Conception de plateformes web, mobiles et architectures sur-mesure."
				/>
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>

			{/* Top Cobalt Reading Progress Line */}
			<div
				className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
				aria-hidden="true"
			>
				<div
					className="h-full bg-gradient-to-r from-cobalt-600 via-cobalt-400 to-titanium-200 origin-left transition-transform duration-150 ease-out"
					style={{ transform: `scaleX(${scrollProgress})` }}
				/>
			</div>

			<div className="flex flex-col min-h-screen relative font-sans bg-titanium-50 dark:bg-carbon-950 text-titanium-900 dark:text-titanium-100 transition-colors duration-500">
				{/* Subtle Ambient Top Titanium Glow */}
				<div
					className="pointer-events-none fixed inset-x-0 top-0 h-[520px] -z-10 bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,rgba(59,130,246,0.14),transparent)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,rgba(59,130,246,0.18),transparent)]"
					aria-hidden="true"
				/>

				<AppHeader />
				<main className="flex-grow pt-20 md:pt-24">{children}</main>
				<AppFooter />
				<ScrollToTop />
			</div>
		</>
	);
};

export default DefaultLayout;
