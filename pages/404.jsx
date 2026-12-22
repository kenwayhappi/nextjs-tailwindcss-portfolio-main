import Link from 'next/link';
import { ArrowLeftSvg } from '../components/shared/CustomIcons';

export default function Custom404() {
	return (
		<div className="min-h-[72vh] flex flex-col items-center justify-center text-center px-6">
			<p className="font-mono text-xs uppercase tracking-[0.22em] text-cobalt-600 dark:text-cobalt-400 mb-3">
				ERR · 404
			</p>
			<h1 className="font-display text-7xl sm:text-9xl font-bold titanium-heading-gradient leading-none mb-5">
				404
			</h1>
			<h2 className="text-xl sm:text-2xl font-semibold text-titanium-900 dark:text-white mb-3">
				Page introuvable / Page not found
			</h2>
			<p className="text-titanium-500 dark:text-titanium-400 max-w-md mb-9 text-sm leading-relaxed">
				Désolé, la ressource que vous recherchez n&apos;existe pas ou a été déplacée.
			</p>
			<Link
				href="/"
				className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white font-mono text-xs font-semibold transition-all shadow-lg shadow-cobalt-600/20"
			>
				<ArrowLeftSvg className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
				<span>Retour à l&apos;accueil</span>
			</Link>
		</div>
	);
}
