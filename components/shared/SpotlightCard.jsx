import { useRef, useState } from 'react';

/* Linear / Apple Pro style mouse-tracking spotlight card */
const SpotlightCard = ({
	children,
	className = '',
	onClick,
	role,
	tabIndex,
	onKeyDown,
}) => {
	const cardRef = useRef(null);
	const [coords, setCoords] = useState({ x: 0, y: 0, opacity: 0 });

	const handleMouseMove = (e) => {
		if (!cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		setCoords({
			x: e.clientX - rect.left,
			y: e.clientY - rect.top,
			opacity: 1,
		});
	};

	const handleMouseLeave = () => {
		setCoords((prev) => ({ ...prev, opacity: 0 }));
	};

	return (
		<div
			ref={cardRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			onClick={onClick}
			role={role}
			tabIndex={tabIndex}
			onKeyDown={onKeyDown}
			className={`relative overflow-hidden rounded-2xl titanium-surface transition-all duration-300 hover:border-cobalt-500/40 dark:hover:border-cobalt-400/35 ${className}`}
		>
			{/* Dynamic cursor spotlight */}
			<div
				className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
				style={{
					opacity: coords.opacity,
					background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(59, 130, 246, 0.14), transparent 65%)`,
				}}
				aria-hidden="true"
			/>
			<div className="relative z-10 h-full flex flex-col">{children}</div>
		</div>
	);
};

export default SpotlightCard;
