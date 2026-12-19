import type{Stop}from'../data/trip';
export function orderedStops(stops:Stop[],order?:string[]){const ids=[...new Set([...(order||[]),...stops.map(s=>s.id)])];return ids.map(id=>stops.find(s=>s.id===id)).filter((s):s is Stop=>!!s)}
export function selectedDay(search:string){const n=Number(new URLSearchParams(search).get('day'));return [1,2,3].includes(n)?n:1}
export function mapUrl(query:string){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query)}
export function overlapIds(stops:Stop[]){const found=new Set<string>();for(let i=0;i<stops.length;i++)for(let j=i+1;j<stops.length;j++){const a=stops[i],b=stops[j];if(a.time&&a.end&&b.time&&b.end&&a.time<b.end&&b.time<a.end){found.add(a.id);found.add(b.id)}}return found}
export function moveStop(stops:Stop[],index:number,delta:number){const next=[...stops];const target=index+delta;if(target<0||target>=next.length)return next;[next[index],next[target]]=[next[target],next[index]];return next}
export function validRange(start:string,end:string){return (!start||/^([01]\d|2[0-3]):[0-5]\d$/.test(start))&&(!end||!!start&&/^([01]\d|2[0-3]):[0-5]\d$/.test(end)&&end>start)}
