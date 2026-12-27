import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/* Reusable 60fps 3D Tilt + Dynamic Cursor Spotlight Card */
const TiltSpotlight3D = ({
	children,
	className = '',
	maxTilt = 7,
	onClick,
	role,
	tabIndex,
	onKeyDown,
}) => {
	const cardRef = useRef(null);
	const [spot, setSpot] = useState({ x: 0, y: 0, opacity: 0 });

	const rawRotX = useMotionValue(0);
	const rawRotY = useMotionValue(0);
	const rotateX = useSpring(rawRotX, { stiffness: 220, damping: 24, mass: 0.5 });
	const rotateY = useSpring(rawRotY, { stiffness: 220, damping: 24, mass: 0.5 });

	const handleMouseMove = (e) => {
		if (!cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const px = x / rect.width - 0.5;
		const py = y / rect.height - 0.5;

		rawRotY.set(px * maxTilt * 2);
		rawRotX.set(-py * maxTilt * 2);
		setSpot({ x, y, opacity: 1 });
	};

	const handleMouseLeave = () => {
		rawRotX.set(0);
		rawRotY.set(0);
		setSpot((prev) => ({ ...prev, opacity: 0 }));
	};

	return (
		<div style={{ perspective: '1100px' }} className="h-full">
			<motion.div
				ref={cardRef}
				onMouseMove={handleMouseMove}
				onMouseLeave={handleMouseLeave}
				onClick={onClick}
				role={role}
				tabIndex={tabIndex}
				onKeyDown={onKeyDown}
				style={{
					rotateX,
					rotateY,
					transformStyle: 'preserve-3d',
				}}
				className={`relative overflow-hidden rounded-2xl titanium-surface transition-colors duration-300 hover:border-cobalt-500/45 dark:hover:border-cobalt-400/40 ${className}`}
			>
				{/* Dynamic Cursor Radial Spotlight */}
				<div
					className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
					style={{
						opacity: spot.opacity,
						background: `radial-gradient(380px circle at ${spot.x}px ${spot.y}px, rgba(59, 130, 246, 0.16), transparent 65%)`,
					}}
					aria-hidden="true"
				/>

				{/* Content lifted in 3D space */}
				<div
					className="relative z-10 h-full flex flex-col"
					style={{ transform: 'translateZ(12px)' }}
				>
					{children}
				</div>
			</motion.div>
		</div>
	);
};

export default TiltSpotlight3D;
