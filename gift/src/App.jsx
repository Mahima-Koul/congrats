import { useState, useEffect, useRef } from "react";

const EMOJIS = ["🎉", "⭐", "🔥", "🏆", "✨", "🎊", "💫", "🌟"];
const COLORS = ["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43","#54a0ff","#ff6b81"];

function Particle({ x, y, color, emoji, id }) {
  const style = {
    position: "fixed",
    left: x,
    top: y,
    fontSize: Math.random() * 20 + 14 + "px",
    pointerEvents: "none",
    zIndex: 9999,
    animation: `fall-${id % 4} ${Math.random() * 2 + 2}s ease-out forwards`,
    color,
  };
  return <span style={style}>{emoji}</span>;
}

function usePartyMode() {
  const [particles, setParticles] = useState([]);
  const counterRef = useRef(0);

  const burst = (count = 30) => {
    const newP = Array.from({ length: count }, (_, i) => ({
      id: counterRef.current++,
      x: Math.random() * window.innerWidth,
      y: -30,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }));
    setParticles(p => [...p, ...newP]);
    setTimeout(() => setParticles(p => p.filter(x => !newP.find(n => n.id === x.id))), 4000);
  };

  return { particles, burst };
}

const FACTS = [
  "You're literally in the top tier now 🧠",
  "Class 11 hits different — and you hit back harder 💪",
  "Einstein once failed a class. You didn't. So… 😎",
  "Bro cooked and didn't even tell us 🍳",
  "The universe had to work overtime to make someone this smart 🌌",
  "Your neurons are absolutely built different ⚡",
];

const SUBJECTS = [
  { name: "Physics", grade: "A+", icon: "⚛️", color: "#4d96ff" },
  { name: "Maths", grade: "A+", icon: "∑", color: "#c77dff" },
  { name: "Chemistry", grade: "A+", icon: "🧪", color: "#6bcb77" },
  { name: "English", grade: "A+", icon: "📖", color: "#ffd93d" },
  { name: "CS", grade: "A+", icon: "💻", color: "#ff6b6b" },
];

