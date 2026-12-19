/** Small original picture-book landmarks. Silhouettes evoke each stop, not measured architecture. */
export type Landmark = 'city' | 'animals' | 'cliff' | 'gorge' | 'tunnel' | 'fireworks' | 'tofu' | 'cave' | 'tropic' | 'bun' | 'water' | 'sea' | 'hotel' | 'forest' | 'crossing' | 'sunrise' | 'station' | 'road' | 'food' | 'home';

function Tree({ x, y, color = '#96aa78', scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="M0 3v25m0-12-8-8m8 3 7-7" fill="none" stroke="#79644d" strokeWidth="2"/><path d="M-14 1q-5-11 5-14 4-11 13-5 12-5 17 6 10 5 4 16-5 9-16 4-9 6-17-1Z" fill={color} stroke="none"/><path d="M-10-7q8-10 19-5" fill="none" stroke="#e3e4b6" strokeWidth="3" opacity=".65"/></g>;
}
function Waves() { return <><path d="M4 70q25-9 54 0t58 0v15H4Z" fill="#bad4d8" stroke="none"/><path d="M11 74q10-6 20 0t20 0m17 3q10-6 20 0t18 0" fill="none" stroke="#fff9eb" strokeWidth="1.8"/></>; }
function Hotel() { return <><path d="M27 70V18h62v52" fill="#e7c18e"/><path d="M23 19h70v6H23Z" fill="#aa8663"/><path d="M22 70h75M48 70V53h19v17" fill="#e2d8bb"/>{[34,48,62,76].flatMap(x => [30,42].map(y => <rect key={`${x}-${y}`} x={x} y={y} width="7" height="8" fill="#fff0b5" strokeWidth="1"/>))}<path d="M23 52h71l-6-7H29Z" fill="#8b9e88"/><Tree x={13} y={46} scale={.6}/><Tree x={103} y={45} scale={.7}/></>; }

export function LandmarkArt({ type, ...props }: { type: Landmark } & React.SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 120 90" aria-hidden="true" {...props}>
    <ellipse cx="60" cy="78" rx="55" ry="9" fill="#d0c7a0" opacity=".45"/>
    <g stroke="#6d5a46" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {type === 'animals' ? <>
        <path d="M22 72V28m76 44V28M16 27q44-17 88 0l-3 11H19Z" fill="#b0bd8d"/>
        <path d="M24 37h72" stroke="#f8efca" strokeWidth="3"/>
        <Tree x={10} y={34} scale={.75}/><Tree x={110} y={31} scale={.7}/>
        <path d="M31 65q-3-19 13-21l19 4q12 11 4 23H35Z" fill="#bb9b78"/>
        <path d="M34 56q-11-8-12 1v10l13 3m12-23-1-7 6 1 3 8M42 69v7m19-8v8" fill="#bb9b78"/>
        <circle cx="31" cy="58" r="1.5" fill="#493c35" stroke="none"/>
        <path d="M79 70V46l6-13 8 2-2 17 10 11-2 8Z" fill="#dfc392"/><path d="m87 35-3-12m8 12 3-11m-13 45-8 6m17-4 6 5" fill="none"/>
      </> : type === 'cliff' ? <>
        <Waves/><path d="M7 64 16 30 37 10 62 23 71 48 90 65 64 77 39 72Z" fill="#b4b6a3"/>
        <path d="m17 30 18-11-8 42 12 11m4-54 6 19-5 21 12 14m7-40-4 18 11 10" fill="none" stroke="#858e80"/>
        <path d="M7 40q8-25 24-31l23 8-15 9-12-2-10 20Z" fill="#8da080" stroke="none"/>
        <path d="M16 60q32-8 53 4" fill="none" stroke="#f7e7c8" strokeWidth="3"/>
        <path d="M75 69q16-7 35-2" fill="none" stroke="#fcf5e4"/>
      </> : type === 'gorge' ? <>
        <path d="M5 71 12 25 35 9 48 29 42 58 51 73m64-2-9-47-24-14-15 27 5 29-12 9" fill="#adb49a"/>
        <path d="m14 34 13-9-7 28 12 17m65-35-10-8 4 23-10 15" fill="none" stroke="#82917d"/>
        <path d="M55 33q-8 17 5 26t-12 24h33Q62 66 69 57T65 33" fill="#a4cbd0" stroke="none"/>
        <path d="M30 54q29-9 58 0m-54 0v10m48-10v10" fill="none" stroke="#a47c58" strokeWidth="3"/>
        <Tree x={18} y={22} scale={.45}/><Tree x={100} y={17} scale={.45}/>
      </> : type === 'tunnel' ? <>
        <path d="M5 75 13 41 33 17 63 12 93 34 113 75Z" fill="#adb897"/>
        <path d="M31 75V51a27 27 0 0 1 54 0v24Z" fill="#d5c7ad"/>
        <path d="M39 75V52a19 19 0 0 1 38 0v23Z" fill="#726e62"/>
        <path d="m45 77 7-22h12l7 22" fill="#c4bba7" stroke="none"/>
        <path d="M58 61v7m0 4v5" stroke="#fff4cd"/>
        <path d="M12 77h23m-12-5v11m-13-8h22" stroke="#b77c59" strokeWidth="2.5"/>
        <Tree x={93} y={43} scale={.65}/>
      </> : type === 'fireworks' || type === 'sunrise' ? <>
        <Waves/><path d="M6 66q29-11 54 0l12 10H7" fill="#c5cba3"/>
        {type === 'sunrise' ? <><path d="M39 61a22 22 0 0 1 44 0Z" fill="#e5bc75"/><path d="M61 28v-9m-26 19-7-7m57 7 7-7M46 73h30m-24 6h18" stroke="#d4a15f" strokeWidth="2"/><path d="M17 67h17v5H17m4-5v-8m9 8v-8"/></> : <>
          {[{x:38,y:28,c:'#cb9068'},{x:86,y:33,c:'#b7aa70'}].map(f=><g key={f.x} stroke={f.c} strokeWidth="2">{Array.from({length:8},(_,i)=><path key={i} d="M0-8v-9" transform={`translate(${f.x} ${f.y}) rotate(${i*45})`}/>)}<circle cx={f.x} cy={f.y} r="3" fill={f.c} stroke="none"/></g>)}
          <path d="M20 68V48m0 3-9-5m9 4 9-6" fill="none"/><path d="M10 46q10-11 20-1" fill="#8fa77c" stroke="none"/>
        </>}
      </> : type === 'cave' ? <>
        <Waves/><path d="M9 69 21 42 43 27 70 22 93 36l18 34-21 7H72q7-28-10-30-19-2-20 27L20 78Z" fill="#baa78c"/>
        <path d="m21 48 23-12 27-4 19 13M18 61l20-14m43-6 16 20M25 72l9-12" fill="none" stroke="#98876e"/>
        <path d="m47 30 19-8 20 8" fill="#b7bf9a" stroke="none"/><path d="M48 72q13-6 23 0" fill="none" stroke="#edf5e7" strokeWidth="2"/>
      </> : type === 'tropic' ? <>
        <path d="M26 74h69l-4 5H22Z" fill="#bdb5a5"/><path d="m43 72 9-53h18l9 53Z" fill="#f6f0dc"/>
        <path d="m52 19 9-13 9 13M57 29h8m-10 12h12m-13 13h15" fill="none" stroke="#a5957d"/>
        <ellipse cx="61" cy="47" rx="32" ry="8" fill="none" stroke="#b5925d" strokeWidth="3"/>
        <Tree x={14} y={46} scale={.6}/><Tree x={102} y={48} scale={.6}/>
      </> : type === 'water' ? <>
        <path d="M7 70q23-29 58-23t47 10v22H7Z" fill="#b6c89b" stroke="none"/>
        <path d="m20 78 63-35 17 5-60 32" fill="#c1d7d7"/>
        <path d="m20 74 61-34m-39 39 58-29" stroke="#b09d78" strokeWidth="3"/>
        <path d="m47 65 14-8-7-1m7 1-3 7" fill="none" stroke="#fdf7e6" strokeWidth="2"/>
        <path d="M15 62V31m-9 2h35v18H6Z" fill="#d8bc8c"/><path d="m15 44 13-6m-5-2 5 2-2 5" fill="none"/>
        <Tree x={91} y={23} scale={.8}/><Tree x={108} y={42} scale={.6}/>
      </> : type === 'sea' ? <>
        <Waves/><path d="M6 60q20-13 37-5l17 13-13 9H6Z" fill="#c1c6a4"/><path d="m52 68 22-6 32 7-12 10H60Z" fill="#d3c6a5"/>
        <path d="M55 45v23m0-19 5-7h27l6 7m-29 0v17m20-17v17M51 68h43" fill="#f0d3a2"/>
        <path d="m8 57 11-7 9 5-6 6Zm20 6 10-4 7 5-6 5Z" fill="#a4aaa0"/>
        <path d="M67 80q8-8 15-1l6-4v8l-6-3" fill="#7fadb7" stroke="none"/>
        <Tree x={17} y={27} scale={.65}/>
      </> : type === 'forest' ? <>
        <path d="M5 65q39-21 109 1v14H5Z" fill="#c2d0a9" stroke="none"/><path d="M8 77q32-23 98-8" stroke="#f1e7c9" strokeWidth="7" fill="none"/>
        <Tree x={17} y={31} scale={.8}/><Tree x={47} y={24} scale={.85}/><Tree x={96} y={34} scale={.95}/><Tree x={74} y={14} scale={.65}/>
        <g transform="translate(34 52)"><circle cx="4" cy="17" r="10" fill="none"/><circle cx="39" cy="17" r="10" fill="none"/><path d="m4 17 12-16 12 16H4m12-16 8-2 15 18m-19-23h9m-1 23 6-24 7 2" fill="none" stroke="#ad7556" strokeWidth="2"/></g>
      </> : type === 'crossing' ? <>
        <path d="m5 75 106-18m-105 8 104-18" stroke="#8c7a64" strokeWidth="3"/>{[18,36,54,72,90].map(x=><path key={x} d={`m${x} 59 4 17`} stroke="#b3a083" strokeWidth="3"/>)}
        <path d="M37 58V16m-10 6 20 13m-20 0 20-13" fill="none" stroke="#6e6252" strokeWidth="3"/>
        <path d="m27 22 20 13m-20 0 20-13" stroke="#e2b866" strokeWidth="2"/><path d="M29 42h17v7H29Z" fill="#6a6660"/><circle cx="33" cy="45" r="2" fill="#c9755b"/><circle cx="42" cy="45" r="2" fill="#c9755b"/>
        <path d="M64 17v43m-7-5 47-5" stroke="#9a8164"/><Tree x={98} y={21} scale={.55}/>
      </> : type === 'station' ? <>
        <Waves/><path d="M6 67q43-18 109-13" fill="none" stroke="#caaf84" strokeWidth="10"/>
        <path d="M27 59V32h56v23M20 33l36-16 37 16Z" fill="#dab17e"/><path d="M25 34h62m-54 7h13v13H33m20-13h13v13H53m20-13h7" fill="#e7ece1"/>
        <path d="m5 68 110-14m-110 9 110-14" stroke="#6d6255" strokeWidth="2.5"/>
        <path d="m18 61 1 10m17-13 1 10m17-12 1 10m17-12 1 10m17-13 1 10" stroke="#8a7860"/>
        <Tree x={103} y={20} scale={.6}/>
      </> : type === 'hotel' ? <Hotel/> : type === 'city' || type === 'home' ? <>
        <Tree x={15} y={42} scale={.65}/><Tree x={105} y={44} scale={.6}/>
        <path d="M24 72V42h72v30M17 43l43-23 43 23Z" fill="#dfbd8b"/><path d="M20 43h80M29 49v21m15-21v21m16-21v21m16-21v21m15-21v21" fill="none"/><path d="M18 74h85m-80 5h75" stroke="#ac9473"/>
        <path d="M48 25V13h24v12M45 14h30l-5-6H50Z" fill="#bd8f66"/>
      </> : type === 'road' ? <>
        <path d="M4 64 31 17 61 62 81 25 115 66" fill="#a8b795"/><path d="M11 79q20-38 45-30t50 28" fill="none" stroke="#eee4cb" strokeWidth="12"/><path d="M11 79q20-38 45-30t50 28" fill="none" stroke="#ae9c83" strokeDasharray="5 7"/><Tree x={16} y={36} scale={.55}/>
      </> : <>
        <path d="M19 71V31h82v40" fill="#dec49b"/><path d="M14 30h92v13H14Z" fill="#b88764"/>{[18,36,54,72,90].map(x=><path key={x} d={`M${x} 31v12h9V31`} fill="#f7ebcf" stroke="none"/>)}
        <path d="M24 64h72v9H24Z" fill="#c09f75"/>
        {type === 'bun' ? <>{[39,60,81].map(x=><g key={x}><path d={`M${x-12} 60q-2-18 12-21 14 3 12 21Z`} fill="#f9edcf"/><path d={`m${x-3} 46 3-5 3 5`} fill="none"/></g>)}</> : <>{[37,57,77].map(x=><path key={x} d={`M${x} 47h15v14H${x}Z`} fill="#d7ab66"/>)}<path d="m39 50 9 6m12-6 8 6m12-6 8 6M44 18q-4-6 0-10m18 10q-4-6 0-10" fill="none"/></>}
        <Tree x={10} y={43} scale={.55}/>
      </>}
    </g>
  </svg>;
}
