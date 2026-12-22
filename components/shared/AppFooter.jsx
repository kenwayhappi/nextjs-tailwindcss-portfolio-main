import { useLanguage } from '../../contexts/LanguageContext';
import { MonogramMark, ArrowUpRightSvg } from './CustomIcons';

const socialLinks = [
	{ label: 'GitHub', href: 'https://github.com/kenwayhappi' },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/feed/' },
	{ label: 'WhatsApp', href: 'https://wa.me/237673563269' },
];

const AppFooter = () => {
	const { t } = useLanguage();
	const f = t.footer;

	return (
		<footer className="border-t border-titanium-900/10 dark:border-white/[0.08] mt-24 bg-white/60 dark:bg-carbon-900/50 backdrop-blur-xl">
			<div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10">
				<div className="grid md:grid-cols-3 gap-8 items-center">
					<div className="flex items-center gap-3">
						<MonogramMark className="w-8 h-8 text-titanium-900 dark:text-white" />
						<div>
							<p className="font-display text-sm font-bold text-titanium-900 dark:text-white">
								Happi Mathis
							</p>
							<p className="font-mono text-[11px] text-titanium-500 dark:text-titanium-400">
								&copy; {new Date().getFullYear()} — {f.rights}
							</p>
						</div>
					</div>

					<p className="md:text-center font-mono text-[11px] uppercase tracking-[0.16em] text-titanium-500 dark:text-titanium-400">
						DOUALA, CAMEROUN · 04°03&apos;N 09°42&apos;E
					</p>

					<div className="flex items-center md:justify-end gap-5">
						{socialLinks.map((item) => (
							<a
								key={item.label}
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group inline-flex items-center gap-1 font-mono text-xs text-titanium-600 dark:text-titanium-300 hover:text-cobalt-600 dark:hover:text-cobalt-400 transition-colors"
							>
								<span>{item.label}</span>
								<ArrowUpRightSvg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default AppFooter;
