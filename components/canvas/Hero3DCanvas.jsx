import { useEffect, useRef } from 'react';

/* Linear / Apple Pro Carbon & Cobalt Titanium Interactive Perspective Horizon Canvas */
const Hero3DCanvas = () => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let width = 0;
		let height = 0;
		let animationId;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

		const resize = () => {
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};

		resize();
		window.addEventListener('resize', resize);

		const onMouseMove = (e) => {
			mouse.tx = e.clientX / (window.innerWidth || 1);
			mouse.ty = e.clientY / (window.innerHeight || 1);
		};
		window.addEventListener('mousemove', onMouseMove, { passive: true });

		// Floating titanium starfield / precision nodes
		const nodes = Array.from({ length: 46 }, (_, i) => ({
			x: ((i * 73) % 100) / 100,
			y: ((i * 41) % 100) / 100,
			depth: 0.3 + ((i * 19) % 70) / 100,
			size: 1 + (i % 2) * 0.7,
		}));

		let t = 0;

		const draw = () => {
			const isDark = document.documentElement.classList.contains('dark');
			ctx.clearRect(0, 0, width, height);

			if (!reducedMotion) t += 0.006;
			mouse.x += (mouse.tx - mouse.x) * 0.04;
			mouse.y += (mouse.ty - mouse.y) * 0.04;

			// Top precision cobalt stage light (subtle, Apple Pro keynote feel)
			const gx = width * (0.5 + (mouse.x - 0.5) * 0.18);
			const gy = height * 0.12;
			const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(width, height) * 0.62);
			if (isDark) {
				grad.addColorStop(0, 'rgba(59, 130, 246, 0.16)');
				grad.addColorStop(0.45, 'rgba(37, 99, 235, 0.05)');
				grad.addColorStop(1, 'rgba(5, 7, 11, 0)');
			} else {
				grad.addColorStop(0, 'rgba(37, 99, 235, 0.09)');
				grad.addColorStop(0.5, 'rgba(59, 130, 246, 0.03)');
				grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
			}
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, width, height);

			// Precision subtle architectural grid
			const grid = 64;
			const shiftX = (mouse.x - 0.5) * -14;
			const shiftY = (mouse.y - 0.5) * -10;
			ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.035)' : 'rgba(15, 23, 42, 0.045)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			for (let x = (shiftX % grid); x < width; x += grid) {
				ctx.moveTo(x, 0);
				ctx.lineTo(x, height);
			}
			for (let y = (shiftY % grid); y < height; y += grid) {
				ctx.moveTo(0, y);
				ctx.lineTo(width, y);
			}
			ctx.stroke();

			// Kinetic titanium orbital arcs
			const cx = width * 0.76 + (mouse.x - 0.5) * 28;
			const cy = height * 0.45 + (mouse.y - 0.5) * 20;
			const baseR = Math.min(width, height) * 0.36;

			ctx.save();
			ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, 0.18)' : 'rgba(37, 99, 235, 0.16)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.arc(cx, cy, baseR, t * 0.4, t * 0.4 + Math.PI * 1.25);
			ctx.stroke();

			ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.09)' : 'rgba(15, 23, 42, 0.08)';
			ctx.beginPath();
			ctx.arc(cx, cy, baseR * 0.72, -t * 0.3, -t * 0.3 + Math.PI * 1.45);
			ctx.stroke();
			ctx.restore();

			// Precision depth nodes + subtle cobalt connections near cursor
			const pointerPx = mouse.x * width;
			const pointerPy = mouse.y * height;

			for (let i = 0; i < nodes.length; i++) {
				const n = nodes[i];
				const px = (n.x * width + (mouse.x - 0.5) * 35 * n.depth + width) % width;
				const py = (n.y * height + Math.sin(t + i) * 6 * n.depth + (mouse.y - 0.5) * 25 * n.depth + height) % height;
				const dist = Math.hypot(pointerPx - px, pointerPy - py);
				const boost = dist < 200 ? 1 - dist / 200 : 0;

				ctx.fillStyle = boost > 0.05
					? `rgba(96, 165, 250, ${0.35 + boost * 0.65})`
					: isDark
					? `rgba(226, 232, 240, ${0.14 + n.depth * 0.22})`
					: `rgba(15, 23, 42, ${0.12 + n.depth * 0.18})`;
				ctx.beginPath();
				ctx.arc(px, py, n.size + boost * 1.2, 0, Math.PI * 2);
				ctx.fill();

				if (boost > 0.2) {
					ctx.strokeStyle = `rgba(59, 130, 246, ${boost * 0.28})`;
					ctx.lineWidth = 1;
					ctx.beginPath();
					ctx.moveTo(px, py);
					ctx.lineTo(pointerPx, pointerPy);
					ctx.stroke();
				}
			}

			animationId = requestAnimationFrame(draw);
		};

		draw();

		return () => {
			cancelAnimationFrame(animationId);
			window.removeEventListener('resize', resize);
			window.removeEventListener('mousemove', onMouseMove);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			className="absolute inset-0 w-full h-full pointer-events-none z-0"
			aria-hidden="true"
		/>
	);
};

export default Hero3DCanvas;
