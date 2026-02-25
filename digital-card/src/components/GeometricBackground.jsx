import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function GeometricBackground() {
  const containerRef = useRef();
  const mouse = useRef({ x: 0, y: 0, active: 0 });
  const scrollY = useRef(0);
  const clickWave = useRef({ time: 0, center: new THREE.Vector3() });

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    scene.background = new THREE.Color(0x071325);

    const particleCount = prefersReducedMotion ? 40 : 150;
    const particles = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const velocityArray = new Float32Array(particleCount * 3);
    const originalPos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
        const val = (Math.random() - 0.5) * 15;
        posArray[i] = val;
        originalPos[i] = val;
        velocityArray[i] = (Math.random() - 0.5) * 0.003;
    }

    particles.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

    // Custom shader for glowing nodes
    const nodeMaterial = new THREE.PointsMaterial({
        size: 0.14,
        color: 0xD4AF37,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        map: new THREE.TextureLoader().load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/sprites/circle.png'),
        depthWrite: false
    });

    const particleMesh = new THREE.Points(particles, nodeMaterial);
    scene.add(particleMesh);

    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xD4AF37,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const linesGeometry = new THREE.BufferGeometry();
    const lineMesh = new THREE.LineSegments(linesGeometry, lineMaterial);
    scene.add(lineMesh);

    const group = new THREE.Group();
    scene.add(group);

    const createPremiumWireframe = (size, detail, opacity, position) => {
        const geo = new THREE.IcosahedronGeometry(size, detail);
        const edges = new THREE.EdgesGeometry(geo);
        const mat = new THREE.LineBasicMaterial({ 
            color: 0xD4AF37, 
            transparent: true, 
            opacity: opacity,
            blending: THREE.AdditiveBlending
        });
        const mesh = new THREE.LineSegments(edges, mat);
        mesh.position.set(...position);
        return mesh;
    };

    const poly1 = createPremiumWireframe(3, 1, 0.08, [5, 2, -5]);
    const poly2 = createPremiumWireframe(2.2, 0, 0.06, [-5, -4, -8]);
    group.add(poly1, poly2);

    camera.position.z = 8;

    const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const updateMouse = (x, y) => {
        const vector = new THREE.Vector3(
          (x / window.innerWidth) * 2 - 1,
          -(y / window.innerHeight) * 2 + 1,
          0.5
        );
        vector.unproject(camera);
        const dir = vector.sub(camera.position).normalize();
        const distance = -camera.position.z / dir.z;
        const pos = camera.position.clone().add(dir.multiplyScalar(distance));
        mouse.current.x = pos.x;
        mouse.current.y = pos.y;
        mouse.current.active = 1;
    };

    const onMouseMove = (e) => updateMouse(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches.length > 0) {
        updateMouse(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const triggerPulse = () => {
      clickWave.current.time = Date.now();
      clickWave.current.center.set(mouse.current.x, mouse.current.y, 0);
    };

    const onMouseDown = () => triggerPulse();
    const onTouchStart = (e) => {
      if (e.touches.length > 0) {
        updateMouse(e.touches[0].clientX, e.touches[0].clientY);
        triggerPulse();
      }
    };

    const onScroll = () => {
        scrollY.current = window.scrollY;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("scroll", onScroll);

    let frameId;
    const animate = () => {
        frameId = requestAnimationFrame(animate);

        const positions = particles.attributes.position.array;
        const linePositions = [];
        const lineColors = [];
        const pulseElapsed = Date.now() - clickWave.current.time;
        const waveProgress = Math.min(pulseElapsed / 600, 1);
        const waveRadius = waveProgress * 15;
        const waveOpacity = 1 - waveProgress;

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Slow elegant motion
            if (!prefersReducedMotion) {
                positions[i3] += velocityArray[i3];
                positions[i3+1] += velocityArray[i3+1];
                positions[i3+2] += velocityArray[i3+2];
                
                // Keep within bounds
                if (Math.abs(positions[i3]) > 10) velocityArray[i3] *= -1;
                if (Math.abs(positions[i3+1]) > 8) velocityArray[i3+1] *= -1;
                if (Math.abs(positions[i3+2]) > 5) velocityArray[i3+2] *= -1;
            }

            // Mouse interaction
            const dx = positions[i3] - mouse.current.x;
            const dy = positions[i3+1] - mouse.current.y;
            const dz = positions[i3+2];
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            
            if (dist < 3 && mouse.current.active) {
                const force = (3 - dist) / 3;
                positions[i3] += dx * force * 0.02;
                positions[i3+1] += dy * force * 0.02;
            }

            // Pulse wave effect
            const px = positions[i3] - clickWave.current.center.x;
            const py = positions[i3+1] - clickWave.current.center.y;
            const pdist = Math.sqrt(px*px + py*py);
            if (Math.abs(pdist - waveRadius) < 1.5 && waveProgress < 1) {
              const pforce = (1 - Math.abs(pdist - waveRadius) / 1.5) * waveOpacity;
              positions[i3] += px / pdist * pforce * 0.1;
              positions[i3+1] += py / pdist * pforce * 0.1;
            }

            // Render lines
            for (let j = i + 1; j < particleCount; j++) {
                const j3 = j * 3;
                const dxL = positions[i3] - positions[j3];
                const dyL = positions[i3+1] - positions[j3+1];
                const dzL = positions[i3+2] - positions[j3+2];
                const distL = Math.sqrt(dxL*dxL + dyL*dyL + dzL*dzL);

                if (distL < 3.5) {
                    linePositions.push(positions[i3], positions[i3+1], positions[i3+2]);
                    linePositions.push(positions[j3], positions[j3+1], positions[j3+2]);
                    
                    // Interaction glow for lines
                    const mouseDist1 = Math.sqrt(
                      Math.pow(positions[i3] - mouse.current.x, 2) + 
                      Math.pow(positions[i3+1] - mouse.current.y, 2)
                    );
                    const mouseDist2 = Math.sqrt(
                      Math.pow(positions[j3] - mouse.current.x, 2) + 
                      Math.pow(positions[j3+1] - mouse.current.y, 2)
                    );
                    
                    const glow = Math.max(0, 1 - Math.min(mouseDist1, mouseDist2) / 3);
                    const opacity = 0.05 + glow * 0.3;
                    lineColors.push(0.83, 0.69, 0.22, opacity); // D4AF37
                    lineColors.push(0.83, 0.69, 0.22, opacity);
                }
            }
        }

        particles.attributes.position.needsUpdate = true;
        linesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
        
        // Update line material opacity dynamically is hard with LineSegments unless we use shaders or vertex colors
        // For efficiency, we update the whole buffer
        
        group.position.y = scrollY.current * 0.001;
        group.rotation.y += 0.0005;
        group.rotation.x += 0.0003;
        
        scene.rotation.y = THREE.MathUtils.lerp(scene.rotation.y, (mouse.current.x / 10) * 0.05, 0.05);
        scene.rotation.x = THREE.MathUtils.lerp(scene.rotation.x, (-mouse.current.y / 10) * 0.05, 0.05);

        renderer.render(scene, camera);
    };

    animate();

    return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("scroll", onScroll);
        containerRef.current?.removeChild(renderer.domElement);
        renderer.dispose();
    };
  }, []);

  return (
    <div 
        ref={containerRef} 
        className="fixed inset-0 z-0" 
        style={{ background: "#071325" }}
        aria-hidden="true"
    />
  );
}
