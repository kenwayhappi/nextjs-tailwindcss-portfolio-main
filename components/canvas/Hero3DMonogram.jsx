import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* Interactive Extruded 3D "HM" Brand Emblem with Orbital Rings, Drag-to-Rotate & Scroll-Driven 3D Morph */
const Hero3DMonogram = ({ progressRef }) => {
	const containerRef = useRef(null);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const width = container.clientWidth || 500;
		const height = container.clientHeight || 500;

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
		camera.position.set(0, 0, 11.5);

		const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
		renderer.setSize(width, height);
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
		container.appendChild(renderer.domElement);

		// Studio Lighting (Titanium Silver + Cobalt Rim)
		const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
		scene.add(ambient);

		const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
		keyLight.position.set(6, 8, 9);
		scene.add(keyLight);

		const cobaltRim = new THREE.PointLight(0x3b82f6, 3.2, 30);
		cobaltRim.position.set(-6, -3, 6);
		scene.add(cobaltRim);

		const iceRim = new THREE.PointLight(0x93c5fd, 2.2, 26);
		iceRim.position.set(5, -5, -6);
		scene.add(iceRim);

		// Master Group (tracks scroll glide, scale & 180deg spin)
		const masterGroup = new THREE.Group();
		scene.add(masterGroup);

		// Drag Group (tracks user pointer drag & gentle idle sway)
		const emblemGroup = new THREE.Group();
		masterGroup.add(emblemGroup);

		// Metallic Titanium & Cobalt Materials
		const titaniumMat = new THREE.MeshStandardMaterial({
			color: 0xe2e8f0,
			metalness: 0.78,
			roughness: 0.22,
		});

		const cobaltMat = new THREE.MeshStandardMaterial({
			color: 0x3b82f6,
			emissive: 0x1d4ed8,
			emissiveIntensity: 0.38,
			metalness: 0.65,
			roughness: 0.24,
		});

		const extrudeOpts = {
			depth: 0.68,
			bevelEnabled: true,
			bevelThickness: 0.1,
			bevelSize: 0.08,
			bevelSegments: 3,
		};

		// Helper to create an extruded 3D bar
		const makeBar = (w, h, x, y, mat, rotZ = 0) => {
			const shape = new THREE.Shape();
			shape.moveTo(-w / 2, -h / 2);
			shape.lineTo(w / 2, -h / 2);
			shape.lineTo(w / 2, h / 2);
			shape.lineTo(-w / 2, h / 2);
			shape.closePath();

			const geo = new THREE.ExtrudeGeometry(shape, extrudeOpts);
			geo.center();
			const mesh = new THREE.Mesh(geo, mat);
			mesh.position.set(x, y, 0);
			mesh.rotation.z = rotZ;
			return mesh;
		};

		// Sculpted 3D "H" (Left — Brushed Titanium)
		const hGroup = new THREE.Group();
		hGroup.add(makeBar(0.46, 2.75, -1.75, 0, titaniumMat));
		hGroup.add(makeBar(0.46, 2.75, -0.45, 0, titaniumMat));
		hGroup.add(makeBar(1.35, 0.42, -1.1, 0, titaniumMat));
		emblemGroup.add(hGroup);

		// Sculpted 3D "M" (Right — Precision Cobalt)
		const mGroup = new THREE.Group();
		mGroup.add(makeBar(0.44, 2.75, 0.45, 0, cobaltMat));
		mGroup.add(makeBar(0.44, 2.75, 2.05, 0, cobaltMat));
		mGroup.add(makeBar(0.42, 1.65, 0.9, 0.45, cobaltMat, 0.56));
		mGroup.add(makeBar(0.42, 1.65, 1.6, 0.45, cobaltMat, -0.56));
		emblemGroup.add(mGroup);

		// Sleek Beveled Outer Architectural Octagonal Frame
		const frameRingGeo = new THREE.TorusGeometry(3.25, 0.045, 16, 64);
		const frameRingMat = new THREE.MeshStandardMaterial({
			color: 0x60a5fa,
			emissive: 0x2563eb,
			emissiveIntensity: 0.45,
			metalness: 0.7,
			roughness: 0.2,
			transparent: true,
			opacity: 0.65,
		});
		const ring1 = new THREE.Mesh(frameRingGeo, frameRingMat);
		ring1.rotation.x = 0.55;
		ring1.rotation.y = -0.35;
		masterGroup.add(ring1);

		const ring2Geo = new THREE.TorusGeometry(3.85, 0.025, 12, 64);
		const ring2Mat = new THREE.MeshBasicMaterial({
			color: 0x94a3b8,
			transparent: true,
			opacity: 0.25,
		});
		const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
		ring2.rotation.x = -0.7;
		ring2.rotation.y = 0.4;
		masterGroup.add(ring2);

		// Orbiting Cobalt Light Particles
		const particleCount = 42;
		const pPositions = new Float32Array(particleCount * 3);
		for (let i = 0; i < particleCount; i++) {
			const angle = (i / particleCount) * Math.PI * 2;
			const r = 3.2 + (i % 5) * 0.35;
			pPositions[i * 3] = Math.cos(angle) * r;
			pPositions[i * 3 + 1] = ((i % 7) - 3) * 0.65;
			pPositions[i * 3 + 2] = Math.sin(angle) * r;
		}
		const pGeo = new THREE.BufferGeometry();
		pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
		const pMat = new THREE.PointsMaterial({
			color: 0x60a5fa,
			size: 0.1,
			transparent: true,
			opacity: 0.8,
		});
		const particles = new THREE.Points(pGeo, pMat);
		masterGroup.add(particles);

		// Pointer Drag Interaction
		const drag = { active: false, lastX: 0, lastY: 0, rotX: 0.12, rotY: -0.25, targetX: 0.12, targetY: -0.25 };

		const onPointerDown = (e) => {
			drag.active = true;
			drag.lastX = e.clientX;
			drag.lastY = e.clientY;
		};
		const onPointerMove = (e) => {
			if (!drag.active) return;
			const dx = e.clientX - drag.lastX;
			const dy = e.clientY - drag.lastY;
			drag.lastX = e.clientX;
			drag.lastY = e.clientY;
			drag.targetY += dx * 0.012;
			drag.targetX = Math.max(-0.9, Math.min(0.9, drag.targetX + dy * 0.01));
		};
		const onPointerUp = () => {
			drag.active = false;
		};

		container.addEventListener('pointerdown', onPointerDown);
		window.addEventListener('pointermove', onPointerMove);
		window.addEventListener('pointerup', onPointerUp);

		const handleResize = () => {
			if (!container) return;
			const w = container.clientWidth || 500;
			const h = container.clientHeight || 500;
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h);
		};
		window.addEventListener('resize', handleResize);

		let animId;
		const clock = new THREE.Clock();
		let smoothProgress = 0;

		const animate = () => {
			animId = requestAnimationFrame(animate);
			const t = clock.getElapsedTime();
			const targetProgress = progressRef?.current ?? 0;
			smoothProgress += (targetProgress - smoothProgress) * 0.08;

			// Smooth drag lerp
			drag.rotX += (drag.targetX - drag.rotX) * 0.08;
			drag.rotY += (drag.targetY - drag.rotY) * 0.08;

			// Scroll-driven 3D rotation (~195deg spin + subtle tilt) & scale up
			const scrollSpinY = smoothProgress * Math.PI * 1.15;
			const scrollTiltX = Math.sin(smoothProgress * Math.PI) * 0.25;
			const scrollScale = 1 + smoothProgress * 0.38;

			masterGroup.scale.setScalar(scrollScale);
			emblemGroup.rotation.y = drag.rotY + scrollSpinY + Math.sin(t * 0.6) * 0.12;
			emblemGroup.rotation.x = drag.rotX + scrollTiltX + Math.cos(t * 0.5) * 0.06;
			emblemGroup.position.y = Math.sin(t * 1.1) * 0.14;

			ring1.rotation.z = t * 0.22 + smoothProgress * 1.2;
			ring2.rotation.z = -t * 0.16 - smoothProgress * 0.8;
			particles.rotation.y = t * 0.18 + smoothProgress * 1.5;

			renderer.render(scene, camera);
		};

		animate();

		return () => {
			cancelAnimationFrame(animId);
			container.removeEventListener('pointerdown', onPointerDown);
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointerup', onPointerUp);
			window.removeEventListener('resize', handleResize);
			if (container && renderer.domElement) {
				container.removeChild(renderer.domElement);
			}
			renderer.dispose();
		};
	}, [progressRef]);

	return (
		<div
			ref={containerRef}
			className="w-full h-full cursor-grab active:cursor-grabbing select-none"
			aria-label="Monogramme 3D interactif Happi Mathis"
		/>
	);
};

export default Hero3DMonogram;
