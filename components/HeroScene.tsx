"use client";

import { useEffect, useRef, useState } from "react";
import type { Material, Mesh, Object3D } from "three";

/**
 * Hero 3D object: a pearlescent molar (crown + two roots) floating in space,
 * circled by thin orbit rings. Each ring carries a node labelled with a service,
 * the system that keeps a practice growing.
 */
const LABELS = [
  { text: "Dental SEO", ring: 0, offset: 0.0 },
  { text: "Google Ads", ring: 1, offset: 0.35 },
  { text: "★★★★★ Reviews", ring: 2, offset: 0.62 },
  { text: "AI patient chat", ring: 0, offset: 0.5 },
  { text: "Websites", ring: 1, offset: 0.85 },
];

export default function HeroScene({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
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
      renderer.toneMappingExposure = 1.0;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.display = "block";
      el.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0.6, 9.2);
      camera.lookAt(0, 0, 0);

      const key = new THREE.DirectionalLight(0xffffff, 1.3);
      key.position.set(2, 4, 5);
      scene.add(key);
      const rim = new THREE.PointLight(0x8b6cf0, 30, 10);
      rim.position.set(-2.5, 1.5, -2);
      scene.add(rim);
      const rim2 = new THREE.PointLight(0xe3a6f2, 16, 10);
      rim2.position.set(2.8, -1.5, -1.5);
      scene.add(rim2);

      // ---------- Pearlescent molar ----------
      const pearl = new THREE.MeshPhysicalMaterial({
        color: 0xf6f3ff,
        roughness: 0.16,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        iridescence: 0.8,
        iridescenceIOR: 1.35,
        iridescenceThicknessRange: [180, 520],
        sheen: 0.9,
        sheenColor: new THREE.Color(0xd9cefb),
      });

      const tooth = new THREE.Group();
      const crown = new THREE.Mesh(crownGeometry(THREE, mergeVertices, 0.9), pearl);
      tooth.add(crown);
      // Two tapered roots, slightly splayed
      const rootGeo = new THREE.LatheGeometry(
        [[0, -1.25], [0.05, -1.22], [0.11, -1.0], [0.17, -0.55], [0.22, -0.15], [0.25, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)),
        48
      );
      for (const side of [-1, 1]) {
        const r = new THREE.Mesh(rootGeo, pearl);
        r.position.set(side * 0.21, 0.05, 0);
        r.rotation.z = side * 0.16;
        tooth.add(r);
      }
      tooth.scale.setScalar(1.55);
      tooth.position.y = 0.25;
      scene.add(tooth);

      // Soft glow disc behind the tooth
      const glowTex = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const g = c.getContext("2d")!;
        const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        grd.addColorStop(0, "rgba(158,133,244,0.55)");
        grd.addColorStop(0.5, "rgba(188,169,248,0.18)");
        grd.addColorStop(1, "rgba(188,169,248,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 256, 256);
        return new THREE.CanvasTexture(c);
      })();
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, depthWrite: false, transparent: true }));
      glow.scale.set(6, 6, 1);
      glow.position.set(0, 0.1, -1.5);
      scene.add(glow);

      // ---------- Orbit rings with service nodes ----------
      const rings = [
        { r: 1.75, tilt: [1.2, 0.0, 0.25], speed: 0.16 },
        { r: 2.1, tilt: [1.3, 0.0, -0.45], speed: -0.11 },
        { r: 2.45, tilt: [0.95, 0.0, 0.6], speed: 0.08 },
      ].map((cfg) => {
        const pivot = new THREE.Group();
        pivot.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
        const line = new THREE.Mesh(
          new THREE.TorusGeometry(cfg.r, 0.006, 8, 220),
          new THREE.MeshBasicMaterial({ color: 0x8b6cf0, transparent: true, opacity: 0.35 })
        );
        pivot.add(line);
        scene.add(pivot);
        return { ...cfg, pivot };
      });

      const nodeGeo = new THREE.SphereGeometry(1, 20, 20);
      const nodeMat = new THREE.MeshPhysicalMaterial({ color: 0x8b6cf0, emissive: 0x8b6cf0, emissiveIntensity: 0.5, roughness: 0.2, clearcoat: 1 });
      const nodes: { obj: Object3D; ring: number; offset: number }[] = LABELS.map((l) => {
        const m = new THREE.Mesh(nodeGeo, nodeMat);
        m.scale.setScalar(0.06);
        rings[l.ring].pivot.add(m);
        return { obj: m, ring: l.ring, offset: l.offset };
      });
      // Small unlabelled sparks for texture
      const sparkMat = new THREE.MeshBasicMaterial({ color: 0xbca9f8 });
      const sparks = Array.from({ length: 9 }, (_, i) => {
        const m = new THREE.Mesh(nodeGeo, sparkMat);
        m.scale.setScalar(0.025);
        rings[i % 3].pivot.add(m);
        return { obj: m, ring: i % 3, offset: Math.random() };
      });

      // Floating particles
      const N = 70;
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 7, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4], i * 3);
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x9e85f4, size: 0.03, transparent: true, opacity: 0.6, depthWrite: false }));
      scene.add(particles);

      // ---------- Interaction & sizing ----------
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let w = 1, h = 1;
      const resize = () => {
        w = el.clientWidth;
        h = el.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        // keep the whole orbit system in frame on narrow screens
        camera.position.z = w / h < 0.9 ? 12 : 9.2;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const v = new THREE.Vector3();
      const toothWorld = new THREE.Vector3(0, 0.25, 0);
      const start = performance.now();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = (performance.now() - start) / 1000;
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;

        tooth.rotation.y = t * 0.35 + mouse.x * 0.4;
        tooth.rotation.x = Math.sin(t * 0.5) * 0.08 + mouse.y * 0.15;
        tooth.rotation.z = Math.sin(t * 0.35) * 0.06;
        tooth.position.y = 0.25 + Math.sin(t * 0.9) * 0.08;
        particles.rotation.y = t * 0.03;

        const place = (n: { obj: Object3D; ring: number; offset: number }) => {
          const ring = rings[n.ring];
          const a = (n.offset + t * ring.speed) * Math.PI * 2;
          n.obj.position.set(Math.cos(a) * ring.r, Math.sin(a) * ring.r, 0);
        };
        nodes.forEach(place);
        sparks.forEach(place);
        rings.forEach((r, i) => (r.pivot.rotation.y = mouse.x * 0.15 * (i + 1) * 0.5));

        renderer.render(scene, camera);

        // Project labels onto the HTML overlay
        const camDistTooth = camera.position.distanceTo(toothWorld);
        nodes.forEach((n, i) => {
          const label = labelRefs.current[i];
          if (!label) return;
          n.obj.getWorldPosition(v);
          const behind = camera.position.distanceTo(v) > camDistTooth;
          v.project(camera);
          const x = (v.x * 0.5 + 0.5) * w;
          const y = (-v.y * 0.5 + 0.5) * h;
          const lx = Math.max(6, Math.min(x + 14, w - label.offsetWidth - 6));
          const ly = Math.max(6, Math.min(y - 14, h - label.offsetHeight - 6));
          label.style.transform = `translate(${lx}px, ${ly}px) scale(${behind ? 0.9 : 1})`;
          label.style.opacity = behind ? "0.35" : "1";
          label.style.zIndex = behind ? "0" : "2";
        });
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
        glowTex.dispose();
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
    <div ref={host} className={`relative overflow-hidden ${className}`} aria-hidden="true">
      {/* service labels positioned by the 3D scene */}
      {LABELS.map((l, i) => (
        <span
          key={l.text}
          ref={(n) => {
            labelRefs.current[i] = n;
          }}
          className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full border border-white/70 bg-white/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink shadow-soft backdrop-blur-md transition-opacity duration-300"
          style={{ transform: "translate(-999px,-999px)" }}
        >
          {l.text}
        </span>
      ))}

      {/* floating notification card */}
      <div className="glass absolute bottom-[8%] left-[4%] z-10 hidden !rounded-2xl !p-4 sm:block">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" /> New patient · 11:42 PM
        </p>
        <p className="mt-1.5 text-[15px] tracking-[-0.01em]">Implant consult booked</p>
        <p className="text-[12px] text-ink/50">Captured by AI chat after hours</p>
      </div>

      {failed && <div className="absolute inset-0 m-auto h-64 w-64 rounded-full bg-gradient-to-br from-iris-200 to-iris-500 opacity-60 blur-2xl" />}
    </div>
  );
}
