'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { colors, sizes, cardMaxEur } from '@/config/pricing-client';
import { prixIGI } from '@/config/site';

const SHAPES = [
  { label: 'Brillant',  id: 'brillant'  },
  { label: 'Émeraude',  id: 'emeraude'  },
  { label: 'Radiant',   id: 'radiant'   },
  { label: 'Asscher',   id: 'asscher'   },
  { label: 'Princess',  id: 'princess'  },
  { label: 'Cœur',      id: 'coeur'     },
  { label: 'Ovale',     id: 'ovale'     },
  { label: 'Poire',     id: 'poire'     },
  { label: 'Coussin',   id: 'coussin'   },
];

type Pt = [number, number];

function outline(id: string): Pt[] {
  const p: Pt[] = [];
  let N = 28;
  if (id === 'brillant') {
    for (let i = 0; i < 32; i++) {
      const t = (i / 32) * 2 * Math.PI;
      p.push([Math.sin(t), -Math.cos(t)]);
    }
  } else if (id === 'emeraude') {
    return [
      [-.45,-1],[.45,-1],[.72,-.74],[.72,.74],
      [.45,1],[-.45,1],[-.72,.74],[-.72,-.74],
    ];
  } else if (id === 'radiant') {
    const oc: Pt[] = [[-.78,-1],[.78,-1],[1,-.78],[1,.78],[.78,1],[-.78,1],[-1,.78],[-1,-.78]];
    for (let e = 0; e < oc.length; e++) {
      const a0 = oc[e], b0 = oc[(e+1) % oc.length];
      const kk = Math.max(1, Math.round(Math.hypot(b0[0]-a0[0], b0[1]-a0[1]) / .4));
      for (let u = 0; u < kk; u++) p.push([a0[0]+(b0[0]-a0[0])*u/kk, a0[1]+(b0[1]-a0[1])*u/kk]);
    }
    return [...p.slice(2), ...p.slice(0, 2)];
  } else if (id === 'asscher') {
    return [[-.66,-1],[.66,-1],[1,-.66],[1,.66],[.66,1],[-.66,1],[-1,.66],[-1,-.66]];
  } else if (id === 'princess') {
    return [[-1,-1],[1,-1],[1,1],[-1,1]];
  } else if (id === 'coussin') {
    N = 32;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * 2 * Math.PI;
      const c = Math.cos(t), s = Math.sin(t);
      p.push([
        (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), .5),
        -((c < 0 ? -1 : 1) * Math.pow(Math.abs(c), .5)),
      ]);
    }
  } else if (id === 'ovale') {
    N = 32;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * 2 * Math.PI;
      p.push([.74 * Math.sin(t), -Math.cos(t)]);
    }
  } else if (id === 'poire') {
    N = 32;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * 2 * Math.PI;
      p.push([.98 * Math.sin(t) * Math.sin(t/2), -Math.cos(t)]);
    }
  } else if (id === 'coeur') {
    N = 32;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * 2 * Math.PI;
      p.push([
        16 * Math.pow(Math.sin(t), 3),
        -(13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t)),
      ]);
    }
  }
  let x0=1e9, x1=-1e9, y0=1e9, y1=-1e9;
  p.forEach(([qx, qy]) => { x0=Math.min(x0,qx); x1=Math.max(x1,qx); y0=Math.min(y0,qy); y1=Math.max(y1,qy); });
  const cx=(x0+x1)/2, cy=(y0+y1)/2, k=Math.max(x1-x0, y1-y0)/2;
  return p.map(([qx, qy]): Pt => [(qx-cx)/k, (qy-cy)/k]);
}

function iconSvg(id: string, sc: number, inner: boolean): string {
  const o = outline(id);
  const pts = (f: number) => o.map(([qx, qy]) => `${(qx*sc*f).toFixed(1)},${(qy*sc*f).toFixed(1)}`).join(' ');
  return `<svg viewBox="-21 -21 42 42" width="38" height="38" aria-hidden="true"><polygon points="${pts(1)}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>${inner ? `<polygon points="${pts(.55)}" fill="none" stroke="currentColor" stroke-width=".8" stroke-linejoin="round" opacity=".65"/>` : ''}</svg>`;
}

const CX = 100, CY = 100;

