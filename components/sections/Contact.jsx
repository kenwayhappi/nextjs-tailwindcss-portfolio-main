import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import SpotlightCard from '../shared/SpotlightCard';
import { ArrowUpRightSvg, ArrowRightSvg } from '../shared/CustomIcons';

const easeExpo = [0.22, 1, 0.36, 1];

const contactChannels = [
	{
		key: 'whatsapp',
		num: '01',
		label: 'WhatsApp Direct',
		value: '(+237) 673-56-32-69',
		href: 'https://wa.me/237673563269',
	},
	{
		key: 'phone',
		num: '02',
		label: 'Téléphone & SMS',
		value: '(+237) 697-48-60-59',
		href: 'tel:+237697486059',
	},
	{
		key: 'email',
		num: '03',
		label: 'Email Professionnel',
		value: 'kenwayhappi@gmail.com',
		href: 'mailto:kenwayhappi@gmail.com',
	},
	{
		key: 'location',
		num: '04',
		label: 'Localisation',
		value: 'Douala, Cameroun',
		href: null,
	},
];

const Contact = () => {
	const { lang, t } = useLanguage();
	const c = t.contact;

	const [formData, setFormData] = useState({ name: '', email: '', message: '' });
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		const { name, email, message } = formData;
		const waNumber = '237673563269';
		const waText = c.waMessage(name, email, message);
		window.open(
			'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(waText),
			'_blank',
			'noopener,noreferrer'
		);
		setTimeout(() => setIsSubmitting(false), 1500);
	};

	const fieldClass =
		'w-full px-4 py-3.5 rounded-xl bg-titanium-50 dark:bg-carbon-950/80 border border-titanium-900/10 dark:border-white/10 focus:border-cobalt-500 focus:ring-2 focus:ring-cobalt-500/20 outline-none text-titanium-900 dark:text-white text-sm transition-all placeholder:text-titanium-400 dark:placeholder:text-titanium-500';

	return (
		<section id="contact" className="scroll-mt-24 py-8 pb-20">
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: '-80px' }}
				transition={{ duration: 0.65, ease: easeExpo }}
				className="mb-12"
			>
				<p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-600 dark:text-cobalt-400 mb-2">
					04 · {lang === 'fr' ? 'Démarrer un Projet' : 'Start a Project'}
				</p>
				<h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-titanium-900 dark:text-white">
					{c.title} <span className="cobalt-text-gradient">{c.titleHighlight}</span>
				</h2>
			</motion.div>

			<div className="grid lg:grid-cols-12 gap-8">
				{/* Left — Direct Contact Channels */}
				<div className="lg:col-span-5 flex flex-col justify-between gap-6">
					<div className="space-y-4">
						<p className="text-titanium-600 dark:text-titanium-400 text-base leading-relaxed">
							{c.description}
						</p>

						<div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
							{contactChannels.map((item) => {
								const content = (
									<SpotlightCard className="p-4 group">
										<div className="flex items-center justify-between gap-3">
											<div className="min-w-0">
												<p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt-600 dark:text-cobalt-400 mb-0.5">
													{item.num} · {item.label}
												</p>
												<p className="text-sm font-semibold text-titanium-900 dark:text-white truncate">
													{item.value}
												</p>
											</div>
											{item.href && (
												<ArrowUpRightSvg className="w-4 h-4 text-titanium-400 group-hover:text-cobalt-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
											)}
										</div>
									</SpotlightCard>
								);

								return item.href ? (
									<a
										key={item.key}
										href={item.href}
										target={item.href.startsWith('http') ? '_blank' : undefined}
										rel="noopener noreferrer"
										className="block"
									>
										{content}
									</a>
								) : (
									<div key={item.key}>{content}</div>
								);
							})}
						</div>
					</div>

					<a
						href="https://wa.me/237673563269"
						target="_blank"
						rel="noopener noreferrer"
						className="group inline-flex items-center justify-between px-6 py-4 rounded-xl bg-liveGreen/10 hover:bg-liveGreen/20 border border-liveGreen/30 text-liveGreen font-semibold text-sm transition-all"
					>
						<span>{c.whatsappDirect}</span>
						<ArrowUpRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
					</a>
				</div>

				{/* Right — Precision Form */}
				<div className="lg:col-span-7">
					<SpotlightCard className="p-7 sm:p-9">
						<div className="flex items-center justify-between mb-6 pb-4 border-b border-titanium-900/10 dark:border-white/[0.08]">
							<h3 className="font-display text-lg font-bold text-titanium-900 dark:text-white">
								{c.formTitle}
							</h3>
							<span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cobalt-600 dark:text-cobalt-400">
								WHATSAPP DIRECT
							</span>
						</div>

						<form onSubmit={handleSubmit} className="space-y-5">
							<div>
								<label
									htmlFor="name"
									className="block font-mono text-xs text-titanium-600 dark:text-titanium-300 font-medium mb-2"
								>
									{c.nameLabel}
								</label>
								<input
									type="text"
									id="name"
									name="name"
									required
									value={formData.name}
									onChange={handleChange}
									placeholder={c.namePlaceholder}
									className={fieldClass}
								/>
							</div>

							<div>
								<label
									htmlFor="email"
									className="block font-mono text-xs text-titanium-600 dark:text-titanium-300 font-medium mb-2"
								>
									{c.emailLabel}
								</label>
								<input
									type="email"
									id="email"
									name="email"
									required
									value={formData.email}
									onChange={handleChange}
									placeholder={c.emailPlaceholder}
									className={fieldClass}
								/>
							</div>

							<div>
								<label
									htmlFor="message"
									className="block font-mono text-xs text-titanium-600 dark:text-titanium-300 font-medium mb-2"
								>
									{c.messageLabel}
								</label>
								<textarea
									id="message"
									name="message"
									rows="4"
									required
									value={formData.message}
									onChange={handleChange}
									placeholder={c.messagePlaceholder}
									className={`${fieldClass} resize-none`}
								/>
							</div>

							<button
								type="submit"
								disabled={isSubmitting}
								className="group w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-cobalt-600/25 hover:-translate-y-0.5"
							>
								<span>{isSubmitting ? c.sendingBtn : c.sendBtn}</span>
								<ArrowRightSvg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
							</button>
						</form>
					</SpotlightCard>
				</div>
			</div>
		</section>
	);
};

export default Contact;
