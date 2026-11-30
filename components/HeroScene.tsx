"use client";

import { useEffect, useRef, useState } from "react";
import type { Mesh, Material, Vector3, CatmullRomCurve3 } from "three";

/**
 * Hero 3D object: a floating dark "practice board" with glowing lavender traces.
 * Light pulses (new patients) travel along the traces into a glossy crown at the centre,
 * while soft filaments arc around it like a living network.
 */
export default function HeroScene({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      const { RoundedBoxGeometry } = await import("three/addons/geometries/RoundedBoxGeometry.js");
      const { mergeVertices } = await import("three/addons/utils/BufferGeometryUtils.js");
      const { crownGeometry } = await import("@/lib/toothGeometry");
      const el = host.current;
      if (disposed || !el) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMappingExposure = 0.92;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(3, 6, 2);
      scene.add(key);
      const irisLight = new THREE.PointLight(0x9e85f4, 14, 8);
      irisLight.position.set(0, 1.6, 0);
      scene.add(irisLight);

      const IRIS = 0x9e85f4;
      const board = new THREE.Group();
      scene.add(board);

      // ---------- Board ----------
      const slabMat = new THREE.MeshPhysicalMaterial({ color: 0x111115, metalness: 0.55, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 });
      const slab = new THREE.Mesh(new RoundedBoxGeometry(3.6, 0.3, 3.6, 6, 0.14), slabMat);
      board.add(slab);
      const inset = new THREE.Mesh(
        new RoundedBoxGeometry(2.75, 0.04, 2.75, 4, 0.06),
        new THREE.MeshPhysicalMaterial({ color: 0x1a1a22, metalness: 0.3, roughness: 0.2, clearcoat: 1 })
      );
      inset.position.y = 0.16;
      board.add(inset);

      // Edge contact dots (soft LEDs)
      const dotGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.02, 12);
      const dotMat = new THREE.MeshStandardMaterial({ color: 0xbca9f8, emissive: IRIS, emissiveIntensity: 0.9, metalness: 0.4, roughness: 0.3 });
      for (let side = 0; side < 4; side++) {
        for (let i = 0; i < 13; i++) {
          const t = -1.5 + (i / 12) * 3;
          const d = new THREE.Mesh(dotGeo, dotMat);
          const edge = 1.68;
          if (side === 0) d.position.set(t, 0.155, edge);
          if (side === 1) d.position.set(t, 0.155, -edge);
          if (side === 2) d.position.set(edge, 0.155, t);
          if (side === 3) d.position.set(-edge, 0.155, t);
          board.add(d);
        }
      }

      // ---------- Traces with travelling pulses ----------
      const traceMat = new THREE.MeshStandardMaterial({ color: 0x8b6cf0, emissive: IRIS, emissiveIntensity: 0.7, metalness: 0.2, roughness: 0.4 });
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xf1ebff });
      const pulseGeo = new THREE.SphereGeometry(0.035, 12, 12);
      const traces: { curve: CatmullRomCurve3; pulse: Mesh; speed: number; offset: number }[] = [];
      const y = 0.185;
      for (let i = 0; i < 18; i++) {
        const side = i % 4;
        const t = (Math.random() - 0.5) * 2.4;
        const start = side === 0 ? [t, 1.3] : side === 1 ? [t, -1.3] : side === 2 ? [1.3, t] : [-1.3, t];
        const ang = Math.random() * Math.PI * 2;
        const end = [Math.cos(ang) * 0.55, Math.sin(ang) * 0.55];
        // Manhattan-style route: go straight in, then turn toward the centre
        const mid = side < 2 ? [start[0], (start[1] + end[1]) / 2] : [(start[0] + end[0]) / 2, start[1]];
        const mid2 = side < 2 ? [end[0], mid[1]] : [mid[0], end[1]];
        const pts = [start, mid, mid2, end].map(([x, z]) => new THREE.Vector3(x, y, z));
        const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.05);
        board.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.009, 6, false), traceMat));
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        board.add(pulse);
        traces.push({ curve, pulse, speed: 0.12 + Math.random() * 0.14, offset: Math.random() });
      }

      // ---------- Crown at the centre ----------
      const enamel = new THREE.MeshPhysicalMaterial({
        color: 0xf8f6f1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.5, sheenColor: new THREE.Color(0xffffff),
      });
      const crown = new THREE.Mesh(crownGeometry(THREE, mergeVertices), enamel);
      crown.scale.setScalar(1.15);
      crown.position.y = 0.18;
      board.add(crown);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.7, 0.012, 16, 128),
        new THREE.MeshBasicMaterial({ color: 0xbca9f8, transparent: true, opacity: 0.85 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.19;
      board.add(ring);

      // ---------- Data arcs over the crown (with travelling sparks) ----------
      const arcMat = new THREE.MeshStandardMaterial({
        color: 0xbca9f8, emissive: IRIS, emissiveIntensity: 1, transparent: true, opacity: 0.8, roughness: 0.4,
      });
      const sparkGeo = new THREE.SphereGeometry(0.028, 10, 10);
      const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + Math.random() * 0.4;
        const span = 1.9 + Math.random() * 0.9;
        const r0 = 1.05 + Math.random() * 0.25;
        const p0 = new THREE.Vector3(Math.cos(a) * r0, 0.19, Math.sin(a) * r0);
        const p3 = new THREE.Vector3(Math.cos(a + span) * r0, 0.19, Math.sin(a + span) * r0);
        const h = 1.25 + Math.random() * 0.55;
        const mid = p0.clone().add(p3).multiplyScalar(0.5);
        const p1 = p0.clone().lerp(mid, 0.35).setY(h);
        const p2 = p3.clone().lerp(mid, 0.35).setY(h);
        const curve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
        board.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.006, 6, false), arcMat));
        const spark = new THREE.Mesh(sparkGeo, sparkMat);
        board.add(spark);
        traces.push({ curve, pulse: spark, speed: 0.09 + Math.random() * 0.08, offset: Math.random() });
      }

      // Floating particles
      const N = 90;
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 6, Math.random() * 3 - 0.5, (Math.random() - 0.5) * 6], i * 3);
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x9e85f4, size: 0.03, transparent: true, opacity: 0.7, depthWrite: false }));
      scene.add(particles);

      // ---------- Interaction / sizing ----------
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const start = performance.now();
      const tmp: Vector3 = new THREE.Vector3();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = (performance.now() - start) / 1000;
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;

        board.rotation.y = -0.6 + Math.sin(t * 0.15) * 0.35 + mouse.x * 0.25;
        board.rotation.x = mouse.y * 0.06;
        board.position.y = Math.sin(t * 0.8) * 0.06;
        particles.rotation.y = t * 0.03;
        ring.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
        irisLight.intensity = 12 + Math.sin(t * 1.5) * 4;

        for (const tr of traces) {
          const u = (t * tr.speed + tr.offset) % 1;
          tr.curve.getPointAt(u, tmp);
          tr.pulse.position.copy(tmp);
          tr.pulse.scale.setScalar(u > 0.92 ? (1 - u) / 0.08 : 1);
        }

        camera.position.set(0, 4.8, 8.9);
        camera.lookAt(0, 0.45, 0);
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.traverse((o) => {
          const m = o as Mesh;
          m.geometry?.dispose();
          const mat = m.material as Material | Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        env.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className={`relative ${className}`} aria-hidden="true">
      {failed && <div className="absolute inset-0 m-auto h-64 w-64 rounded-full bg-gradient-to-br from-iris-200 to-iris-500 opacity-60 blur-2xl" />}
    </div>
  );
}
