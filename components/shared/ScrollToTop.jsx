import { useState, useEffect } from 'react';
import { ArrowUpSvg } from './CustomIcons';

const ScrollToTop = () => {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 420);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	if (!visible) return null;

	return (
		<button
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			aria-label="Retour en haut"
			className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-11 h-11 rounded-xl titanium-surface hover:border-cobalt-500/60 text-titanium-600 dark:text-titanium-300 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-all duration-200 shadow-lg"
		>
			<ArrowUpSvg className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
		</button>
	);
};

export default ScrollToTop;
