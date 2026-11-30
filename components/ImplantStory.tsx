"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { BufferAttribute, BufferGeometry, Material, Mesh, Vector3 } from "three";

/**
 * Scroll-driven 3D implant scene.
 * As the visitor scrolls through this section, a titanium implant screws into the jaw,
 * the abutment connects, and the crown lands, each stage mapped to part of the marketing system.
 */

const steps = [
  {
    k: "Foundation",
    service: "Dental SEO & tracking",
    body: "Like an implant post, SEO anchors your practice deep in Google, so everything you build on top stays put.",
  },
  {
    k: "Connection",
    service: "Google Ads & AI chat",
    body: "The abutment links the foundation to the visible result. Ads and 24/7 chat connect patient demand straight to your schedule.",
  },
  {
    k: "The crown",
    service: "Website & reviews",
    body: "It's what patients see and judge you by. A fast, beautiful site and a wall of 5-star reviews make you the obvious choice.",
  },
  {
    k: "A complete smile",
    service: "Booked patients",
    body: "Every piece working together, measured on one number that matters: cost per booked patient.",
  },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function ImplantStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [step, setStep] = useState(0);
  const [webgl, setWebgl] = useState(true);

  // Track scroll progress through the tall section (0 → 1).
  useEffect(() => {
    let current = -1;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = clamp(-rect.top / (total || 1));
      progress.current = p;
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
      const s = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999 + 0.0001));
      if (s !== current) {
        current = s;
        setStep(s);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Build the three.js scene (loaded lazily so it never blocks first paint).
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
      const { RoundedBoxGeometry } = await import("three/addons/geometries/RoundedBoxGeometry.js");
      const { mergeVertices } = await import("three/addons/utils/BufferGeometryUtils.js");
      const host = hostRef.current;
      if (disposed || !host) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setWebgl(false);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(host.clientWidth, host.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(30, host.clientWidth / host.clientHeight, 0.1, 100);

      // Lights: soft key + mint rim for the brand glow
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(3, 5, 4);
      scene.add(key);
      const rim = new THREE.PointLight(0x9e85f4, 22, 12);
      rim.position.set(-3, 1.5, -2.5);
      scene.add(rim);
      const fill = new THREE.PointLight(0xe3a6f2, 8, 10);
      fill.position.set(3, -1, 3);
      scene.add(fill);

      const root = new THREE.Group();
      scene.add(root);

      // ---------- Materials ----------
      const titanium = new THREE.MeshStandardMaterial({ color: 0xc3ccd6, metalness: 1, roughness: 0.26 });
      const anodized = new THREE.MeshStandardMaterial({ color: 0xb9a6f8, metalness: 1, roughness: 0.2 });
      const enamel = new THREE.MeshPhysicalMaterial({
        color: 0xf7f4ec, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, sheen: 0.5, sheenColor: new THREE.Color(0xffffff),
      });
      const natural = new THREE.MeshPhysicalMaterial({ color: 0xf1ead9, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.1 });
      const rootMat = new THREE.MeshStandardMaterial({ color: 0xe8d8b8, roughness: 0.55 });
      const gumMat = new THREE.MeshPhysicalMaterial({
        color: 0xeba3b4, roughness: 0.35, clearcoat: 0.8, transparent: true, opacity: 0.55, depthWrite: false,
      });
      const boneMat = new THREE.MeshStandardMaterial({ color: 0xd9cefb, roughness: 0.9, transparent: true, opacity: 0.28, depthWrite: false });

      // ---------- Geometry builders ----------
      const crownGeometry = (squash = 0.86) => {
        const pts = [
          [0, 0], [0.3, 0], [0.42, 0.07], [0.5, 0.28], [0.54, 0.52], [0.52, 0.74], [0.45, 0.88], [0.3, 0.96], [0.12, 0.93], [0, 0.9],
        ].map(([x, y]) => new THREE.Vector2(x, y));
        let g: BufferGeometry = new THREE.LatheGeometry(pts, 96);
        g.deleteAttribute("normal");
        g.deleteAttribute("uv");
        g = mergeVertices(g, 1e-4);
        const pos = g.attributes.position as BufferAttribute;
        const v = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i);
          const r = Math.hypot(v.x, v.z);
          const a = Math.atan2(v.z, v.x);
          const top = clamp((v.y - 0.6) / 0.35);
          // Four cusps + central fissure for a molar look
          const cusp = 0.085 * Math.pow(0.5 + 0.5 * Math.cos(4 * a + 0.8), 1.6) * top * clamp(r / 0.3);
          const fissure = -0.05 * top * (1 - clamp(r / 0.22));
          v.y += cusp + fissure;
          v.z *= squash;
          pos.setXYZ(i, v.x, v.y, v.z);
        }
        g.computeVertexNormals();
        return g;
      };

      const rootGeometry = () =>
        new THREE.LatheGeometry(
          [[0, -1.35], [0.07, -1.3], [0.16, -0.9], [0.25, -0.35], [0.3, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)),
          48
        );

      // ---------- Jaw: gum + bone ----------
      const gum = new THREE.Mesh(new RoundedBoxGeometry(4.6, 0.75, 1.9, 6, 0.32), gumMat);
      gum.position.y = -0.4;
      gum.renderOrder = 3;
      const bone = new THREE.Mesh(new RoundedBoxGeometry(4.4, 1.85, 1.75, 4, 0.22), boneMat);
      bone.position.y = -1.7;
      bone.renderOrder = 2;
      root.add(gum, bone);

      // ---------- Neighbouring natural teeth ----------
      const crownGeo = crownGeometry();
      for (const x of [-1.3, 1.3]) {
        const tooth = new THREE.Group();
        const c = new THREE.Mesh(crownGeo, natural);
        const r = new THREE.Mesh(rootGeometry(), rootMat);
        tooth.add(c, r);
        tooth.position.set(x, -0.08, 0);
        tooth.rotation.y = x > 0 ? 0.3 : -0.2;
        root.add(tooth);
      }

      // ---------- Implant screw ----------
      const screw = new THREE.Group();
      const core = new THREE.Mesh(
        new THREE.LatheGeometry(
          [[0, -1.52], [0.09, -1.5], [0.15, -1.42], [0.18, -1.1], [0.22, -0.45], [0.245, -0.08], [0.26, -0.04], [0.26, 0], [0.12, 0.02], [0, 0.02]].map(
            ([x, y]) => new THREE.Vector2(x, y)
          ),
          64
        ),
        titanium
      );
      // Thread helix, sampled into a smooth curve
      const helixPts: Vector3[] = [];
      for (let i = 0; i <= 400; i++) {
        const t = i / 400;
        const a = t * 10 * Math.PI * 2;
        const r = 0.25 - t * 0.065;
        helixPts.push(new THREE.Vector3(Math.cos(a) * r, -0.12 - t * 1.28, Math.sin(a) * r));
      }
      const threads = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 700, 0.034, 8, false), titanium);
      screw.add(core, threads);
      root.add(screw);

      // ---------- Abutment ----------
      const abutment = new THREE.Mesh(
        new THREE.LatheGeometry(
          [[0, 0], [0.21, 0], [0.28, 0.06], [0.26, 0.13], [0.17, 0.17], [0.15, 0.44], [0.1, 0.49], [0, 0.49]].map(([x, y]) => new THREE.Vector2(x, y)),
          6 * 8
        ),
        anodized
      );
      root.add(abutment);

      // ---------- Implant crown ----------
      const crown = new THREE.Mesh(crownGeo, enamel);
      root.add(crown);

      // ---------- Success glow ring ----------
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x8b6cf0, transparent: true, opacity: 0, depthWrite: false });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.012, 16, 128), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.02;
      root.add(ring);

      // Sparkles that orbit once the smile is complete
      const sparkGeo = new THREE.BufferGeometry();
      const N = 60;
      const sp = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 0.8 + Math.random() * 1.4;
        sp.set([Math.cos(a) * r, Math.random() * 2.2 - 0.2, Math.sin(a) * r], i * 3);
      }
      sparkGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
      const sparkMat = new THREE.PointsMaterial({ color: 0x8b6cf0, size: 0.04, transparent: true, opacity: 0, depthWrite: false });
      const sparks = new THREE.Points(sparkGeo, sparkMat);
      root.add(sparks);

      // ---------- Interaction ----------
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        // Pull the camera back on narrow screens so the jaw fits.
        camera.userData.dist = w / h < 0.9 ? 11.5 : 9.6;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(host);

      // ---------- Render loop ----------
      let smooth = progress.current;
      let raf = 0;
      const start = performance.now();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = (performance.now() - start) / 1000;
        smooth += (progress.current - smooth) * 0.09;
        const p = smooth;
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;

        // Stage 1 — screw drills in, spinning
        const s1 = easeOut(p / 0.28);
        screw.position.y = lerp(3.3, -0.02, s1);
        screw.rotation.y = (1 - s1) * Math.PI * 8;

        // Stage 2 — abutment lands
        const s2 = easeOut((p - 0.27) / 0.24);
        abutment.visible = p > 0.24;
        abutment.position.y = lerp(3.4, -0.04, s2);
        abutment.rotation.y = (1 - s2) * Math.PI * 2;

        // Stage 3 — crown descends and settles
        const s3 = easeOut((p - 0.52) / 0.26);
        crown.visible = p > 0.49;
        crown.position.y = lerp(3.6, -0.08, s3);
        crown.rotation.y = (1 - s3) * Math.PI * 1.5;

        // Stage 4 — complete smile glow
        const s4 = easeOut((p - 0.8) / 0.18);
        ringMat.opacity = s4 * 0.9 * (0.75 + 0.25 * Math.sin(t * 3));
        ring.scale.setScalar(1 + s4 * 0.15 + Math.sin(t * 2) * 0.02);
        sparkMat.opacity = s4 * 0.9;
        sparks.rotation.y = t * 0.15;
        gumMat.opacity = lerp(0.55, 0.8, s4);

        // Camera: orbit with scroll, parallax with the mouse
        const dist = camera.userData.dist as number;
        const ang = lerp(-0.65, 0.55, p) + mouse.x * 0.18 + Math.sin(t * 0.3) * 0.03;
        const height = lerp(2.4, 1.1, p) - mouse.y * 0.3;
        camera.position.set(Math.sin(ang) * dist, height, Math.cos(ang) * dist);
        camera.lookAt(0, lerp(0.05, -0.3, p), 0);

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
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setWebgl(false));

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <section id="how" ref={sectionRef} className="relative h-[420vh]" aria-labelledby="implant-heading">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris-200/50 blur-[110px] lg:left-[64%]" />
        <div className="absolute left-[70%] top-[30%] h-64 w-64 rounded-full bg-orchid/25 blur-[90px]" />

        {/* 3D canvas */}
        <div ref={hostRef} className="absolute inset-x-0 top-0 h-[56%] lg:inset-y-0 lg:left-[34%] lg:right-0 lg:h-full" aria-hidden="true" />
        {!webgl && (
          <div className="absolute inset-x-0 top-0 grid h-[56%] place-items-center text-8xl lg:left-[34%] lg:h-full" aria-hidden="true">🦷</div>
        )}

        {/* copy */}
        <div className="container-x relative flex h-full flex-col justify-end pb-8 lg:justify-center lg:pb-0">
          <div className="max-w-[30rem] rounded-[28px] bg-pearl/85 p-6 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-0">
            <p className="eyebrow">How it works</p>
            <h2 id="implant-heading" className="display mt-6 text-[44px] sm:text-6xl lg:text-[76px]">
              Growth, built like an <span className="text-iris">implant.</span>
            </h2>

            <div className="relative mt-10 min-h-[10rem] sm:min-h-[9rem]">
              {steps.map((s, i) => (
                <div
                  key={s.k}
                  className={`absolute inset-0 transition-all duration-500 ${i === step ? "translate-y-0 opacity-100" : i < step ? "-translate-y-4 opacity-0" : "translate-y-4 opacity-0"}`}
                  aria-hidden={i !== step}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-iris">0{i + 1}</span>
                    <p className="text-2xl tracking-[-0.03em] sm:text-[28px]">{s.k}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white">
                    <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-iris-300" /> {s.service}
                  </span>
                  <p className="mt-4 text-[17px] leading-relaxed text-muted">{s.body}</p>
                </div>
              ))}
            </div>

            <ol className="mt-6 hidden gap-2 sm:flex" aria-label="Progress">
              {steps.map((s, i) => (
                <li key={s.k} className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-iris" : "bg-ink/10"}`} />
              ))}
            </ol>

            <Link
              href="/free-audit"
              className={`btn-dark mt-8 transition-all duration-500 ${step === steps.length - 1 ? "opacity-100" : "pointer-events-none opacity-0"}`}
              tabIndex={step === steps.length - 1 ? 0 : -1}
            >
              Build my growth system →
            </Link>
          </div>
        </div>

        {/* vertical scroll meter */}
        <div className="absolute right-8 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-ink/10 lg:block" aria-hidden="true">
          <div ref={barRef} className="h-full w-full origin-top scale-y-0 bg-iris" />
        </div>
        <p className="absolute right-8 top-[calc(50%+6.5rem)] hidden font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40 lg:block">Scroll</p>
      </div>
    </section>
  );
}