function resample(o: Pt[], N: number): Pt[] {
  const L: number[] = [0];
  const n = o.length;
  let tot = 0;
  for (let i = 0; i < n; i++) {
    const a = o[i], b = o[(i+1) % n];
    tot += Math.hypot(b[0]-a[0], b[1]-a[1]);
    L.push(tot);
  }
  const r: Pt[] = [];
  let k = 0;
  for (let i = 0; i < N; i++) {
    const s = (i / N) * tot;
    while (k < n-1 && L[k+1] < s-1e-9) k++;
    const a = o[k], b = o[(k+1) % n];
    const seg = L[k+1]-L[k], u = seg ? (s-L[k])/seg : 0;
    r.push([a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u]);
  }
  return r;
}

function sc2(p: Pt, f: number): Pt {
  return [CX+(p[0]-CX)*f, CY+(p[1]-CY)*f];
}

function angOf(points: Pt[]): number {
  let x = 0, y = 0;
  points.forEach(([px, py]) => { x += px; y += py; });
  x = x/points.length - CX;
  y = y/points.length - CY;
  return Math.atan2(y, x) * 180/Math.PI + 90;
}

type FacetGeom = { pts: string; ang: number; ring: number; };

function mkPts(points: Pt[]): string {
  return points.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');
}

// Pure function: computes all facet geometries without touching the DOM
function collectFacets(shapeId: string): FacetGeom[] {
  const facets: FacetGeom[] = [];

  function add(points: Pt[], ring: number, ang?: number) {
    facets.push({ pts: mkPts(points), ang: ang ?? angOf(points), ring });
  }
  function F(points: Pt[], ring: number) { add(points, ring); }

  function buildRadial(id: string, N: number) {
    const pts = N ? resample(outline(id), N) : outline(id);
    const Np = pts.length, m = Np / 2;
    const O: Pt[] = pts.map(([qx, qy]): Pt => [CX + qx*94, CY + qy*94]);
    const P: Pt[] = [], T: Pt[] = [];
    for (let j = 0; j < m; j++) { P.push(sc2(O[2*j], .66)); T.push(sc2(O[2*j+1], .38)); }
    for (let j = 0; j < m; j++) {
      const n1 = (j+1) % m;
      F([P[j], P[n1], O[(2*j+1)%Np]], 0);
      F([P[n1], O[(2*j+1)%Np], O[(2*j+2)%Np]], 0);
      F([P[n1], O[(2*j+2)%Np], O[(2*j+3)%Np]], 0);
    }
    for (let j = 0; j < m; j++) F([P[j], P[(j+1)%m], T[j]], 1);
    for (let j = 0; j < m; j++) F([T[j], T[(j+1)%m], P[(j+1)%m]], 2);
    add(T, 3, 0);
  }

  function buildStep(id: string, bands: number, step: number) {
    const o = outline(id);
    let hx = 0, hy = 0;
    const n = o.length;
    o.forEach(([qx, qy]) => { hx = Math.max(hx, Math.abs(qx)); hy = Math.max(hy, Math.abs(qy)); });
    const R: Pt[][] = [];
    for (let kk = 0; kk <= bands; kk++) {
      const sx = 1 - kk*step/hx, sy = 1 - kk*step/hy;
      R.push(o.map(([qx, qy]): Pt => [CX + qx*sx*92, CY + qy*sy*92]));
    }
    for (let kk = 0; kk < bands; kk++)
      for (let i = 0; i < n; i++) {
        const i2 = (i+1) % n;
        F([R[kk][i], R[kk][i2], R[kk+1][i2], R[kk+1][i]], kk);
      }
    add(R[bands], 3, 0);
  }

  function buildPrincess() {
    const C: Pt[] = [[-1,-1],[1,-1],[1,1],[-1,1]];
    const M: Pt[] = [[0,-1],[1,0],[0,1],[-1,0]];
    const Z = [1, .6, .28];
    const f = (p: Pt, z: number): Pt => [CX + p[0]*z*88, CY + p[1]*z*88];
    for (let b = 0; b < 2; b++)
      for (let kk = 0; kk < 4; kk++) {
        const k2 = (kk+1) % 4;
        const a1 = f(C[kk], Z[b]), a2 = f(C[k2], Z[b]);
        const m = f(M[kk], Z[b]);
        const b1 = f(C[kk], Z[b+1]), b2 = f(C[k2], Z[b+1]);
        F([a1, m, b1], b); F([m, a2, b2], b); F([m, b1, b2], b);
      }
    add(C.map((p) => f(p, Z[2])), 3, 0);
  }

  if (shapeId === 'brillant')      buildRadial(shapeId, 16);
  else if (shapeId === 'emeraude') buildStep(shapeId, 3, .15);
  else if (shapeId === 'asscher')  buildStep(shapeId, 3, .17);
  else if (shapeId === 'radiant')  buildRadial(shapeId, 0);
  else if (shapeId === 'princess') buildPrincess();
  else                             buildRadial(shapeId, 24);

  return facets;
}

