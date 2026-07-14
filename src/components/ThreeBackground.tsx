"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const isMobile =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Fewer particles on mobile for performance
    const particleCount = isMobile ? 200 : 600;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x334155,
      size: isMobile ? 0.08 : 0.06,
      transparent: true,
      opacity: isMobile ? 0.4 : 0.6,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Skip grid on mobile
    if (!isMobile) {
      const gridMaterial = new THREE.LineBasicMaterial({
        color: 0x0f172a,
        transparent: true,
        opacity: 0.4,
      });

      for (let i = -40; i <= 40; i += 10) {
        const points = [
          new THREE.Vector3(i, -30, -20),
          new THREE.Vector3(i, 30, -20),
        ];
        const gridGeo = new THREE.BufferGeometry().setFromPoints(points);
        scene.add(new THREE.Line(gridGeo, gridMaterial));
      }

      for (let i = -30; i <= 30; i += 10) {
        const points = [
          new THREE.Vector3(-40, i, -20),
          new THREE.Vector3(40, i, -20),
        ];
        const gridGeo = new THREE.BufferGeometry().setFromPoints(points);
        scene.add(new THREE.Line(gridGeo, gridMaterial));
      }
    }

    const ambientLight = new THREE.AmbientLight(0x1e293b, 0.5);
    scene.add(ambientLight);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    // Skip mouse tracking on touch devices
    if (!isMobile) {
      const handleMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("mousemove", handleMouseMove);

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", handleResize);

      let animationId: number;
      const clock = new THREE.Clock();

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        targetX += (mouseX * 0.2 - targetX) * 0.02;
        targetY += (mouseY * 0.15 - targetY) * 0.02;

        particles.rotation.y = targetX * 0.08;
        particles.rotation.x = targetY * 0.04;

        const posArray = particles.geometry.attributes.position
          .array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          posArray[i * 3 + 1] += Math.sin(elapsed * 0.2 + i * 0.01) * 0.002;
        }
        particles.geometry.attributes.position.needsUpdate = true;

        camera.position.x += (targetX * 1.5 - camera.position.x) * 0.01;
        camera.position.y += (-targetY * 1 - camera.position.y) * 0.01;
        camera.lookAt(0, 0, -10);

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("resize", handleResize);
        container.removeChild(renderer.domElement);
        renderer.dispose();
      };
    } else {
      // Mobile: slow auto-rotation only, no mouse tracking
      let animationId: number;
      const clock = new THREE.Clock();

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        particles.rotation.y = elapsed * 0.02;
        particles.rotation.x = Math.sin(elapsed * 0.1) * 0.02;

        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", handleResize);

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", handleResize);
        container.removeChild(renderer.domElement);
        renderer.dispose();
      };
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
