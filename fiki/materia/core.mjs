export function shuffle(items,rng=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function selectQuestions(bank,topic,mode){const pool=bank.filter(q=>topic==='all'||q.t===Number(topic));if(mode==='review')return shuffle(pool);if(topic!=='all')return shuffle(pool).slice(0,mode==='exam'?25:20);return shuffle([0,1,2,3,4].flatMap(t=>shuffle(pool.filter(q=>q.t===t)).slice(0,mode==='exam'?5:4)))}
export const grade=results=>results.length?10*results.filter(r=>r.ok).length/results.length:0;
