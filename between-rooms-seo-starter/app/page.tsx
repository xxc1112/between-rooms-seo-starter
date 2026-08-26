import Link from 'next/link';

const facts = [['Release window', 'August 2026'], ['Developer', 'Viis'], ['Platform', 'Windows PC'], ['Mode', 'Single-player']];
const startCards = [
  ['01', 'Beginner Guide', 'A spoiler-light orientation to exploration, observation, and the game’s shifting home.'],
  ['02', 'How the loop works', 'Each day reveals a new side of an increasingly unpredictable reality.'],
  ['03', 'System Requirements', 'Check the published minimum and recommended PC specifications before launch.'],
  ['04', 'Official Updates', 'Use Steam for release timing, announcements, and verified developer information.'],
];

export default function Home() {
  return <main>
    <nav className="nav shell" aria-label="Primary navigation">
      <Link href="/" className="brand"><span className="brandMark">BR</span><span>BETWEEN ROOMS</span></Link>
      <div className="navLinks"><Link href="/guide">Guide</Link><Link href="/system-requirements">PC Specs</Link><a href="https://store.steampowered.com/app/5099930/" target="_blank" rel="noreferrer">Steam ↗</a></div>
    </nav>
    <section className="hero shell">
      <div className="heroCopy"><p className="eyebrow">Independent fan-made launch guide</p><h1>Some rooms<br/><em>remember you.</em></h1><p className="lede">BETWEEN ROOMS is an upcoming surreal first-person psychological horror game in which a familiar home gradually becomes strange and unpredictable. Explore, observe, and question what you see.</p><div className="actions"><Link className="button primary" href="/guide">Start the beginner guide</Link><a className="button ghost" href="https://store.steampowered.com/app/5099930/" target="_blank" rel="noreferrer">Wishlist on Steam</a></div></div>
      <div className="doorScene" aria-label="Abstract illustration of a glowing doorway"><div className="grain"/><div className="door"><span/></div><p>EXPLORE · OBSERVE · DOUBT</p></div>
    </section>
    <section className="factStrip shell" aria-label="Verified game facts">{facts.map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</section>
    <section className="section shell"><div className="sectionHead"><div><p className="eyebrow">Start here</p><h2>Your first steps<br/>between the rooms</h2></div><p>Built only from information currently published by the developer. Unconfirmed mechanics, walkthrough claims, and release-day details are intentionally omitted.</p></div><div className="cardGrid">{startCards.map(([number,title,copy],index)=><article className="guideCard" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p>{index===0?<Link href="/guide">Read guide →</Link>:index===2?<Link href="/system-requirements">Check specs →</Link>:<a href="https://store.steampowered.com/app/5099930/" target="_blank" rel="noreferrer">Official source ↗</a>}</article>)}</div></section>
    <section className="about shell"><p className="eyebrow">What is BETWEEN ROOMS?</p><div className="aboutGrid"><h2>A familiar home.<br/>A reality coming undone.</h2><div><p>According to its official Steam page, BETWEEN ROOMS is a surreal first-person horror game where familiar spaces transform into something completely different. Players explore rooms, pay attention to details, and search for answers as reality blends with dreams.</p><p>This independent guide keeps speculation clearly separated from verified facts while the game is still unreleased.</p></div></div></section>
    <footer className="footer shell"><div><Link href="/" className="brand"><span className="brandMark">BR</span><span>BETWEEN ROOMS GUIDE</span></Link><p>An independent fan resource. Not affiliated with Viis or Valve.</p></div><div><p>Official source</p><a href="https://store.steampowered.com/app/5099930/" target="_blank" rel="noreferrer">Steam store page ↗</a></div><div><p>Site</p><Link href="/guide">Beginner guide</Link><Link href="/system-requirements">System requirements</Link></div></footer>
  </main>;
}