function lum(h: string): number {
  const r = parseInt(h.substr(1,2), 16), gg = parseInt(h.substr(3,2), 16), b = parseInt(h.substr(5,2), 16);
  return (0.2126*r + 0.7152*gg + 0.0722*b) / 255;
}
function mix(h: string, t: number, to: 'w' | 'k'): string {
  const f = (s: number) => parseInt(h.substr(s, 2), 16);
  const tt = to === 'w' ? 255 : 0;
  const m = (v: number) => Math.round(v + (tt - v) * t);
  return `rgb(${m(f(1))},${m(f(3))},${m(f(5))})`;
}

function diaK(diameterMm: number): number {
  return 0.5 + 0.5 * (diameterMm - 4) / (9.2 - 4);
}

function fmt(n: number): string {
  return n.toLocaleString('fr-FR').replace(/ /g, ' ') + ' €';
}
function fmtCarat(n: number): string { return String(n).replace('.', ',') + ' ct'; }
function fmtMm(n: number): string { return String(n).replace('.', ',') + ' mm'; }

const OCCASIONS = [
  { id: 'animal',       label: 'Animal'       },
  { id: 'mariage',      label: 'Mariage'      },
  { id: 'naissance',    label: 'Bébé'         },
  { id: 'anniversaire', label: 'Anniversaire' },
  { id: 'autre',        label: 'Autre'        },
] as const;

type OccasionId = typeof OCCASIONS[number]['id'];
type State = { f: number; s: number; c: number; p: OccasionId | null; igi: boolean; g: string; h: string; n: string; };

type FormState = {
  prenom: string; nom: string; email: string; telephone: string; adresse: string;
  cgv: boolean; hp: string; submitting: boolean; error: string;
};

