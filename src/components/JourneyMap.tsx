import { useEffect, useId, useRef } from 'react';
import { VolvoArt } from './Art';
import { LandmarkArt } from './LandmarkArt';
import { routeMaps, coastline, orderedMapPoints } from '../data/routes';
import { mapArtwork } from '../data/mapArtwork';
import { useLocal } from '../utils/store';

export function JourneyMap({ day }: { day: number }) {
  const [orders] = useLocal<Record<string, string[]>>('schedule-order', {});
  const data = { ...routeMaps[day - 1], points: orderedMapPoints(day, orders[day]) };
  const path = useRef<SVGPathElement>(null);
  const vehicle = useRef<SVGGElement>(null);
  const uid = useId().replace(/:/g, '');
  const [x0, x1, y0, y1] = data.bounds;
  const project = (lon: number, lat: number) => [55 + (lon - x0) / (x1 - x0) * 550, 65 + (y1 - lat) / (y1 - y0) * 590];
  const points = data.points.map(p => project(p.lon, p.lat));
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const outline = coastline.map((p, i) => `${i ? 'L' : 'M'}${project(...p).join(' ')}`).join(' ') + 'Z';
  const callouts = data.points.map((p, i) => {
    const artwork = mapArtwork[p.name];
    const [x, y] = points[i];
    const width = artwork?.width || 125;
    const cx = artwork?.x ?? x;
    const cy = artwork?.y ?? y - 48;
    const labelY = artwork?.labelY ?? cy + width * .375 + 15;
    return { p, x, y, width, cx, cy, labelY, labelWidth: Math.max(116, p.name.length * 14 + 22), type: artwork?.type || 'road' as const };
  });
  useEffect(() => {
    const p = path.current, g = vehicle.current;
    if (!p || !g) return;
    const length = p.getTotalLength();
    let frame = 0;
    const set = (t: number) => {
      const pos = p.getPointAtLength(length * t);
      const next = p.getPointAtLength(Math.min(length, length * t + 1));
      g.setAttribute('transform', `translate(${pos.x},${pos.y - 6}) scale(${next.x < pos.x ? -1 : 1},1)`);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(1); return; }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 5500);
      set(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [day, line]);
  return <svg className="coast-map" viewBox="0 0 660 790" role="img" aria-label={`第${day}天北朝上繪本交通圖：${data.title}`}>
    <defs>
      <clipPath id={`map-clip-${uid}`}><rect x="12" y="12" width="636" height="766" rx="27"/></clipPath>
      <clipPath id={`land-clip-${uid}`}><path d={outline}/></clipPath>
      <pattern id={`wave-${uid}`} width="80" height="70" patternUnits="userSpaceOnUse"><path d="M10 42q10-8 20 0t20 0" fill="none" stroke="#eff8ec" strokeWidth="2" opacity=".7"/></pattern>
    </defs>
    <g clipPath={`url(#map-clip-${uid})`}>
      <rect width="660" height="790" fill="#b8d6de"/>
      <rect width="660" height="790" fill={`url(#wave-${uid})`}/>
      <path d={outline} fill="#f4e6cb" stroke="#bda684" strokeWidth="2"/>
      <g clipPath={`url(#land-clip-${uid})`}>
        {Array.from({ length: 13 }, (_, i) => {
          const x = 60 + (i % 3) * 72, y = 80 + i * 44;
          return <g key={i} opacity=".7">
            <path d={`M${x - 40} ${y + 35}q40-65 80 0`} fill={i % 2 ? '#c5cda7' : '#afbf9c'}/>
            <path d={`M${x - 16} ${y + 39}q30-40 60 0`} fill="#d4d6b2"/>
            <path d={`M${x - 18} ${y + 29}q18-24 39-4`} stroke="#e2dfb8" strokeWidth="3" fill="none"/>
          </g>;
        })}
        <path d="M90 85q100 70 48 160t53 130q80 40 8 151" fill="none" stroke="#becfba" strokeWidth="6"/>
        {Array.from({ length: 18 }, (_, i) => {
          const x = 36 + (i * 79 % 285), y = 55 + (i * 113 % 590);
          return <g key={i} transform={`translate(${x} ${y})`} opacity=".7"><ellipse cx="0" cy="14" rx="17" ry="5" fill="#c8cb9f"/><path d="M0 2v11" stroke="#9b8868" strokeWidth="1.5"/><path d="M-13 2q-2-10 7-12 9-9 15 1 12 4 4 13Z" fill={i % 3 ? '#9cac7f' : '#beaa77'}/></g>;
        })}
      </g>
      <text x="587" y="360" fill="#608a98" fontSize="18" letterSpacing="5" transform="rotate(90 587 360)">太 平 洋</text>
      <path ref={path} d={line} fill="none" stroke="#fffcf6" strokeWidth="10" strokeLinejoin="round"/>
      <path d={line} fill="none" stroke="#ad7354" strokeWidth="4" strokeDasharray={day === 3 ? '7 5' : undefined} strokeLinejoin="round"/>
      {callouts.map(c => <path key={`leader-${c.p.name}`} d={`M${c.x} ${c.y}Q${c.cx} ${c.y} ${c.cx} ${c.cy + 15}`} fill="none" stroke="#ab9b7d" strokeWidth="1.5" strokeDasharray="3 4"/>)}
      {points.map(([x, y], i) => <circle key={`node-${i}`} cx={x} cy={y} r="5" fill="#fffaf0" stroke="#9c6547" strokeWidth="2"/>)}
      {callouts.map(c => <g key={c.p.name} className="map-landmark" data-landmark={c.type}>
        <LandmarkArt type={c.type} x={c.cx - c.width / 2} y={c.cy - c.width * .375} width={c.width} height={c.width * .75}/>
        <rect x={c.cx - c.labelWidth / 2} y={c.labelY - 14} width={c.labelWidth} height="29" rx="14" fill="#fffcf2" stroke="#9c8269" strokeWidth="1.4" strokeDasharray={c.p.optional ? '3 2' : undefined}/>
        <text x={c.cx} y={c.labelY + 5} textAnchor="middle" fontSize="14" fill="#493c35">{c.p.name}</text>
      </g>)}

      <g ref={vehicle} transform={`translate(${points[0][0]},${points[0][1]})`}><VolvoArt x="-40" y="-30" width="80" height="34"/></g>
      <g transform="translate(601 48)" stroke="#493c35" strokeWidth="1.5"><path d="M0 40V4m-8 12L0 4l8 12" fill="none"/><text x="0" y="-4" textAnchor="middle" fill="#493c35" stroke="none" fontSize="16">N</text></g>
      <rect x="25" y="704" width="610" height="66" rx="20" fill="#fff5e5" stroke="#9c7258" strokeWidth="2"/>
      <text x="43" y="731" fill="#493c35" fontSize="17">{data.title}</text>
      <text x="43" y="754" fill="#806e5d" fontSize="13">棕線・自駕　虛線・候選路段　插畫以細線對應地點</text>
    </g>
    <rect x="12" y="12" width="636" height="766" rx="27" fill="none" stroke="#846b54" strokeWidth="2"/>
  </svg>;
}

