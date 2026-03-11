import { useState, useEffect, useCallback } from "react";

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Darkness cannot drive out darkness; only light can do that.", author: "Martin Luther King Jr." },
  { text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.", author: "Mother Teresa" },
  { text: "When you reach the end of your rope, tie a knot in it and hang on.", author: "Franklin D. Roosevelt" },
  { text: "Always remember that you are absolutely unique. Just like everyone else.", author: "Margaret Mead" },
  { text: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson" },
  { text: "You will face many defeats in life, but never let yourself be defeated.", author: "Maya Angelou" },
  { text: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
  { text: "In the end, it's not the years in your life that count. It's the life in your years.", author: "Abraham Lincoln" },
  { text: "Never let the fear of striking out keep you from playing the game.", author: "Babe Ruth" },
  { text: "Life is either a daring adventure or nothing at all.", author: "Helen Keller" },
  { text: "Many of life's failures are people who did not realize how close they were to success when they gave up.", author: "Thomas A. Edison" },
  { text: "You have brains in your head. You have feet in your shoes. You can steer yourself any direction you choose.", author: "Dr. Seuss" },
  { text: "If life were predictable it would cease to be life, and be without flavor.", author: "Eleanor Roosevelt" },
  { text: "If you look at what you have in life, you'll always have more.", author: "Oprah Winfrey" },
  { text: "If you set your goals ridiculously high and it's a failure, you will fail above everyone else's success.", author: "James Cameron" },
];

const gradients = [
  ["#0f0c29", "#302b63", "#24243e"],
  ["#134e5e", "#71b280", "#1a1a2e"],
  ["#1a1a2e", "#16213e", "#0f3460"],
  ["#2d1b69", "#11998e", "#1a1a2e"],
  ["#0f2027", "#203a43", "#2c5364"],
  ["#1f1c2c", "#928dab", "#1f1c2c"],
  ["#0d0d0d", "#1a0533", "#0d0d0d"],
  ["#16222a", "#3a6073", "#16222a"],
];

const accentColors = [
  "#e8ff8b", "#80ffdb", "#ff6b6b", "#ffd93d", "#c77dff", "#4cc9f0", "#f72585", "#43aa8b"
];

export default function QuoteGenerator() {
  const [current, setCurrent] = useState(0);
  const [gradientIdx, setGradientIdx] = useState(0);
  const [accentIdx, setAccentIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [liked, setLiked] = useState(new Set());
  const [copied, setCopied] = useState(false);
  const [particles, setParticles] = useState([]);
  const [showLikeAnim, setShowLikeAnim] = useState(false);

  useEffect(() => {
    const p = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 6 + 4,
    }));
    setParticles(p);
  }, []);

  const nextQuote = useCallback(() => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(prev => {
        let next;
        do { next = Math.floor(Math.random() * quotes.length); } while (next === prev);
        return next;
      });
      setGradientIdx(Math.floor(Math.random() * gradients.length));
      setAccentIdx(Math.floor(Math.random() * accentColors.length));
      setAnimating(false);
    }, 400);
  }, [animating]);

  const toggleLike = () => {
    setLiked(prev => {
      const n = new Set(prev);
      n.has(current) ? n.delete(current) : n.add(current);
      return n;
    });
    if (!liked.has(current)) {
      setShowLikeAnim(true);
      setTimeout(() => setShowLikeAnim(false), 700);
    }
  };

  const copyQuote = () => {
    navigator.clipboard.writeText(`"${quotes[current].text}" — ${quotes[current].author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const share = () => {
    if (navigator.share) {
      navigator.share({ text: `"${quotes[current].text}" — ${quotes[current].author}` });
    } else {
      copyQuote();
    }
  };

  const [bg1, bg2, bg3] = gradients[gradientIdx];
  const accent = accentColors[accentIdx];

  return (
    <div style={{
      minHeight: "100vh",
      background: `radial-gradient(ellipse at top left, ${bg1}, transparent 60%), radial-gradient(ellipse at bottom right, ${bg2}, transparent 60%), radial-gradient(ellipse at center, ${bg3}, #0a0a0a 80%)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      transition: "background 0.8s ease",
      position: "relative",
      overflow: "hidden",
      padding: "20px",
    }}>

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: `${p.size}px`,
          height: `${p.size}px`,
          borderRadius: "50%",
          background: accent,
          opacity: 0.25,
          animation: `float ${p.duration}s ${p.delay}s ease-in-out infinite alternate`,
          pointerEvents: "none",
        }} />
      ))}

      {/* Decorative lines */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.015) 60px, rgba(255,255,255,0.015) 61px)`,
        pointerEvents: "none",
      }} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400&display=swap');
        @keyframes float { from { transform: translateY(0px) scale(1); } to { transform: translateY(-20px) scale(1.3); } }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeSlideOut { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(-20px); } }
        @keyframes heartPop { 0% { transform: scale(1); } 40% { transform: scale(1.6); } 70% { transform: scale(0.9); } 100% { transform: scale(1.1); } }
        @keyframes ripple { 0% { transform: scale(0); opacity: 0.6; } 100% { transform: scale(4); opacity: 0; } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .quote-text {
          animation: fadeSlideIn 0.5s cubic-bezier(.16,1,.3,1) both;
          font-family: 'Playfair Display', serif;
        }
        .quote-text.out {
          animation: fadeSlideOut 0.4s ease forwards;
        }
        .new-quote-btn:hover { transform: translateY(-2px); }
        .new-quote-btn:active { transform: translateY(1px) scale(0.98); }
        .icon-btn:hover { transform: scale(1.15); }
        .icon-btn:active { transform: scale(0.9); }
      `}</style>

      {/* Card */}
      <div style={{
        position: "relative",
        maxWidth: "680px",
        width: "100%",
        padding: "clamp(32px, 6vw, 60px) clamp(28px, 6vw, 56px)",
        borderRadius: "28px",
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        border: `1px solid rgba(255,255,255,0.1)`,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.05), 0 40px 80px rgba(0,0,0,0.5), 0 0 60px ${accent}18`,
        zIndex: 1,
      }}>

        {/* Top accent line */}
        <div style={{
          position: "absolute", top: 0, left: "10%", right: "10%", height: "2px",
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          borderRadius: "2px",
          animation: "shimmer 3s linear infinite",
          backgroundSize: "200% 100%",
        }} />

        {/* Quote number badge */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: "32px",
        }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "12px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: accent,
            opacity: 0.8,
          }}>Quote of the moment</span>
          <span style={{
            fontFamily: "monospace",
            fontSize: "11px",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "1px",
          }}>{String(current + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}</span>
        </div>

        {/* Big quotation mark */}
        <div style={{
          position: "absolute",
          top: "70px",
          left: "40px",
          fontSize: "180px",
          lineHeight: 1,
          color: accent,
          opacity: 0.06,
          fontFamily: "'Playfair Display', serif",
          pointerEvents: "none",
          userSelect: "none",
          transition: "color 0.6s ease",
        }}>"</div>

        {/* Quote text */}
        <div className={`quote-text ${animating ? "out" : ""}`} style={{
          fontSize: "clamp(20px, 3.5vw, 28px)",
          lineHeight: 1.6,
          color: "rgba(255,255,255,0.92)",
          marginBottom: "28px",
          minHeight: "120px",
          display: "flex",
          alignItems: "center",
          fontStyle: "italic",
          fontWeight: 400,
          letterSpacing: "0.01em",
          position: "relative",
          zIndex: 1,
        }}>
          {quotes[current].text}
        </div>

        {/* Divider */}
        <div style={{
          width: "48px", height: "2px",
          background: `linear-gradient(90deg, ${accent}, transparent)`,
          marginBottom: "20px",
          transition: "background 0.6s ease",
        }} />

        {/* Author */}
        <div className={`quote-text ${animating ? "out" : ""}`} style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(16px, 2.5vw, 20px)",
          color: accent,
          fontWeight: 300,
          letterSpacing: "1.5px",
          marginBottom: "40px",
          transition: "color 0.6s ease",
          animationDelay: "0.06s",
        }}>
          — {quotes[current].author}
        </div>

        {/* Actions row */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>

          {/* New Quote Button */}
          <button className="new-quote-btn" onClick={nextQuote} disabled={animating} style={{
            position: "relative",
            overflow: "hidden",
            flex: 1,
            minWidth: "160px",
            padding: "16px 28px",
            borderRadius: "14px",
            border: "none",
            background: accent,
            color: "#0a0a0a",
            fontFamily: "'Playfair Display', serif",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "0.5px",
            cursor: animating ? "not-allowed" : "pointer",
            transition: "all 0.25s cubic-bezier(.16,1,.3,1)",
            boxShadow: `0 4px 24px ${accent}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}>
            <span style={{ fontSize: "18px" }}>✦</span>
            New Quote
          </button>

          {/* Like */}
          <button className="icon-btn" onClick={toggleLike} title="Like" style={{
            width: "52px", height: "52px",
            borderRadius: "14px",
            border: `1px solid rgba(255,255,255,0.12)`,
            background: liked.has(current) ? `${accent}22` : "rgba(255,255,255,0.04)",
            color: liked.has(current) ? accent : "rgba(255,255,255,0.5)",
            fontSize: "20px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: showLikeAnim ? "heartPop 0.7s cubic-bezier(.36,.07,.19,.97)" : "none",
            boxShadow: liked.has(current) ? `0 0 20px ${accent}30` : "none",
          }}>
            {liked.has(current) ? "♥" : "♡"}
          </button>

          {/* Copy */}
          <button className="icon-btn" onClick={copyQuote} title="Copy" style={{
            width: "52px", height: "52px",
            borderRadius: "14px",
            border: `1px solid rgba(255,255,255,0.12)`,
            background: copied ? `${accent}22` : "rgba(255,255,255,0.04)",
            color: copied ? accent : "rgba(255,255,255,0.5)",
            fontSize: "18px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {copied ? "✓" : "⎘"}
          </button>

          {/* Share */}
          <button className="icon-btn" onClick={share} title="Share" style={{
            width: "52px", height: "52px",
            borderRadius: "14px",
            border: `1px solid rgba(255,255,255,0.12)`,
            background: "rgba(255,255,255,0.04)",
            color: "rgba(255,255,255,0.5)",
            fontSize: "18px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>↗</button>
        </div>

        {/* Liked count */}
        {liked.size > 0 && (
          <div style={{
            marginTop: "20px",
            fontSize: "12px",
            color: "rgba(255,255,255,0.3)",
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "1px",
            textAlign: "center",
          }}>
            {liked.size} quote{liked.size > 1 ? "s" : ""} liked
          </div>
        )}

        {/* Bottom accent */}
        <div style={{
          position: "absolute", bottom: 0, left: "20%", right: "20%", height: "1px",
          background: `linear-gradient(90deg, transparent, ${accent}44, transparent)`,
          transition: "background 0.6s ease",
        }} />
      </div>
    </div>
  );
}