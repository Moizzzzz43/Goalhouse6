export default function JerseyArt({ product, large=false }) {
 const {color,accent,club,number,player}=product;
 return <div className={`jersey-art ${large?'jersey-large':''}`} style={{'--shirt':color,'--accent':accent}} role="img" aria-label={`${club} inspired jersey illustration`}>
  <svg viewBox="0 0 320 330" aria-hidden="true"><defs><linearGradient id={`shade-${product.id}`} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".12"/><stop offset=".5" stopColor="#fff" stopOpacity=".13"/><stop offset="1" stopColor="#000" stopOpacity=".12"/></linearGradient></defs>
  <path d="M105 35 62 54 20 105l39 43 25-22v160q0 12 13 12h126q13 0 13-12V126l25 22 39-43-42-51-43-19q-12 29-55 29t-55-29Z" fill="var(--shirt)" stroke="rgba(0,0,0,.2)" strokeWidth="3"/>
  <path d="M105 35 62 54 20 105l39 43 25-22v160q0 12 13 12h126q13 0 13-12V126l25 22 39-43-42-51-43-19q-12 29-55 29t-55-29Z" fill={`url(#shade-${product.id})`}/>
  <path d="M105 35q12 29 55 29t55-29" fill="none" stroke="var(--accent)" strokeWidth="7"/><path d="M160 68v215" stroke="var(--accent)" strokeOpacity=".35" strokeWidth="2"/>
  <path d="M61 148h23v145H72q-13 0-13-12Z M236 148h23v133q0 12-13 12h-10Z" fill="var(--accent)" opacity=".28"/>
  <text x="160" y="112" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="2" fill="var(--accent)">{club.toUpperCase().slice(0,18)}</text>
  <text x="160" y="205" textAnchor="middle" fontSize="70" fontWeight="900" fontFamily="Arial" fill="var(--accent)" opacity=".95">{number}</text>
  <text x="160" y="229" textAnchor="middle" fontSize="10" fontWeight="800" letterSpacing="1.5" fill="var(--accent)">{player.toUpperCase()}</text>
  <path d="M105 35 80 46l-8 22 24 17 22-28M215 35l25 11 8 22-24 17-22-28" fill="none" stroke="var(--accent)" strokeWidth="3" opacity=".7"/>
 </svg></div>;
}