export default function App() {
  const { particles, burst } = usePartyMode();
  const [revealed, setRevealed] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [cardFlips, setCardFlips] = useState({});
  const [stars, setStars] = useState([]);
  const [phase, setPhase] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    setStars(Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 1.5,
    })));
  }, []);

  useEffect(() => {
  audioRef.current = new Audio("No Competition.mp3");
  audioRef.current.loop = true;
  audioRef.current.volume = 0.5;
}, []);

  useEffect(() => {
    if (!revealed) return;
    burst(40);
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [revealed]);

  useEffect(() => {
    if (!revealed) return;
    const interval = setInterval(() => {
      setFactIndex(i => (i + 1) % FACTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [revealed]);

  const flipCard = (idx) => {
    setCardFlips(f => ({ ...f, [idx]: !f[idx] }));
    burst(15);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0a0a1a; min-height: 100vh; }
        @keyframes fall-0 { 0%{transform:translateY(0) rotate(0deg) scale(1);opacity:1} 100%{transform:translateY(110vh) rotate(720deg) scale(0.3);opacity:0} }
        @keyframes fall-1 { 0%{transform:translateY(0) rotate(0deg) translateX(0);opacity:1} 50%{transform:translateY(50vh) rotate(360deg) translateX(40px);opacity:0.8} 100%{transform:translateY(110vh) rotate(720deg) translateX(-20px);opacity:0} }
        @keyframes fall-2 { 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(110vh) scale(0.5) rotate(-540deg);opacity:0} }
        @keyframes fall-3 { 0%{transform:translateY(0) rotate(0);opacity:1} 33%{transform:translateY(33vh) rotate(200deg) translateX(60px);opacity:0.9} 66%{transform:translateY(66vh) rotate(400deg) translateX(-40px);opacity:0.5} 100%{transform:translateY(110vh) rotate(720deg);opacity:0} }
        @keyframes pulse-glow { 0%,100%{box-shadow:0 0 30px rgba(255,215,0,0.3)} 50%{box-shadow:0 0 60px rgba(255,215,0,0.7)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes twinkle { 0%,100%{opacity:0.2;transform:scale(0.8)} 50%{opacity:1;transform:scale(1.2)} }
        @keyframes slidein { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scalein { from{opacity:0;transform:scale(0.7)} to{opacity:1;transform:scale(1)} }
        @keyframes spin-slow { from{transform:rotate(0)} to{transform:rotate(360deg)} }
        @keyframes factslide { 0%{opacity:0;transform:translateX(-20px)} 15%,85%{opacity:1;transform:translateX(0)} 100%{opacity:0;transform:translateX(20px)} }
        @keyframes trophy-bounce { 0%,100%{transform:scale(1) rotate(0)} 25%{transform:scale(1.15) rotate(-5deg)} 75%{transform:scale(1.15) rotate(5deg)} }
        .star { position:fixed; border-radius:50%; background:white; animation:twinkle var(--d) var(--delay) ease-in-out infinite; }
        .reveal-btn { font-family:'Syne',sans-serif; font-size:1.4rem; font-weight:800; color:#0a0a1a; background:linear-gradient(135deg,#ffd700,#ffb300); border:none; padding:18px 52px; border-radius:60px; cursor:pointer; transition:transform 0.15s,box-shadow 0.15s; animation:pulse-glow 2s ease-in-out infinite; letter-spacing:1px; }
        .reveal-btn:hover { transform:scale(1.05); }
        .reveal-btn:active { transform:scale(0.97); }
        .card-wrap { perspective:1000px; width:160px; height:160px; cursor:pointer; flex-shrink:0; }
        .card-inner { width:100%; height:100%; position:relative; transform-style:preserve-3d; transition:transform 0.6s cubic-bezier(0.4,0,0.2,1); }
        .card-wrap.flipped .card-inner { transform:rotateY(180deg); }
        .card-face { position:absolute; inset:0; backface-visibility:hidden; border-radius:20px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; }
        .card-front { background:rgba(255,255,255,0.07); border:1.5px solid rgba(255,255,255,0.12); }
        .card-back { transform:rotateY(180deg); }
        .fact-box { animation:factslide 3s ease-in-out; }
        .trophy { display:inline-block; animation:trophy-bounce 2s ease-in-out infinite; }
        .grade-badge { font-family:'Syne',sans-serif; font-size:2.2rem; font-weight:800; }
      `}</style>

      {stars.map(s => (
        <div key={s.id} className="star" style={{
          left: s.x + "%", top: s.y + "%",
          width: s.size + "px", height: s.size + "px",
          "--d": s.duration + "s", "--delay": s.delay + "s",
        }} />
      ))}
      {particles.map(p => <Particle key={p.id} {...p} />)}

      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", color: "white", padding: "2rem", position: "relative", zIndex: 1, gap: "2rem" }}>

        {!revealed ? (
          <div style={{ textAlign: "center", animation: "float 3s ease-in-out infinite" }}>
            <div style={{ fontSize: "5rem", marginBottom: "1.5rem" }}>🎁</div>
            <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,6vw,3.5rem)", fontWeight: 800, color: "#ffd700", marginBottom: "1rem", lineHeight: 1.1 }}>
              Ashu, there's a<br/>surprise for you
            </h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1.1rem", marginBottom: "2.5rem" }}>
              tap it. just do it.
            </p>
            <button className="reveal-btn" onClick={() => {setRevealed(true); audioRef.current?.play();}}>
              open 🎊
            </button>
          </div>
        ) : (
          <>
            <div style={{ textAlign: "center", animation: "scalein 0.5s ease-out" }}>
              <div className="trophy" style={{ fontSize: "5rem" }}>🏆</div>
              <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2.2rem,7vw,4.5rem)", fontWeight: 800, lineHeight: 1.05, marginTop: "0.5rem" }}>
                <span style={{ color: "#ffd700" }}>YOU ATE</span><br />
                <span style={{ color: "white" }}>Class 11 up</span>
              </h1>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.1rem", marginTop: "0.75rem" }}>
                and left absolutely zero crumbs 🍽️
              </p>
            </div>

            {phase >= 1 && (
              <div style={{ background: "rgba(255,215,0,0.08)", border: "1.5px solid rgba(255,215,0,0.3)", borderRadius: "20px", padding: "1.5rem 2.5rem", textAlign: "center", animation: "slidein 0.5s ease-out", maxWidth: 480 }}>
                <div key={factIndex} className="fact-box" style={{ fontSize: "1.15rem", color: "#ffe066", fontWeight: 500 }}>
                  {FACTS[factIndex]}
                </div>
              </div>
            )}

            {phase >= 2 && (
              <div style={{ animation: "slidein 0.5s ease-out", width: "100%", maxWidth: 600 }}>
                <p style={{ textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: "0.9rem", marginBottom: "1rem", letterSpacing: "2px", textTransform: "uppercase" }}>tap each card 👇</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
                  {SUBJECTS.map((s, i) => (
                    <div key={i} className={`card-wrap ${cardFlips[i] ? "flipped" : ""}`} onClick={() => flipCard(i)}>
                      <div className="card-inner">
                        <div className="card-face card-front">
                          <span style={{ fontSize: "2.5rem" }}>{s.icon}</span>
                          <span style={{ fontWeight: 600, fontSize: "0.9rem", color: "rgba(255,255,255,0.7)" }}>{s.name}</span>
                          <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>tap!</span>
                        </div>
                        <div className="card-face card-back" style={{ background: s.color }}>
                          <span className="grade-badge" style={{ color: "#0a0a1a" }}>{s.grade}</span>
                          <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(0,0,0,0.55)" }}>{s.name}</span>
                          <span style={{ fontSize: "1.2rem" }}>🔥</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {phase >= 3 && (
              <div style={{ animation: "slidein 0.5s ease-out", textAlign: "center", maxWidth: 500 }}>
                <div style={{ fontSize: "1.5rem", fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "white", lineHeight: 1.4 }}>
                  From your sister, with 100%<br/>
                  <span style={{ color: "#ff6b81" }}>love and zero chill 💖</span>
                </div>
                <p style={{ marginTop: "1rem", color: "rgba(255,255,255,0.35)", fontSize: "0.9rem" }}>
                  Ab 12th me bhi phodna ha!! ✨
                </p>
                <button onClick={() => burst(50)} style={{ marginTop: "1.5rem", background: "transparent", border: "1.5px solid rgba(255,255,255,0.2)", color: "white", padding: "10px 28px", borderRadius: "40px", cursor: "pointer", fontSize: "1rem", fontFamily: "'DM Sans',sans-serif", transition: "all 0.2s" }}
                  onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.08)"}
                  onMouseLeave={e => e.target.style.background = "transparent"}>
                  more confetti? 🎉
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}