export default function Configurateur() {
  const router = useRouter();
  const [state, setState] = useState<State>({ f: 0, s: 2, c: 0, p: null, igi: false, g: '', h: '', n: '' });
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<FormState>({
    prenom: '', nom: '', email: '', telephone: '', adresse: '',
    cgv: false, hp: '', submitting: false, error: '',
  });
  const [displayPrice, setDisplayPrice] = useState<number>(sizes[2].priceEur);

  // Refs for imperative animation (setAttribute on rendered polygons)
  const svgRef       = useRef<SVGSVGElement | null>(null);
  const ndRefs       = useRef<SVGPolygonElement[]>([]);
  const nwRefs       = useRef<SVGPolygonElement[]>([]);
  const facetsAnimRef = useRef<FacetGeom[]>([]);
  const wmRef        = useRef(0.74);
  const dmRef        = useRef(0.34);
  const visRef       = useRef(true);
  const lastRef      = useRef(0);
  const rafRef       = useRef<number | null>(null);
  const stageRef     = useRef<HTMLDivElement | null>(null);
  const shownRef     = useRef(sizes[2].priceEur);

  const rm = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  // ── Declarative facet geometry — recalculated only when shape changes ─────
  const facets = useMemo(() => collectFacets(SHAPES[state.f].id), [state.f]);

  // ── Gradient stop colors — recalculated only when color changes ───────────
  const { g0Color, g1Color } = useMemo(() => {
    const h = colors[state.c].swatch;
    const l = lum(h);
    wmRef.current = l < .2 ? .5 : .74;
    dmRef.current = l > .7 ? .2 : .34;
    return {
      g0Color: mix(h, .35, 'w'),
      g1Color: mix(h, l < .2 ? .05 : .18, 'k'),
    };
  }, [state.c]);

  function paint(t: number) {
    const L = t * 0.00035;
    facetsAnimRef.current.forEach((ff, idx) => {
      const a = ff.ang * Math.PI / 180;
      const k = .5 + .5 * Math.cos(a - L - ff.ring * .55);
      const alt = (idx % 2) ? 1 : .78;
      const wv = wmRef.current * Math.pow(k, 2) * alt * (ff.ring === 3 ? .85 : 1);
      const dv = dmRef.current * (1 - k) * .9 * (ff.ring === 3 ? .4 : 1);
      ndRefs.current[idx]?.setAttribute('fill-opacity', dv.toFixed(3));
      nwRefs.current[idx]?.setAttribute('fill-opacity', wv.toFixed(3));
    });
  }

  function loop(t: number) {
    if (visRef.current && t - lastRef.current > 33) { paint(t); lastRef.current = t; }
    rafRef.current = requestAnimationFrame(loop);
  }

  // After React commits new polygon elements, re-collect DOM refs and repaint
  useEffect(() => {
    if (!svgRef.current) return;
    const pols = Array.from(svgRef.current.querySelectorAll<SVGPolygonElement>('polygon'));
    const N = facets.length;
    ndRefs.current = pols.slice(N, N * 2);
    nwRefs.current = pols.slice(N * 2);
    facetsAnimRef.current = facets;
    paint(performance.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facets]);

  // Repaint immediately when color changes (wm/dm updated by useMemo above)
  useEffect(() => {
    paint(performance.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.c]);

  // Start animation loop on mount (no SVG creation — SVG is in JSX)
  useEffect(() => {
    if (!rm) rafRef.current = requestAnimationFrame(loop);
    if ('IntersectionObserver' in window && stageRef.current) {
      const io = new IntersectionObserver((entries) => { visRef.current = entries[0].isIntersecting; });
      io.observe(stageRef.current);
      return () => { io.disconnect(); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function tween(from: number, to: number, setter: (v: number) => void) {
    if (rm) { setter(to); return; }
    const t0 = performance.now();
    const f = (n: number) => {
      const kk = Math.min(1, (n - t0) / 450);
      const e = 1 - Math.pow(1 - kk, 3);
      setter(Math.round((from + (to - from) * e) / 100) * 100);
      if (kk < 1) requestAnimationFrame(f); else setter(to);
    };
    requestAnimationFrame(f);
  }

  useEffect(() => {
    const tot = calcTotal(state);
    if (tot !== null) {
      tween(shownRef.current, tot, setDisplayPrice);
      shownRef.current = tot;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.s, state.igi]);

  useEffect(() => {
    const tot = calcTotal(state);
    const sh = SHAPES[state.f];
    const sz = sizes[state.s];
    const col = colors[state.c];
    window.dispatchEvent(new CustomEvent('updatebar', {
      detail: {
        summary: `${sh.label} · ${fmtCarat(sz.carat)} · ${col.label}`,
        price: tot !== null ? fmt(tot) : '',
      },
    }));
  }, [state]);

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ pour: string }>;
      const val = ce.detail.pour as OccasionId;
      if (OCCASIONS.some((o) => o.id === val)) setState((prev) => ({ ...prev, p: val }));
    };
    window.addEventListener('setpour', handler);
    return () => window.removeEventListener('setpour', handler);
  }, []);

  // Read ?pour= URL param on mount (runs once after hydration)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pour = params.get('pour') as OccasionId | null;
    if (pour && OCCASIONS.some((o) => o.id === pour)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState((prev) => ({ ...prev, p: pour }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  function calcTotal(s: State): number | null {
    return sizes[s.s].priceEur + (s.igi ? prixIGI : 0);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.hp) return;
    if (!form.cgv) return;
    setForm((prev) => ({ ...prev, submitting: true, error: '' }));
    const sh2 = SHAPES[state.f];
    const col2 = colors[state.c];
    const payload = {
      prenom: form.prenom.trim(), nom: form.nom.trim(),
      email: form.email.trim(), telephone: form.telephone.trim(),
      adresse: form.adresse.trim(), cgv: form.cgv, hp: form.hp,
      forme: sh2.label, tailleIndex: state.s, couleur: col2.label,
      gravure: state.g.trim(), occasion: state.p ?? '',
      nomCertificat: state.n.trim(), igi: state.igi, histoire: state.h.trim(),
    };
    try {
      const res = await fetch('/api/commande', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json() as { orderId?: string; error?: string };
      if (!res.ok) {
        setForm((prev) => ({ ...prev, submitting: false, error: data.error ?? 'Une erreur est survenue.' }));
        return;
      }
      router.push(`/commande/merci?id=${data.orderId ?? ''}`);
    } catch {
      setForm((prev) => ({
        ...prev, submitting: false,
        error: 'Une erreur est survenue. Réessayez ou écrivez-nous à contact@6decarreau.com.',
      }));
    }
  }

  const tot = calcTotal(state);
  const sz  = sizes[state.s];
  const sh  = SHAPES[state.f];
  const col = colors[state.c];

  function sizeIconSvg(dMm: number): string {
    return iconSvg(SHAPES[state.f].id, 5 + 14 * (dMm / 9.2), true);
  }


  return (
    <>
      <section className="creer" id="creer">
        <div className="wrap">
          <div className="head rv">
            <h2>Composez votre diamant.</h2>
            <div className="rule" />
          </div>
          <div className="buy">

            {/* ── Stage ── */}
            <div className="stage rv" ref={stageRef}>
              <div className="dia" style={{ '--k': diaK(sz.diameterMm) } as React.CSSProperties}>
                <svg ref={svgRef} viewBox="0 0 200 200" aria-hidden="true">
                  <defs>
                    <radialGradient id="gb" cx="40%" cy="35%" r="75%">
                      <stop offset="0" stopColor={g0Color} />
                      <stop offset="1" stopColor={g1Color} />
                    </radialGradient>
                  </defs>
                  <g>
                    {/* Layer 1 — gradient base (static) */}
                    {facets.map((f, i) => (
                      <polygon key={`b${i}`} points={f.pts} fill="url(#gb)" />
                    ))}
                    {/* Layer 2 — dark shadow (animated fill-opacity via refs) */}
                    {facets.map((f, i) => (
                      <polygon key={`d${i}`} points={f.pts} fill="#000" fillOpacity={0} />
                    ))}
                    {/* Layer 3 — white highlight (animated fill-opacity via refs) */}
                    {facets.map((f, i) => (
                      <polygon key={`w${i}`} points={f.pts} fill="#fff" fillOpacity={0}
                        stroke="rgba(255,255,255,.55)" strokeWidth=".5" strokeLinejoin="round" />
                    ))}
                  </g>
                </svg>
              </div>
              <i className="st" style={{ left: '30%', top: '26%', animationDelay: '.3s' }} />
              <i className="st" style={{ left: '68%', top: '34%', animationDelay: '1.7s' }} />
              <i className="st" style={{ left: '54%', top: '68%', animationDelay: '2.6s' }} />
              <div className="tag">
                <b>{sh.label}</b>{' · '}{fmtCarat(sz.carat)}
                {sh.id === 'brillant' ? ` · ${fmtMm(sz.diameterMm)}` : ''}{' · '}{col.label}
              </div>
            </div>

            {/* ── Options ── */}
            <div className="rv d1">

              {/* 1. Forme */}
              <div className="opt">
                <h3><span className="step">1</span>Forme</h3>
                <p className="sub">La découpe de la pierre. Le brillant rond est le choix classique, celui qui capte le mieux la lumière.</p>
                <div className="shapes">
                  {SHAPES.map((s, i) => (
                    <button
                      key={s.id}
                      className="shape"
                      aria-pressed={i === state.f}
                      onClick={() => setState((prev) => ({ ...prev, f: i }))}
                      dangerouslySetInnerHTML={{ __html: iconSvg(s.id, 16, true) + `<span>${s.label}</span>` }}
                    />
                  ))}
                </div>
              </div>

              {/* 2. Taille */}
              <div className="opt">
                <h3><span className="step">2</span>Taille</h3>
                <p className="sub">Les diamants sont mesurés en carat (ct). Un carat équivaut à 200 mg. Diamètres indiqués pour un brillant rond.</p>
                <div className="sizes">
                  {sizes.map((sz2, i) => (
                    <button
                      key={sz2.carat}
                      className="size"
                      aria-pressed={i === state.s}
                      onClick={() => setState((prev) => ({ ...prev, s: i }))}
                    >
                      <span dangerouslySetInnerHTML={{ __html: sizeIconSvg(sz2.diameterMm) }} />
                      <b>{fmtCarat(sz2.carat)}</b>
                      <small>{fmtMm(sz2.diameterMm)}</small>
                      <span>{fmt(sz2.priceEur)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Couleur */}
              <div className="opt">
                <h3><span className="step">3</span>Couleur</h3>
                <p className="sub">Sept teintes, choisissez celle qui vous ressemble.</p>
                <div className="cols">
                  {colors.map((c, i) => (
                    <button
                      key={c.id}
                      className="col"
                      aria-label={c.label}
                      aria-pressed={i === state.c}
                      style={{ background: c.swatch }}
                      onClick={() => setState((prev) => ({ ...prev, c: i }))}
                    />
                  ))}
                </div>
                <p className="colname">
                  <b>{col.label}.</b>{' '}
                  {col.id === 'incolore' && 'Classique, pur comme de la glace.'}
                  {col.id === 'rose'     && 'Tendre et délicat.'}
                  {col.id === 'bleu'     && 'Une profondeur calme.'}
                  {col.id === 'ambre'    && "La chaleur d'une lumière de fin de journée."}
                  {col.id === 'vert'     && 'Vif, végétal, inattendu.'}
                  {col.id === 'rouge'    && 'Intense, la couleur de la maison.'}
                  {col.id === 'noir'     && 'Sombre et sculptural.'}
                </p>
              </div>

              {/* 4. Gravure */}
              <div className="opt">
                <h3><span className="step">4</span>Gravure</h3>
                <p className="sub">Un prénom, une date, un mot, gravés au laser sur le rondiste, le fin contour de la pierre.</p>
                <input
                  id="grav"
                  className="grav"
                  type="text"
                  maxLength={24}
                  autoComplete="off"
                  placeholder="Ex. : Louise 12 03 2026"
                  value={state.g}
                  onChange={(e) => setState((prev) => ({ ...prev, g: e.target.value.slice(0, 24) }))}
                />
                <div className="count">{state.g.length} / 24</div>
              </div>

              {/* 5. Votre histoire */}
              <div className="opt">
                <h3><span className="step">5</span>Votre histoire</h3>
                <p className="sub">Quelques mots sur la personne ou le moment que ce diamant célèbre. Nous nous en inspirons pour préparer votre écrin.</p>
                <div className="occ-pills">
                  <span className="occ-label">Pour quelle occasion ?</span>
                  {OCCASIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      className="occ-pill"
                      aria-pressed={state.p === o.id}
                      onClick={() => setState((prev) => ({ ...prev, p: prev.p === o.id ? null : o.id }))}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
                <textarea
                  id="hist"
                  className="hist"
                  maxLength={500}
                  placeholder="Racontez-nous votre histoire."
                  value={state.h}
                  onChange={(e) => setState((prev) => ({ ...prev, h: e.target.value.slice(0, 500) }))}
                />
                <div className="count">{state.h.length} / 500</div>
              </div>

              {/* 6. Certificat */}
              <div className="opt">
                <h3><span className="step">6</span>Certificat</h3>
                <p className="sub">Le certificat 6 de carreau est inclus.</p>
                <button
                  className="igi"
                  aria-pressed={state.igi}
                  onClick={() => setState((prev) => ({ ...prev, igi: !prev.igi }))}
                >
                  <i />
                  <span>
                    <b>Certificat IGI (+300 €)</b>
                    <small>Certificat indépendant délivré par un laboratoire gemmologique de référence.</small>
                  </span>
                </button>
                <input
                  id="cert-name"
                  className="cert-name"
                  type="text"
                  maxLength={40}
                  autoComplete="name"
                  placeholder="Nom à faire figurer sur le certificat"
                  value={state.n}
                  onChange={(e) => setState((prev) => ({ ...prev, n: e.target.value.slice(0, 40) }))}
                />
                <small className="cert-name-help">Laissez vide si vous préférez nous l&apos;indiquer plus tard.</small>
              </div>

              {/* Total */}
              <div className="total">
                <div className="line">
                  <span className="sm">Total TTC</span>
                  <span className="price">{tot !== null ? fmt(displayPrice) : 'Sur devis'}</span>
                </div>
                {tot !== null && (
                  <div className="acompte sm">
                    <div className="line">
                      <span>Acompte à la commande (50 %)</span>
                      <b>{fmt(tot / 2)}</b>
                    </div>
                    <div className="line">
                      <span>Solde à la fin de la fabrication</span>
                      <b>{fmt(tot / 2)}</b>
                    </div>
                  </div>
                )}
                <button
                  className="btn block"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, submitting: false, error: '' }));
                    setModalOpen(true);
                  }}
                >
                  Commander mon diamant
                </button>
                <ul className="incl">
                  <li>Une pierre unique, cultivée, taillée et polie en Suisse.</li>
                  <li>Kit de collecte envoyé à la commande.</li>
                  <li>Écrin et certificat 6 de carreau.</li>
                  <li>Livraison prise en charge, remise contre signature.</li>
                </ul>
                {tot !== null && tot / 2 > cardMaxEur && (
                  <p className="note">Au-delà de 10 000 € par paiement, le règlement se fait par virement.</p>
                )}
                <p className="note">
                  Délai indicatif : entre 9 et 12 mois à compter de la réception de votre échantillon.
                  Délai plus court ou pierre de plus de 3 carats : nous contacter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <div
        className={`modal${modalOpen ? ' on' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Commander mon diamant"
        onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}
      >
        <div className="box">
          <button className="x" aria-label="Fermer" onClick={() => setModalOpen(false)}>&times;</button>
          <h3>Commander mon diamant</h3>
          <div className="recap-line">
            {sh.label} {'·'} {fmtCarat(sz.carat)} {'·'} {col.label}
            {state.p ? ` · ${OCCASIONS.find((o) => o.id === state.p)?.label ?? ''}` : ''}
          </div>
          {tot !== null && (
            <div className="recap-price">
              <span>Total TTC : <b>{fmt(tot)}</b></span>
              <span>Acompte : {fmt(tot / 2)}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="f-prenom">Prénom</label>
                <input
                  id="f-prenom" type="text" required autoComplete="given-name"
                  value={form.prenom}
                  onChange={(e) => setForm((prev) => ({ ...prev, prenom: e.target.value }))}
                />
              </div>
              <div className="form-field">
                <label htmlFor="f-nom">Nom</label>
                <input
                  id="f-nom" type="text" required autoComplete="family-name"
                  value={form.nom}
                  onChange={(e) => setForm((prev) => ({ ...prev, nom: e.target.value }))}
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="f-email">E-mail</label>
              <input
                id="f-email" type="email" required autoComplete="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="form-field">
              <label htmlFor="f-tel">Téléphone</label>
              <input
                id="f-tel" type="tel" required autoComplete="tel"
                value={form.telephone}
                onChange={(e) => setForm((prev) => ({ ...prev, telephone: e.target.value }))}
              />
            </div>
            <div className="form-field">
              <label htmlFor="f-adresse">Adresse de livraison du kit</label>
              <textarea
                id="f-adresse" required autoComplete="street-address" rows={3}
                value={form.adresse}
                onChange={(e) => setForm((prev) => ({ ...prev, adresse: e.target.value }))}
              />
            </div>
            {/* Honeypot */}
            <input
              name="website" type="text" tabIndex={-1} autoComplete="off"
              aria-hidden="true" value={form.hp}
              onChange={(e) => setForm((prev) => ({ ...prev, hp: e.target.value }))}
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
            />
            <div className="form-cgv">
              <input
                id="f-cgv" type="checkbox" required
                checked={form.cgv}
                onChange={(e) => setForm((prev) => ({ ...prev, cgv: e.target.checked }))}
              />
              <label htmlFor="f-cgv">
                J&apos;ai lu et j&apos;accepte les{' '}
                <a href="/cgv" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>
                  conditions générales de vente
                </a>.
                Je comprends que ce produit est fabriqué sur mesure et ne peut être remboursé.
              </label>
            </div>
            {form.error && <p className="form-error" role="alert">{form.error}</p>}
            <button type="submit" className="btn block" disabled={form.submitting || !form.cgv}>
              {form.submitting ? 'Envoi en cours...' : 'Envoyer ma commande'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
