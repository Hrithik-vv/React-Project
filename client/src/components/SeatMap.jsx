import React, {useState, useEffect} from 'react';

export default function SeatMap({seatsMap, onSelect, initialSelected=[]}) {
  // seatsMap: object {A1: "available", A2: "booked", ...}
  const [selected, setSelected] = useState(new Set(initialSelected));

  useEffect(()=> setSelected(new Set(initialSelected)), [initialSelected]);

  const seatRows = {}; // group seats by row letter
  Object.keys(seatsMap).forEach(s=>{
    const row = s.match(/^[A-Z]+/)[0];
    if(!seatRows[row]) seatRows[row]=[];
    seatRows[row].push(s);
  });
  Object.keys(seatRows).forEach(r => seatRows[r].sort((a,b)=> {
    const na = parseInt(a.match(/\d+$/)[0],10);
    const nb = parseInt(b.match(/\d+$/)[0],10);
    return na-nb;
  }));

  const toggle = (s) => {
    if(seatsMap[s] !== 'available') return;
    const next = new Set(selected);
    if(next.has(s)) next.delete(s); else next.add(s);
    setSelected(next);
    onSelect(Array.from(next));
  }

  return (
    <div className="seatmap">
      {Object.keys(seatRows).map(row=> (
        <div key={row} className="flex items-center gap-2 mb-2">
          <div style={{width:24,fontWeight:600}}>{row}</div>
          {seatRows[row].map(s => {
            const state = seatsMap[s];
            const isSel = selected.has(s);
            const baseClass = "w-8 h-8 flex items-center justify-center border rounded cursor-pointer";
            let cls = baseClass;
            if(state==='booked') cls += ' bg-gray-500 cursor-not-allowed';
            else if(state==='locked') cls += ' bg-yellow-300';
            else if(isSel) cls += ' bg-green-500';
            else cls += ' bg-white';
            return <div key={s} className={cls} onClick={()=> toggle(s)}>{s.replace(row,'')}</div>
          })}
        </div>
      ))}
    </div>
  )
}
