// Scene in isometric coordinates, with three independent circuit boards.
const pins = Array.from({length: 12}, (_, i) => i * 13 + 19);
export default function Chip() {
  return <svg className="chip" viewBox="-310 -265 620 530" aria-hidden="true">
    <defs>
      <linearGradient id="top" x2="1" y2="1">
        <stop stopColor="#284943"/><stop offset=".54" stopColor="#10242a"/><stop offset="1" stopColor="#1c333c"/>
      </linearGradient>
      <linearGradient id="edge">
        <stop stopColor="#173039"/><stop offset=".49" stopColor="#25444a"/><stop offset=".5" stopColor="#09151c"/><stop offset="1" stopColor="#132831"/>
      </linearGradient>
      <pattern id="grid" width="48" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 14L24 0 48 14 24 28Z" fill="none" stroke="#74e6ce" strokeOpacity=".13"/>
      </pattern>
      <g id="traces" fill="none" stroke="currentColor">
        {[-1,1].map(s => <g key={s} transform={`scale(${s} 1)`}>
          {[-1,1].map(t => <g key={t} transform={`scale(1 ${t})`}>
            {[0,1,2,3,4].map(i => <g key={i} transform={`translate(${-i*22} ${i*13})`}>
              <path d={`M130 0l76 44h${24+i*7}l44 26`} opacity=".55"/>
              <circle cx={274+i*7} cy="70" r="3" fill="#09121b"/>
            </g>)}
          </g>)}
        </g>)}
      </g>
    </defs>
    <path fill="url(#grid)" d="M-310 -265h620v530h-620z"/>
    <use href="#traces" y="58"/>
    {[83,0,-83].map((y,i) => <g key={y} transform={`translate(0 ${y})`} strokeLinejoin="round">
      <path d="M-178 0v19L0 122 178 19V0" fill="url(#edge)" stroke="#51847f"/>
      {[-1,1].map(s => <g key={s} transform={`scale(${s} 1)`}>
        {pins.map(x => <path key={x} d={`M${x} ${106-x*.58}v12l7 4`} stroke="#89c5b9" strokeWidth="3" fill="none"/>)}
      </g>)}
      <path d="M-178 0L0 -103 178 0 0 103Z" fill="url(#top)" stroke="#83fada" strokeWidth="2"/>
      <path d="M-157 0L0 -91 157 0 0 91Z" fill="none" stroke="#6deaca" strokeDasharray="2 5"/>
      {i===2 && <g transform="matrix(1 .58 -1 .58 0 0)">
        <rect x="-63" y="-63" width="126" height="126" rx="9" stroke="#69cebc" fill="#10212a"/>
        <text textAnchor="middle" y="17" fontFamily="Consolas,monospace" fontSize="52" fontWeight="bold" fill="#87ffcf">&lt;/&gt;</text>
      </g>}
    </g>)}
  </svg>;
}