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

    const particleCount = prefersReducedMotion ? 40 : 120;
    const particles = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const sizeArray = new Float32Array(particleCount);
    const alphaArray = new Float32Array(particleCount);
    const velocityArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        posArray[i3] = (Math.random() - 0.5) * 25;
        posArray[i3 + 1] = (Math.random() - 0.5) * 20;
        posArray[i3 + 2] = (Math.random() - 0.5) * 10;
        
        sizeArray[i] = 0.08 + Math.random() * 0.25;
        alphaArray[i] = 0.1 + Math.random() * 0.5;
        
        velocityArray[i3] = (Math.random() - 0.5) * 0.002;
        velocityArray[i3 + 1] = (Math.random() - 0.5) * 0.002;
        velocityArray[i3 + 2] = (Math.random() - 0.5) * 0.002;
    }

    particles.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    particles.setAttribute("size", new THREE.BufferAttribute(sizeArray, 1));
    particles.setAttribute("alpha", new THREE.BufferAttribute(alphaArray, 1));

    // Custom shader for varying size and opacity
    const nodeMaterial = new THREE.ShaderMaterial({
        uniforms: {
            color: { value: new THREE.Color(0xD4AF37) },
            pointTexture: { value: new THREE.TextureLoader().load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/sprites/circle.png') }
        },
        vertexShader: `
            attribute float size;
            attribute float alpha;
            varying float vAlpha;
            void main() {
                vAlpha = alpha;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = size * (300.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            uniform vec3 color;
            uniform sampler2D pointTexture;
            varying float vAlpha;
            void main() {
                gl_FragColor = vec4(color, vAlpha);
                gl_FragColor = gl_FragColor * texture2D(pointTexture, gl_PointCoord);
            }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particleMesh = new THREE.Points(particles, nodeMaterial);
    scene.add(particleMesh);

    camera.position.z = 10;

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
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Slow elegant motion
            if (!prefersReducedMotion) {
                positions[i3] += velocityArray[i3];
                positions[i3+1] += velocityArray[i3+1];
                positions[i3+2] += velocityArray[i3+2];
                
                // Smooth boundary wrapping
                if (Math.abs(positions[i3]) > 15) velocityArray[i3] *= -1;
                if (Math.abs(positions[i3+1]) > 12) velocityArray[i3+1] *= -1;
                if (Math.abs(positions[i3+2]) > 8) velocityArray[i3+2] *= -1;
            }

            // Subtle Mouse interaction
            const dx = positions[i3] - mouse.current.x;
            const dy = positions[i3+1] - mouse.current.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            if (dist < 4 && mouse.current.active) {
                const force = (4 - dist) / 4;
                positions[i3] += dx * force * 0.01;
                positions[i3+1] += dy * force * 0.01;
            }
        }

        particles.attributes.position.needsUpdate = true;
        
        scene.rotation.y = THREE.MathUtils.lerp(scene.rotation.y, (mouse.current.x / 15) * 0.03, 0.05);
        scene.rotation.x = THREE.MathUtils.lerp(scene.rotation.x, (-mouse.current.y / 15) * 0.03, 0.05);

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
