'use client';
import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// COMPLETE DESIGN CASE STUDY — Kōhi Roasters
// Process + System + Wireframes + Live Prototype in Mockups
// ============================================================

const SECTIONS = [
  { id: "brief", label: "01 — Brief" },
  { id: "assumptions", label: "02 — Assumptions" },
  { id: "users", label: "03 — Users" },
  { id: "journey", label: "04 — Journey" },
  { id: "ia", label: "05 — Information Architecture" },
  { id: "darktheme", label: "06 — Dark Theme" },
  { id: "interactions", label: "07 — Interactions" },
  { id: "responsive", label: "08 — Responsive" },
  { id: "decisions", label: "09 — Decisions" },
  { id: "userflow", label: "10 — User Flow" },
  { id: "wireframes", label: "11 — Wireframes" },
  { id: "system", label: "12 — Design System" },
  { id: "components", label: "13 — Component Library" },
  { id: "prototype", label: "14 — Live Prototype" },
];

const PRODUCTS = [
  { id: 1, title: "Kyoto Morning Blend", price: 24.00,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=700&fit=crop&crop=center",
    gallery: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&h=900&fit=crop&crop=center"],
    description: "A harmonious blend of Ethiopian Yirgacheffe and Colombian Huila beans. Light-roasted to preserve delicate floral notes with a clean, bright finish reminiscent of a quiet Kyoto morning.",
    properties: { Origin: "Ethiopia & Colombia", Roast: "Light", Process: "Washed", Altitude: "1,800–2,200m", Tasting: "Jasmine, bergamot, honey" },
    colors: ["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"], colorNames: ["Noir", "Roasted Umber", "Forest", "Indigo"] },
  { id: 2, title: "Wabi-Sabi Espresso", price: 28.00,
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=600&h=700&fit=crop&crop=center",
    gallery: ["https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&h=900&fit=crop&crop=center"],
    description: "Embracing imperfection. A bold espresso blend with natural processed Brazilian and Sumatran beans.",
    properties: { Origin: "Brazil & Sumatra", Roast: "Medium-Dark", Process: "Natural", Altitude: "1,200–1,600m", Tasting: "Dark chocolate, cedar, brown sugar" },
    colors: ["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"], colorNames: ["Noir", "Roasted Umber", "Forest", "Indigo"] },
  { id: 3, title: "Sakura Season Filter", price: 32.00,
    image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=600&h=700&fit=crop&crop=center",
    gallery: ["https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&h=900&fit=crop&crop=center"],
    description: "Limited seasonal release. Single-origin Kenyan AA beans with extraordinary complexity.",
    properties: { Origin: "Kenya AA", Roast: "Light", Process: "Washed", Altitude: "1,700–2,000m", Tasting: "Blackcurrant, grapefruit, raw honey" },
    colors: ["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"], colorNames: ["Noir", "Roasted Umber", "Forest", "Indigo"] },
  { id: 4, title: "Zen Garden Decaf", price: 26.00,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=600&h=700&fit=crop&crop=center",
    gallery: ["https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=800&h=900&fit=crop&crop=center"],
    description: "Stillness in a cup. Swiss Water processed Colombian decaf that retains full flavor integrity.",
    properties: { Origin: "Colombia", Roast: "Medium", Process: "Swiss Water Decaf", Altitude: "1,500–1,900m", Tasting: "Caramel, hazelnut, vanilla" },
    colors: ["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"], colorNames: ["Noir", "Roasted Umber", "Forest", "Indigo"] },
  { id: 5, title: "Mono No Aware Pour Over", price: 36.00,
    image: "https://images.unsplash.com/photo-1501747315-124a0eaca060?w=600&h=700&fit=crop&crop=center",
    gallery: ["https://images.unsplash.com/photo-1501747315-124a0eaca060?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=800&h=900&fit=crop&crop=center"],
    description: "The beauty of transience. A rare Gesha varietal from Panama with extraordinary aromatic profile.",
    properties: { Origin: "Panama Gesha", Roast: "Light", Process: "Honey", Altitude: "1,600–1,800m", Tasting: "Tropical fruit, jasmine, champagne" },
    colors: ["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"], colorNames: ["Noir", "Roasted Umber", "Forest", "Indigo"] },
  { id: 6, title: "Komorebi Cold Brew", price: 22.00,
    image: "https://images.unsplash.com/photo-1461596830894-f81a588d952b?w=600&h=700&fit=crop&crop=center",
    gallery: ["https://images.unsplash.com/photo-1461596830894-f81a588d952b?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=900&fit=crop&crop=center","https://images.unsplash.com/photo-1504627298434-2119d32b7e97?w=800&h=900&fit=crop&crop=center"],
    description: "Sunlight through leaves. Specially ground for 18-hour cold extraction.",
    properties: { Origin: "Guatemala & Ethiopia", Roast: "Medium", Process: "Washed", Altitude: "1,400–1,800m", Tasting: "Stone fruit, milk chocolate, vanilla" },
    colors: ["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"], colorNames: ["Noir", "Roasted Umber", "Forest", "Indigo"] },
];

const themes = {
  light: {
    bg: "#F5F0EB", bgSecondary: "#FFFFFF", bgTertiary: "#EDE7DF",
    surface: "#FFFFFF", surfaceHover: "#FAF7F4",
    text: "#2C2520", textSecondary: "#7A6E63", textTertiary: "#A89B8F",
    accent: "#8B6E4E", accentLight: "#C4A882", accentSubtle: "rgba(139,110,78,0.08)",
    border: "rgba(44,37,32,0.08)", borderStrong: "rgba(44,37,32,0.15)",
    shadow: "0 1px 3px rgba(44,37,32,0.06), 0 8px 24px rgba(44,37,32,0.04)",
    cardShadow: "0 1px 2px rgba(44,37,32,0.05)",
    overlay: "rgba(245,240,235,0.92)", bannerBg: "#3C3229", bannerText: "#F5F0EB", tag: "rgba(139,110,78,0.1)",
  },
  dark: {
    bg: "#1A1612", bgSecondary: "#231F1A", bgTertiary: "#2C2620",
    surface: "#2C2620", surfaceHover: "#362F28",
    text: "#E8E0D6", textSecondary: "#A89B8F", textTertiary: "#7A6E63",
    accent: "#C4A882", accentLight: "#D4BC9A", accentSubtle: "rgba(196,168,130,0.1)",
    border: "rgba(232,224,214,0.06)", borderStrong: "rgba(232,224,214,0.12)",
    shadow: "0 1px 3px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.15)",
    cardShadow: "0 1px 3px rgba(0,0,0,0.2)",
    overlay: "rgba(26,22,18,0.95)", bannerBg: "#2C2620", bannerText: "#E8E0D6", tag: "rgba(196,168,130,0.12)",
  },
};

// ============================================================
// SCROLL REVEAL HOOK
// ============================================================
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay = 0, direction = "up" }) {
  const [ref, visible] = useReveal(0.1);
  const transforms = { up: "translateY(32px)", down: "translateY(-32px)", left: "translateX(40px)", right: "translateX(-40px)", none: "none" };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : transforms[direction],
      transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
    }}>{children}</div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [activeSection, setActiveSection] = useState("brief");
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      setScrollProgress(scrollTop / (scrollHeight - clientHeight || 1));
      const sectionEls = el.querySelectorAll("[data-section]");
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        const rect = sectionEls[i].getBoundingClientRect();
        const containerRect = el.getBoundingClientRect();
        if (rect.top - containerRect.top <= 120) {
          setActiveSection(sectionEls[i].dataset.section);
          break;
        }
      }
    };
    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = contentRef.current?.querySelector(`[data-section="${id}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(139,110,78,0.2); border-radius: 2px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes toastIn { from { opacity: 0; transform: translate(-50%, 20px); } to { opacity: 1; transform: translate(-50%, 0); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes expandLine { from { width: 0; } to { width: 100%; } }
        .hover-lift { transition: transform 0.3s, box-shadow 0.3s; }
        .hover-lift:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.3) !important; }
        .hover-glow { transition: all 0.3s; }
        .hover-glow:hover { background: rgba(196,168,130,0.08) !important; border-color: rgba(196,168,130,0.2) !important; }
        .color-swatch-hover { transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1); }
        .color-swatch-hover:hover { transform: scale(1.25) !important; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", background: "#1A1612", fontFamily: "'DM Sans', sans-serif", color: "#E8E0D6", overflow: "hidden" }}>

        {/* SIDEBAR */}
        <nav style={{ width: 240, borderRight: "1px solid rgba(232,224,214,0.06)", padding: "28px 0", display: "flex", flexDirection: "column", flexShrink: 0, background: "#161210", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: 240, height: 2, background: "rgba(196,168,130,0.1)" }}>
            <div style={{ height: "100%", background: "#C4A882", width: `${scrollProgress * 100}%`, transition: "width 0.15s ease" }} />
          </div>
          <div style={{ padding: "0 24px 24px", borderBottom: "1px solid rgba(232,224,214,0.06)", marginBottom: 16 }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 500, marginBottom: 4 }}>Design Process</div>
            <div style={{ fontSize: 10, color: "#7A6E63", letterSpacing: "0.08em", textTransform: "uppercase" }}>Kōhi Roasters Catalog</div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "0 12px" }}>
            {SECTIONS.map((sec) => (
              <button key={sec.id} onClick={() => scrollTo(sec.id)} style={{
                display: "block", width: "100%", textAlign: "left", padding: "8px 12px", marginBottom: 1,
                background: activeSection === sec.id ? "rgba(196,168,130,0.08)" : "transparent",
                border: "none", borderRadius: 6,
                color: activeSection === sec.id ? "#C4A882" : "#564E45",
                fontSize: 11.5, fontWeight: activeSection === sec.id ? 600 : 400,
                cursor: "pointer", transition: "all 0.25s ease", fontFamily: "'DM Sans', sans-serif",
              }}>{sec.label}</button>
            ))}
          </div>
          <div style={{ padding: "16px 24px 0", borderTop: "1px solid rgba(232,224,214,0.06)" }}>
            <div style={{ fontSize: 10, color: "#564E45", lineHeight: 1.6 }}>
              Designed by <span style={{ color: "#A89B8F" }}>Krishna Nihar</span><br />Product & New Media Designer
            </div>
          </div>
        </nav>

        {/* MAIN */}
        <main ref={contentRef} style={{ flex: 1, overflowY: "auto", scrollBehavior: "smooth" }}>

          {/* HERO */}
          <div style={{ padding: "72px 56px", minHeight: "65vh", display: "flex", flexDirection: "column", justifyContent: "center", borderBottom: "1px solid rgba(232,224,214,0.06)", position: "relative", overflow: "hidden" }}>
            {/* Decorative rings */}
            <div style={{ position: "absolute", right: -80, top: "50%", transform: "translateY(-50%)", width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.04)" }} />
            <div style={{ position: "absolute", right: -30, top: "50%", transform: "translateY(-50%)", width: 350, height: 350, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.06)", animation: "spin 120s linear infinite" }} />
            <div style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", width: 200, height: 200, borderRadius: "50%", border: "1px dashed rgba(196,168,130,0.08)" }} />
            {/* Floating dots */}
            {[{ x: "75%", y: "20%", d: 0 }, { x: "80%", y: "70%", d: 1.5 }, { x: "90%", y: "45%", d: 3 }].map((dot, i) => (
              <div key={i} style={{ position: "absolute", left: dot.x, top: dot.y, width: 4, height: 4, borderRadius: "50%", background: "#C4A882", opacity: 0.3, animation: `float 4s ease-in-out ${dot.d}s infinite` }} />
            ))}

            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C4A882", marginBottom: 24, animation: "fadeUp 0.6s ease 0.1s both" }}>
              Case Study — Design Process Document
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 56, fontWeight: 300, lineHeight: 1.08, marginBottom: 20, maxWidth: 600, animation: "fadeUp 0.6s ease 0.25s both" }}>
              Catalog Browsing<br /><em style={{ fontWeight: 400, fontStyle: "italic" }}>& Ordering</em>
            </h1>
            <p style={{ fontSize: 15, color: "#A89B8F", lineHeight: 1.8, maxWidth: 480, animation: "fadeUp 0.6s ease 0.4s both" }}>
              A specialty coffee e-commerce experience designed for mobile, tablet, and desktop. Light & dark themes. Warm, intentional, craft-forward.
            </p>

            {/* Animated stats */}
            <div style={{ display: "flex", gap: 32, marginTop: 48, animation: "fadeUp 0.6s ease 0.55s both", flexWrap: "wrap" }}>
              {[["Platform", "Mobile · Tablet · Desktop"], ["Themes", "Light & Dark"], ["Screens", "3 Core Views"], ["Animations", "7 Purposeful"], ["Duration", "48hrs"]].map(([l, v]) => (
                <div key={l} style={{ position: "relative" }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#564E45", marginBottom: 6 }}>{l}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#C4A882" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ============ 01 BRIEF ============ */}
          <Sec id="brief" n="01" title="Understanding the Brief">
            <Reveal><P>The assignment asks for a catalog browsing and ordering experience across mobile and tablet, with light and dark themes. The deeper question: can I demonstrate systematic design thinking while producing craft-level visual output?</P></Reveal>
            <Reveal delay={0.1}>
              <Callout emoji="🎯" title="What I'm actually being evaluated on">
                Information architecture under constraints, responsive design fluency, dark theme as a design system challenge (not color inversion), and purposeful animation that serves interaction — not decoration.
              </Callout>
            </Reveal>
            <Grid cols={2}>
              <Reveal delay={0.1}><Card title="Explicit Requirements" hoverable>
                <Li>Home with banner + CTA</Li><Li>Catalog grid view</Li><Li>Detail page (gallery, props, color, qty, order)</Li><Li>Light + Dark themes</Li><Li>Mobile primary, Tablet secondary</Li><Li>Minimum 4 screens with animation</Li>
              </Card></Reveal>
              <Reveal delay={0.2}><Card title="Implicit Expectations" hoverable>
                <Li>Coherent visual language across themes</Li><Li>Touch-first interaction patterns</Li><Li>Sensible information hierarchy</Li><Li>Component thinking (reusable patterns)</Li><Li>Micro-interactions & states</Li><Li>Frontend feasibility awareness</Li>
              </Card></Reveal>
            </Grid>
          </Sec>

          {/* ============ 02 ASSUMPTIONS ============ */}
          <Sec id="assumptions" n="02" title="Upfront Assumptions">
            <Reveal><P>Established constraints to focus the design direction and avoid generic output.</P></Reveal>
            <Grid cols={2}>
              {[
                { title: "Domain: Specialty Coffee", body: "Rather than generic products, I chose specialty coffee — a domain where storytelling matters as much as utility. Coffee buyers care about origin, process, tasting notes. This creates richer IA challenges." },
                { title: "Direction: Muji / Japanese Craft", body: "Warm minimalism. Not sterile-white, not dark-techy. Think Muji meets a Kyoto kissaten. Tests whether I can create personality within restraint." },
                { title: "Brand: Kōhi Roasters", body: "Kōhi (珈琲) is Japanese for coffee. Informs typography (Cormorant Garamond), palette (stone, cream, espresso), and interaction tone (calm, intentional)." },
                { title: "Market: Japan / Premium", body: "Priced in yen. Premium positioning (¥22-36) where visual craft supports perceived value." },
              ].map((c, i) => (
                <Reveal key={i} delay={i * 0.08}><Card title={c.title} hoverable><P s>{c.body}</P></Card></Reveal>
              ))}
            </Grid>
          </Sec>

          {/* ============ 03 USERS ============ */}
          <Sec id="users" n="03" title="Users & Persona">
            <Reveal><P>Using a simplified product sense framework: who is this for, what do they need, and where are they underserved?</P></Reveal>
            <Reveal delay={0.1}><H3>User Segmentation</H3></Reveal>
            <Reveal delay={0.15}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 32 }}>
                {[
                  { seg: "The Ritual Brewer", icon: "☕", beh: "Buys same beans monthly", need: "Quick reorder, familiarity", level: 20 },
                  { seg: "The Explorer ⭐", icon: "🔍", beh: "Tries new origins, reads notes", need: "Discovery, rich info, confidence", level: 95 },
                  { seg: "The Gift Buyer", icon: "🎁", beh: "Occasional, buying for others", need: "Visual appeal, easy selection", level: 55 },
                ].map((u, i) => (
                  <div key={i} className="hover-glow" style={{ padding: 20, background: i === 1 ? "rgba(196,168,130,0.06)" : "rgba(196,168,130,0.02)", borderRadius: 12, border: `1px solid ${i === 1 ? "rgba(196,168,130,0.15)" : "rgba(232,224,214,0.04)"}`, textAlign: "center" }}>
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{u.icon}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, color: i === 1 ? "#C4A882" : "#E8E0D6" }}>{u.seg}</div>
                    <div style={{ fontSize: 11, color: "#7A6E63", marginBottom: 10, lineHeight: 1.6 }}>{u.beh}</div>
                    <div style={{ fontSize: 10, color: "#A89B8F", marginBottom: 10 }}>{u.need}</div>
                    <div style={{ fontSize: 9, color: "#564E45", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Underserved</div>
                    <div style={{ height: 4, background: "rgba(196,168,130,0.1)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: i === 1 ? "#C4A882" : "rgba(196,168,130,0.4)", width: `${u.level}%`, borderRadius: 2, transition: "width 1s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <Callout emoji="👤" title="Primary Persona — The Explorer">
                <strong>Yuki, 32, Graphic Designer in Tokyo.</strong> Brews pour-over every morning. Discovers new roasters through Instagram. Cares deeply about origin stories. Browses on phone during commute, orders on tablet at home. Frustrated by coffee sites that bury tasting notes behind checkout walls.
              </Callout>
            </Reveal>
          </Sec>

          {/* ============ 04 JOURNEY ============ */}
          <Sec id="journey" n="04" title="User Journey & Pain Points">
            <Reveal><P>Mapping Yuki's browsing-to-order flow to identify friction points the design must solve.</P></Reveal>
            <div style={{ position: "relative", paddingLeft: 28, marginBottom: 24 }}>
              <div style={{ position: "absolute", left: 8, top: 8, bottom: 8, width: 1, background: "rgba(196,168,130,0.15)" }} />
              {[
                { step: "Lands on home", pain: null, design: "Hero communicates brand identity + value prop in <3 seconds" },
                { step: "Scrolls to browse catalog", pain: "Overwhelmed by grid — no differentiation at a glance", design: "Visual hierarchy through image quality + typography. Seasonal tags." },
                { step: "Scans product cards", pain: "Needs more info than title + price", design: "Image-led cards. 4:5 ratio gives breathing room." },
                { step: "Taps to view details", pain: "Jarring transition — loses context", design: "Smooth split animation. Clear back nav." },
                { step: "Reads tasting notes & properties", pain: "Dense info hard to parse on mobile", design: "Properties in 2-col grid. Description as flowing prose." },
                { step: "Selects color & quantity", pain: "Small targets, unclear active states", design: "36px swatches. Scale animation on selection. Named colors." },
                { step: "Taps Order Now", pain: "No confirmation feedback", design: "Ripple + toast + bag count = triple confirmation signal." },
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div style={{ position: "relative", paddingLeft: 24, marginBottom: 20 }}>
                    <div style={{ position: "absolute", left: -24, top: 6, width: 16, height: 16, borderRadius: "50%", background: item.pain ? "#2C2620" : "#1A1612", border: `2px solid ${item.pain ? "#C4A882" : "rgba(196,168,130,0.3)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ fontSize: 8, fontWeight: 700, color: item.pain ? "#C4A882" : "#564E45" }}>{i + 1}</div>
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, color: "#E8E0D6" }}>{item.step}</div>
                    {item.pain && <div style={{ fontSize: 11, color: "#C4A882", marginBottom: 4, padding: "4px 12px", background: "rgba(196,168,130,0.08)", borderRadius: 6, display: "inline-block" }}>⚠ {item.pain}</div>}
                    <div style={{ fontSize: 12, color: "#7A6E63", marginTop: 3, lineHeight: 1.7, padding: "8px 12px", background: "rgba(196,168,130,0.02)", borderRadius: 8 }}>→ {item.design}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Sec>

          {/* ============ 05 IA ============ */}
          <Sec id="ia" n="05" title="Information Architecture">
            <Reveal><P>Three-screen hierarchy. Each level answers one user question with progressive disclosure.</P></Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: "flex", gap: 2, marginBottom: 32 }}>
                {[
                  { screen: "Home / Banner", q: "What is this?", items: ["Brand identity", "Value proposition", "Single CTA"], note: "Miller's Law: 3 chunks max", color: "#C4A882" },
                  { screen: "Catalog Grid", q: "What's available?", items: ["Imagery (dominant)", "Name (scannable)", "Price (secondary)"], note: "2-col mobile, 3-col tablet", color: "#A89B8F" },
                  { screen: "Product Detail", q: "Is this the one?", items: ["Gallery (emotional)", "Properties (rational)", "CTA (transactional)"], note: "Split on tablet, stacked on mobile", color: "#7A6E63" },
                ].map((s, i) => (
                  <div key={i} style={{ flex: 1, background: "rgba(196,168,130,0.03)", borderRadius: i === 0 ? "12px 0 0 12px" : i === 2 ? "0 12px 12px 0" : 0, padding: 20, position: "relative", overflow: "hidden" }}>
                    {i < 2 && <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: 0, height: 0, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: "8px solid rgba(196,168,130,0.1)", zIndex: 2 }} />}
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: s.color, marginBottom: 10 }}>Screen {i + 1}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, fontWeight: 500, marginBottom: 4 }}>{s.screen}</div>
                    <div style={{ fontSize: 13, color: "#C4A882", fontStyle: "italic", fontFamily: "'Cormorant Garamond', serif", marginBottom: 12 }}>"{s.q}"</div>
                    {s.items.map((it, j) => <Li key={j}>{it}</Li>)}
                    <div style={{ fontSize: 10, color: "#564E45", marginTop: 10, fontFamily: "'JetBrains Mono', monospace" }}>{s.note}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </Sec>

          {/* ============ 06 DARK THEME ============ */}
          <Sec id="darktheme" n="06" title="Dark Theme Strategy">
            <Reveal><P>Dark theme is not color inversion. It's a different surface and elevation system requiring intentional redesign.</P></Reveal>
            <Reveal delay={0.1}>
              <DarkThemeComparison />
            </Reveal>
            <Grid cols={2}>
              <Reveal delay={0.15}><Card title="✓ What I Did" hoverable>
                <Li>Base: #1A1612 (warm dark brown, not cold #121212)</Li><Li>Surfaces lighten with elevation</Li><Li>Desaturated accent: #8B6E4E → #C4A882</Li><Li>Text: #E8E0D6 (warm white, not pure #FFF)</Li><Li>Shadows → subtle border luminance shifts</Li><Li>Backdrop blur on nav/CTAs</Li>
              </Card></Reveal>
              <Reveal delay={0.2}><Card title="✗ What I Avoided" hoverable>
                <Li>Pure black (#000000) — halation on OLED</Li><Li>Direct color inversion</Li><Li>Same shadow values as light</Li><Li>Saturated accents — vibrate on dark</Li><Li>Pure white text — excessive contrast</Li><Li>Flat surfaces — no depth</Li>
              </Card></Reveal>
            </Grid>
            <Reveal delay={0.25}>
              <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
                {[
                  { pair: ["#1A1612", "#E8E0D6"], ratio: "12.8:1", level: "AAA", desc: "Primary text" },
                  { pair: ["#2C2620", "#A89B8F"], ratio: "4.7:1", level: "AA", desc: "Secondary text" },
                  { pair: ["#2C2620", "#C4A882"], ratio: "5.2:1", level: "AA", desc: "Accent on surface" },
                ].map((c, i) => (
                  <div key={i} className="hover-glow" style={{ flex: 1, padding: 16, borderRadius: 10, border: "1px solid rgba(232,224,214,0.04)", background: "rgba(196,168,130,0.02)", textAlign: "center" }}>
                    <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 8 }}>
                      {c.pair.map((hex, j) => <div key={j} style={{ width: 28, height: 28, borderRadius: 6, background: hex, border: "1px solid rgba(232,224,214,0.1)" }} />)}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "#C4A882", fontFamily: "'JetBrains Mono', monospace" }}>{c.ratio}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.15em", color: "#7A6E63", marginTop: 2 }}>WCAG {c.level}</div>
                    <div style={{ fontSize: 10, color: "#564E45", marginTop: 4 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </Sec>

          {/* ============ 07 INTERACTIONS ============ */}
          <Sec id="interactions" n="07" title="Interaction & Animation">
            <Reveal><P>7 animation moments — each serving a functional purpose. No decoration.</P></Reveal>
            {[
              { name: "Staggered Grid Reveal", spec: "fadeUp 0.5s, stagger 80ms", why: "Guides eye in reading order", icon: "⬆" },
              { name: "Banner Cascade", spec: "fadeUp sequence, 150ms intervals", why: "Controls reading order", icon: "📜" },
              { name: "Detail Split Transition", spec: "slideIn L+R, 0.6s", why: "Spatial continuity", icon: "📖" },
              { name: "Gallery Crossfade", spec: "opacity 0.5s on load", why: "Prevents empty flash", icon: "🖼" },
              { name: "Color Swatch Scale", spec: "scale(1.1), 0.3s", why: "Confirms selection", icon: "🎨" },
              { name: "Order Ripple", spec: "radial expand, 0.6s", why: "Tactile purchase feedback", icon: "🛒" },
              { name: "Toast Notification", spec: "translateY, auto-dismiss 2.5s", why: "Non-modal confirmation", icon: "✓" },
            ].map((a, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="hover-glow" style={{ padding: "16px 20px", background: "rgba(196,168,130,0.02)", borderRadius: 10, marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, border: "1px solid rgba(232,224,214,0.04)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(196,168,130,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{a.icon}</div>
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>0{i + 1} — {a.name}</span>
                      <span style={{ fontSize: 12, color: "#7A6E63", marginLeft: 12 }}>{a.why}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: "#564E45", fontFamily: "'JetBrains Mono', monospace", background: "rgba(196,168,130,0.06)", padding: "4px 12px", borderRadius: 100 }}>{a.spec}</div>
                </div>
              </Reveal>
            ))}
          </Sec>

          {/* ============ 08 RESPONSIVE ============ */}
          <Sec id="responsive" n="08" title="Responsive Strategy">
            <Reveal><P>Mobile-first, enhanced for tablet and desktop. Not desktop-squeezed.</P></Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
                {[
                  { device: "📱", name: "Mobile", bp: "< 640px", items: ["2-column grid", "Stacked detail", "Fixed bottom CTA", "44pt touch targets", "Swipeable gallery"] },
                  { device: "📟", name: "Tablet", bp: "≥ 640px", items: ["3-column grid", "Split-view detail (50/50)", "Inline CTA", "Hover states enabled", "Increased typography"] },
                  { device: "🖥", name: "Desktop", bp: "≥ 1024px", items: ["3-column grid, wider spacing", "Split-view detail (45/55)", "Inline CTA + hover", "Full hover interactions", "Max-width container"] },
                ].map((d, i) => (
                  <div key={i} className="hover-glow" style={{ flex: 1, padding: 20, background: "rgba(196,168,130,0.02)", borderRadius: 12, border: "1px solid rgba(232,224,214,0.04)", textAlign: "center" }}>
                    <div style={{ fontSize: 32, marginBottom: 8 }}>{d.device}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>{d.name}</div>
                    <div style={{ fontSize: 10, color: "#C4A882", fontFamily: "'JetBrains Mono', monospace", marginBottom: 14 }}>{d.bp}</div>
                    <div style={{ textAlign: "left" }}>{d.items.map((it, j) => <Li key={j}>{it}</Li>)}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </Sec>

          {/* ============ 09 DECISIONS ============ */}
          <Sec id="decisions" n="09" title="Key Decisions & Tradeoffs">
            {[
              { d: "Editorial serif over geometric sans", r: "Specialty coffee = craft. Cormorant adds personality. Tradeoff: less 'modern' but more memorable.", icon: "Aa" },
              { d: "4:5 card ratio instead of 1:1", r: "Coffee bags are vertical. Taller cards show product better. Tradeoff: slightly less above-fold content.", icon: "⬜" },
              { d: "Properties in 2-col grid instead of list", r: "Keeps CTA above fold on mobile. Tradeoff: less room for long values.", icon: "▦" },
              { d: "No search/filter with 6 products", r: "Adds complexity without utility at this scale. Would add for 50+ SKUs.", icon: "🔍" },
              { d: "Toast over cart redirect", r: "Non-modal keeps browsing flow. Explorer persona wants to compare. Cart view in v2.", icon: "✓" },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="hover-glow" style={{ padding: "18px 20px", background: "rgba(196,168,130,0.02)", borderRadius: 10, marginBottom: 6, display: "flex", gap: 16, alignItems: "flex-start", border: "1px solid rgba(232,224,214,0.04)" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(196,168,130,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#C4A882", marginBottom: 4 }}>{item.d}</div>
                    <div style={{ fontSize: 12, color: "#A89B8F", lineHeight: 1.7 }}>{item.r}</div>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.35}><H3>What I'd Do With More Time</H3></Reveal>
            <Grid cols={2}>
              <Reveal delay={0.4}><Card title="v2 Features" hoverable><Li>Search + tasting note filters</Li><Li>Full cart experience</Li><Li>Taste preference onboarding</Li><Li>"You might also like"</Li></Card></Reveal>
              <Reveal delay={0.45}><Card title="Refinements" hoverable><Li>Pinch-to-zoom gallery</Li><Li>Skeleton loading states</Li><Li>Haptic feedback</Li><Li>A11y audit + focus states</Li></Card></Reveal>
            </Grid>
          </Sec>

          {/* ============ 10 USER FLOW ============ */}
          <Sec id="userflow" n="10" title="User Flow">
            <Reveal><P>Visual map of all possible paths through the experience. Primary flow highlighted.</P></Reveal>
            <Reveal delay={0.1}>
              <div style={{ background: "rgba(196,168,130,0.03)", borderRadius: 12, padding: 32, marginBottom: 24, overflow: "auto" }}>
                <svg width="100%" viewBox="0 0 800 340" fill="none" style={{ minWidth: 700 }}>
                  {[
                    { x: 40, y: 140, w: 100, h: 52, label: "Entry", sub: "App Launch", primary: true },
                    { x: 180, y: 140, w: 120, h: 52, label: "Home", sub: "Banner + CTA", primary: true },
                    { x: 345, y: 140, w: 120, h: 52, label: "Catalog Grid", sub: "Browse Products", primary: true },
                    { x: 510, y: 140, w: 130, h: 52, label: "Product Detail", sub: "Gallery + Props", primary: true },
                    { x: 685, y: 140, w: 100, h: 52, label: "Order", sub: "Add to Bag", primary: true },
                    { x: 345, y: 40, w: 120, h: 44, label: "Search", sub: "(v2)", primary: false },
                    { x: 510, y: 40, w: 130, h: 44, label: "Color Select", sub: "Packaging", primary: false },
                    { x: 510, y: 240, w: 130, h: 44, label: "Qty Select", sub: "1–n items", primary: false },
                    { x: 685, y: 240, w: 100, h: 44, label: "Toast", sub: "Confirmation", primary: false },
                    { x: 345, y: 280, w: 120, h: 44, label: "Theme Toggle", sub: "Light ↔ Dark", primary: false },
                  ].map((n, i) => (
                    <g key={i}>
                      <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={8} fill={n.primary ? "rgba(196,168,130,0.1)" : "rgba(196,168,130,0.04)"} stroke={n.primary ? "#C4A882" : "rgba(196,168,130,0.2)"} strokeWidth={n.primary ? 1.5 : 1} />
                      <text x={n.x + n.w / 2} y={n.y + (n.primary ? 22 : 18)} textAnchor="middle" fill="#E8E0D6" fontSize={11} fontWeight={600} fontFamily="DM Sans">{n.label}</text>
                      <text x={n.x + n.w / 2} y={n.y + (n.primary ? 38 : 34)} textAnchor="middle" fill="#7A6E63" fontSize={9} fontFamily="DM Sans">{n.sub}</text>
                    </g>
                  ))}
                  {[[140, 166, 180, 166], [300, 166, 345, 166], [465, 166, 510, 166], [640, 166, 685, 166]].map(([x1, y1, x2, y2], i) => (
                    <g key={`a${i}`}><line x1={x1} y1={y1} x2={x2 - 6} y2={y2} stroke="#C4A882" strokeWidth={1.5} /><polygon points={`${x2},${y2} ${x2 - 8},${y2 - 4} ${x2 - 8},${y2 + 4}`} fill="#C4A882" /></g>
                  ))}
                  {[[405, 140, 405, 84], [575, 140, 575, 84], [575, 192, 575, 240], [735, 192, 735, 240], [405, 192, 405, 280]].map(([x1, y1, x2, y2], i) => (
                    <line key={`s${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(196,168,130,0.2)" strokeWidth={1} strokeDasharray="4 3" />
                  ))}
                  <line x1={510} y1={180} x2={465} y2={180} stroke="rgba(196,168,130,0.15)" strokeWidth={1} strokeDasharray="4 3" />
                  <text x={488} y={195} textAnchor="middle" fill="#564E45" fontSize={8} fontFamily="DM Sans">Back</text>
                </svg>
              </div>
              <div style={{ display: "flex", gap: 24, marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 24, height: 2, background: "#C4A882" }} /><span style={{ fontSize: 11, color: "#7A6E63" }}>Primary flow</span></div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 24, height: 0, borderTop: "2px dashed rgba(196,168,130,0.2)" }} /><span style={{ fontSize: 11, color: "#7A6E63" }}>Secondary / future</span></div>
              </div>
            </Reveal>
          </Sec>

          {/* ============ 11 WIREFRAMES ============ */}
          <Sec id="wireframes" n="11" title="Wireframes">
            <Reveal><P>Low-fidelity structural wireframes establishing layout decisions before visual design.</P></Reveal>
            <Grid cols={3}>
              {/* Home wireframe */}
              <Reveal delay={0.05}><div style={{ background: "rgba(196,168,130,0.03)", borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 12, textAlign: "center" }}>Home</div>
                <div style={{ background: "#231F1A", borderRadius: 8, padding: 12, aspectRatio: "9/16" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><div style={{ width: 48, height: 6, background: "rgba(196,168,130,0.2)", borderRadius: 3 }} /><div style={{ display: "flex", gap: 6 }}><div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.15)" }} /><div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.15)" }} /></div></div>
                  <div style={{ background: "rgba(196,168,130,0.08)", borderRadius: 6, padding: 12, marginBottom: 12, minHeight: 100 }}>
                    <div style={{ width: 32, height: 4, background: "rgba(196,168,130,0.15)", borderRadius: 2, marginBottom: 8 }} />
                    <div style={{ width: 80, height: 8, background: "rgba(196,168,130,0.2)", borderRadius: 3, marginBottom: 4 }} />
                    <div style={{ width: 64, height: 8, background: "rgba(196,168,130,0.15)", borderRadius: 3, marginBottom: 10 }} />
                    <div style={{ width: 48, height: 4, background: "rgba(196,168,130,0.1)", borderRadius: 2, marginBottom: 12 }} />
                    <div style={{ width: 56, height: 16, background: "rgba(196,168,130,0.15)", borderRadius: 8 }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    {[1, 2, 3, 4].map(i => (<div key={i} style={{ background: "rgba(196,168,130,0.06)", borderRadius: 4 }}><div style={{ aspectRatio: "4/5", background: "rgba(196,168,130,0.08)", borderRadius: "4px 4px 0 0" }} /><div style={{ padding: 6 }}><div style={{ width: "70%", height: 4, background: "rgba(196,168,130,0.15)", borderRadius: 2, marginBottom: 4 }} /><div style={{ width: "40%", height: 3, background: "rgba(196,168,130,0.1)", borderRadius: 2 }} /></div></div>))}
                  </div>
                </div>
              </div></Reveal>
              {/* Detail Mobile wireframe */}
              <Reveal delay={0.1}><div style={{ background: "rgba(196,168,130,0.03)", borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 12, textAlign: "center" }}>Detail — Mobile</div>
                <div style={{ background: "#231F1A", borderRadius: 8, padding: 12, aspectRatio: "9/16", position: "relative" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}><div style={{ width: 48, height: 6, background: "rgba(196,168,130,0.2)", borderRadius: 3 }} /><div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.15)" }} /></div>
                  <div style={{ aspectRatio: "4/3.5", background: "rgba(196,168,130,0.08)", borderRadius: 6, marginBottom: 10, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 8 }}><div style={{ display: "flex", gap: 4 }}>{[1, 2, 3].map(i => <div key={i} style={{ width: i === 1 ? 16 : 6, height: 4, borderRadius: 2, background: i === 1 ? "rgba(196,168,130,0.4)" : "rgba(196,168,130,0.15)" }} />)}</div></div>
                  <div style={{ width: 24, height: 3, background: "rgba(196,168,130,0.1)", borderRadius: 2, marginBottom: 6 }} />
                  <div style={{ width: 80, height: 7, background: "rgba(196,168,130,0.2)", borderRadius: 3, marginBottom: 4 }} />
                  <div style={{ width: 36, height: 5, background: "rgba(196,168,130,0.15)", borderRadius: 2, marginBottom: 10 }} />
                  <div style={{ width: "100%", height: 3, background: "rgba(196,168,130,0.06)", borderRadius: 2, marginBottom: 3 }} />
                  <div style={{ width: "80%", height: 3, background: "rgba(196,168,130,0.06)", borderRadius: 2, marginBottom: 10 }} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, marginBottom: 10 }}>{[1, 2, 3, 4].map(i => <div key={i} style={{ height: 20, background: "rgba(196,168,130,0.05)", borderRadius: 3 }} />)}</div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>{[1, 2, 3, 4].map(i => <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: "rgba(196,168,130,0.15)", border: i === 1 ? "2px solid rgba(196,168,130,0.4)" : "none" }} />)}</div>
                  <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, background: "rgba(196,168,130,0.15)", borderRadius: 8, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 48, height: 4, background: "rgba(196,168,130,0.25)", borderRadius: 2 }} /></div>
                </div>
              </div></Reveal>
              {/* Tablet wireframe */}
              <Reveal delay={0.15}><div style={{ background: "rgba(196,168,130,0.03)", borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 12, textAlign: "center" }}>Detail — Tablet</div>
                <div style={{ background: "#231F1A", borderRadius: 8, padding: 12, aspectRatio: "4/3" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}><div style={{ width: 48, height: 6, background: "rgba(196,168,130,0.2)", borderRadius: 3 }} /><div style={{ display: "flex", gap: 6 }}><div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.15)" }} /><div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.15)" }} /></div></div>
                  <div style={{ display: "flex", gap: 10, height: "calc(100% - 28px)" }}>
                    <div style={{ flex: 1, background: "rgba(196,168,130,0.08)", borderRadius: 6, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 6 }}><div style={{ display: "flex", gap: 3 }}>{[1, 2, 3].map(i => <div key={i} style={{ width: i === 1 ? 12 : 5, height: 3, borderRadius: 2, background: i === 1 ? "rgba(196,168,130,0.4)" : "rgba(196,168,130,0.15)" }} />)}</div></div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6, justifyContent: "center" }}>
                      <div style={{ width: 20, height: 3, background: "rgba(196,168,130,0.1)", borderRadius: 2 }} />
                      <div style={{ width: 64, height: 6, background: "rgba(196,168,130,0.2)", borderRadius: 3 }} />
                      <div style={{ width: 28, height: 4, background: "rgba(196,168,130,0.15)", borderRadius: 2 }} />
                      <div style={{ width: "100%", height: 2, background: "rgba(196,168,130,0.06)", borderRadius: 2, marginTop: 4 }} />
                      <div style={{ width: "80%", height: 2, background: "rgba(196,168,130,0.06)", borderRadius: 2 }} />
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, marginTop: 4 }}>{[1, 2, 3, 4].map(i => <div key={i} style={{ height: 14, background: "rgba(196,168,130,0.05)", borderRadius: 2 }} />)}</div>
                      <div style={{ display: "flex", gap: 4, marginTop: 4 }}>{[1, 2, 3, 4].map(i => <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(196,168,130,0.15)" }} />)}</div>
                      <div style={{ height: 18, background: "rgba(196,168,130,0.12)", borderRadius: 10, marginTop: 4 }} />
                    </div>
                  </div>
                </div>
              </div></Reveal>
            </Grid>
          </Sec>

          {/* ============ 12 DESIGN SYSTEM ============ */}
          <Sec id="system" n="12" title="Design System">
            <Reveal><H3>Typography</H3></Reveal>
            <Reveal delay={0.05}>
              <div style={{ display: "flex", gap: 2, marginBottom: 40 }}>
                <div style={{ flex: 1, padding: 24, background: "rgba(196,168,130,0.03)", borderRadius: "12px 0 0 12px" }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 16 }}>Display</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 300, marginBottom: 4 }}>Cormorant</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 300, fontStyle: "italic", color: "#C4A882", marginBottom: 12 }}>Garamond</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, color: "#7A6E63", lineHeight: 1.8 }}>
                    AaBbCcDdEeFfGg<br />1234567890 ¥ · —
                  </div>
                  <div style={{ fontSize: 10, color: "#564E45", marginTop: 12, lineHeight: 1.7 }}>Light 300 · Regular 400 · Medium 500<br />Headings, product names, logo</div>
                </div>
                <div style={{ flex: 1, padding: 24, background: "rgba(196,168,130,0.03)", borderRadius: "0 12px 12px 0" }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 16 }}>Body</div>
                  <div style={{ fontSize: 32, fontWeight: 400, marginBottom: 4 }}>DM Sans</div>
                  <div style={{ fontSize: 32, fontWeight: 700, color: "#C4A882", marginBottom: 12 }}>Bold 700</div>
                  <div style={{ fontSize: 14, color: "#7A6E63", lineHeight: 1.8 }}>AaBbCcDdEeFfGg<br />1234567890 ¥ · —</div>
                  <div style={{ fontSize: 10, color: "#564E45", marginTop: 12, lineHeight: 1.7 }}>Regular 400 · Medium 500 · SemiBold 600<br />Body, labels, UI elements</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}><H3>Color Palette</H3></Reveal>
            <Reveal delay={0.15}>
              <Grid cols={2}>
                <div style={{ padding: 20, background: "rgba(196,168,130,0.03)", borderRadius: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 16 }}>Light Theme</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {[{ h: "#F5F0EB", n: "Cream" }, { h: "#FFFFFF", n: "White" }, { h: "#2C2520", n: "Espresso" }, { h: "#8B6E4E", n: "Bronze" }, { h: "#7A6E63", n: "Stone" }].map(c => (
                      <div key={c.h} className="color-swatch-hover" style={{ textAlign: "center", cursor: "default" }}>
                        <div style={{ width: 52, height: 52, borderRadius: 10, background: c.h, marginBottom: 6, border: "1px solid rgba(44,37,32,0.1)", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }} />
                        <div style={{ fontSize: 9, color: "#A89B8F" }}>{c.n}</div>
                        <div style={{ fontSize: 8, color: "#564E45", fontFamily: "'JetBrains Mono', monospace" }}>{c.h}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ padding: 20, background: "rgba(196,168,130,0.03)", borderRadius: 12 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 16 }}>Dark Theme</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {[{ h: "#1A1612", n: "Deep Esp." }, { h: "#2C2620", n: "Dark Roast" }, { h: "#E8E0D6", n: "Linen" }, { h: "#C4A882", n: "Crema" }, { h: "#A89B8F", n: "Ash" }].map(c => (
                      <div key={c.h} className="color-swatch-hover" style={{ textAlign: "center", cursor: "default" }}>
                        <div style={{ width: 52, height: 52, borderRadius: 10, background: c.h, marginBottom: 6, border: "1px solid rgba(232,224,214,0.1)", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }} />
                        <div style={{ fontSize: 9, color: "#A89B8F" }}>{c.n}</div>
                        <div style={{ fontSize: 8, color: "#564E45", fontFamily: "'JetBrains Mono', monospace" }}>{c.h}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Grid>
            </Reveal>
          </Sec>

          {/* ============ 13 COMPONENT LIBRARY ============ */}
          <Sec id="components" n="13" title="Atomic Component Library">
            <Reveal><P>Component hierarchy following atomic design: atoms → molecules → organisms.</P></Reveal>
            <Reveal delay={0.05}><H3>Atoms — Foundational Elements</H3></Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 32 }}>
                <ComponentCard label="Button — Primary"><div style={{ padding: "10px 20px", background: "#C4A882", color: "#1A1612", borderRadius: 100, fontSize: 11, fontWeight: 600, textAlign: "center", letterSpacing: "0.06em", textTransform: "uppercase" }}>Order Now</div></ComponentCard>
                <ComponentCard label="Button — Ghost"><div style={{ padding: "10px 20px", background: "transparent", color: "#A89B8F", borderRadius: 100, fontSize: 11, fontWeight: 500, textAlign: "center", border: "1px solid rgba(232,224,214,0.12)" }}>← Back</div></ComponentCard>
                <ComponentCard label="Color Swatch"><div style={{ display: "flex", gap: 8, justifyContent: "center" }}>{["#2C2C2C", "#8B4513", "#556B2F", "#4A6FA5"].map((c, i) => (<div key={c} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: i === 0 ? "2px solid #C4A882" : "2px solid transparent", transform: i === 0 ? "scale(1.1)" : "scale(1)" }} />))}</div></ComponentCard>
                <ComponentCard label="Quantity Stepper"><div style={{ display: "flex", alignItems: "center", border: "1px solid rgba(232,224,214,0.12)", borderRadius: 100, overflow: "hidden", width: "fit-content", margin: "0 auto" }}><div style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#7A6E63" }}>−</div><div style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, borderLeft: "1px solid rgba(232,224,214,0.06)", borderRight: "1px solid rgba(232,224,214,0.06)" }}>1</div><div style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#A89B8F" }}>+</div></div></ComponentCard>
                <ComponentCard label="Tag — Seasonal"><div style={{ padding: "4px 12px", borderRadius: 100, background: "rgba(196,168,130,0.12)", fontSize: 9, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C4A882", display: "inline-block" }}>Seasonal</div></ComponentCard>
                <ComponentCard label="Gallery Dots"><div style={{ display: "flex", gap: 6, justifyContent: "center" }}><div style={{ width: 20, height: 6, borderRadius: 100, background: "#C4A882" }} /><div style={{ width: 6, height: 6, borderRadius: 100, background: "rgba(196,168,130,0.3)" }} /><div style={{ width: 6, height: 6, borderRadius: 100, background: "rgba(196,168,130,0.3)" }} /></div></ComponentCard>
                <ComponentCard label="Theme Toggle"><div style={{ width: 32, height: 32, borderRadius: "50%", border: "1px solid rgba(232,224,214,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></div></ComponentCard>
                <ComponentCard label="Toast"><div style={{ padding: "6px 14px", background: "#C4A882", color: "#1A1612", borderRadius: 100, fontSize: 10, fontWeight: 600, display: "flex", alignItems: "center", gap: 4, justifyContent: "center" }}>✓ Added</div></ComponentCard>
              </div>
            </Reveal>

            <Reveal delay={0.15}><H3>Molecules — Composed Components</H3></Reveal>
            <Reveal delay={0.2}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 32 }}>
                <ComponentCard label="Navigation Bar"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "rgba(26,22,18,0.9)", borderRadius: 8, border: "1px solid rgba(232,224,214,0.06)" }}><div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, fontWeight: 500 }}>Kōhi <span style={{ opacity: 0.5 }}>Roasters</span></div><div style={{ display: "flex", gap: 8 }}><div style={{ width: 24, height: 24, borderRadius: "50%", border: "1px solid rgba(232,224,214,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 10 }}>☾</span></div><div style={{ width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}><span style={{ fontSize: 10 }}>🛍</span><span style={{ position: "absolute", top: 0, right: 0, width: 10, height: 10, borderRadius: "50%", background: "#C4A882", fontSize: 7, color: "#1A1612", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>2</span></div></div></div></ComponentCard>
                <ComponentCard label="Property Cell"><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "rgba(232,224,214,0.06)", borderRadius: 6, overflow: "hidden" }}>{[["Origin", "Ethiopia"], ["Roast", "Light"], ["Process", "Washed"], ["Altitude", "1,800m"]].map(([k, v]) => (<div key={k} style={{ padding: "8px 10px", background: "#2C2620" }}><div style={{ fontSize: 8, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#7A6E63", marginBottom: 2 }}>{k}</div><div style={{ fontSize: 11, fontWeight: 500 }}>{v}</div></div>))}</div></ComponentCard>
                <ComponentCard label="Fixed CTA Bar"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "rgba(26,22,18,0.95)", borderRadius: 8, border: "1px solid rgba(232,224,214,0.06)" }}><div><div style={{ fontSize: 9, color: "#7A6E63" }}>Total</div><div style={{ fontSize: 15, fontWeight: 600, fontFamily: "'Cormorant Garamond', serif" }}>¥24.00</div></div><div style={{ padding: "8px 18px", background: "#C4A882", color: "#1A1612", borderRadius: 100, fontSize: 11, fontWeight: 600 }}>Order Now</div></div></ComponentCard>
              </div>
            </Reveal>

            <Reveal delay={0.25}><H3>Organisms — Full Compositions</H3></Reveal>
            <Reveal delay={0.3}>
              <Grid cols={2}>
                <ComponentCard label="Product Card"><div style={{ borderRadius: 8, overflow: "hidden", background: "#2C2620", border: "1px solid rgba(232,224,214,0.06)", maxWidth: 180, margin: "0 auto" }}><div style={{ aspectRatio: "4/5", overflow: "hidden" }}><img src={PRODUCTS[0].image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div><div style={{ padding: "10px 12px" }}><div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, fontWeight: 500, marginBottom: 3 }}>Kyoto Morning Blend</div><div style={{ fontSize: 11, color: "#A89B8F" }}>¥24.00</div></div></div></ComponentCard>
                <ComponentCard label="Hero Banner"><div style={{ padding: "20px 18px", background: "#3C3229", borderRadius: 8, position: "relative", overflow: "hidden" }}><div style={{ position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)", width: 100, height: 100, borderRadius: "50%", border: "1px solid rgba(245,240,235,0.06)" }} /><div style={{ fontSize: 8, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,240,235,0.5)", marginBottom: 8 }}>Single Origin · Small Batch</div><div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 300, color: "#F5F0EB", marginBottom: 6, lineHeight: 1.1 }}>Crafted with<br /><em>intention</em></div><div style={{ padding: "5px 14px", background: "#F5F0EB", color: "#2C2520", borderRadius: 100, fontSize: 9, fontWeight: 600, display: "inline-block", marginTop: 6 }}>Explore →</div></div></ComponentCard>
              </Grid>
            </Reveal>
          </Sec>

          {/* ============ 14 LIVE PROTOTYPE ============ */}
          <Sec id="prototype" n="14" title="Live Prototype">
            <Reveal><P>Fully interactive prototype rendered in device mockups. Toggle between light and dark themes using the moon/sun icon in the nav bar.</P></Reveal>

            {/* PHONE MOCKUP */}
            <Reveal delay={0.1}><H3>Mobile — iPhone 15 Pro</H3></Reveal>
            <Reveal delay={0.15}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 56, padding: "40px 0" }}>
                <div className="hover-lift" style={{ width: 300, background: "#0A0A0A", borderRadius: 40, padding: "14px 10px 10px", boxShadow: "0 20px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.05)" }}>
                  <div style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "center", marginBottom: -20 }}>
                    <div style={{ width: 90, height: 26, background: "#0A0A0A", borderRadius: "0 0 18px 18px" }} />
                  </div>
                  <div style={{ borderRadius: 28, overflow: "hidden", height: 600 }}>
                    <MiniPrototype isMobile={true} />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* TABLET MOCKUP */}
            <Reveal delay={0.1}><H3>Tablet — iPad Pro</H3></Reveal>
            <Reveal delay={0.15}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 56, padding: "40px 0" }}>
                <div className="hover-lift" style={{ width: "100%", maxWidth: 680, background: "#0A0A0A", borderRadius: 24, padding: 16, boxShadow: "0 20px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.05)" }}>
                  <div style={{ borderRadius: 12, overflow: "hidden", height: 520 }}>
                    <MiniPrototype isMobile={false} />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* DESKTOP MOCKUP */}
            <Reveal delay={0.1}><H3>Desktop — MacBook Pro</H3></Reveal>
            <Reveal delay={0.15}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 56, padding: "40px 0" }}>
                <div>
                  {/* Screen */}
                  <div className="hover-lift" style={{ background: "#0A0A0A", borderRadius: "12px 12px 0 0", padding: "8px 8px 0", boxShadow: "0 20px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)", width: "100%", maxWidth: 780 }}>
                    {/* Camera notch */}
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)" }} />
                    </div>
                    <div style={{ borderRadius: "6px 6px 0 0", overflow: "hidden", height: 480 }}>
                      <MiniPrototype isMobile={false} />
                    </div>
                  </div>
                  {/* Hinge */}
                  <div style={{ height: 12, background: "linear-gradient(180deg, #2a2a2a, #1a1a1a)", borderRadius: "0 0 2px 2px", position: "relative" }}>
                    <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 60, height: 3, background: "rgba(255,255,255,0.04)", borderRadius: "0 0 4px 4px" }} />
                  </div>
                  {/* Base */}
                  <div style={{ height: 10, background: "linear-gradient(180deg, #222, #1a1a1a)", borderRadius: "0 0 8px 8px", marginLeft: -24, marginRight: -24, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }} />
                </div>
              </div>
            </Reveal>

            {/* CLOSING */}
            <Reveal delay={0.2}>
              <div style={{ marginTop: 32, padding: "48px 28px", background: "rgba(196,168,130,0.04)", borderRadius: 16, border: "1px solid rgba(196,168,130,0.08)", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(196,168,130,0.04)" }} />
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 400, marginBottom: 10, fontStyle: "italic", position: "relative" }}>
                  "Design is not just what it looks like.<br />Design is how it works."
                </div>
                <div style={{ fontSize: 12, color: "#7A6E63", marginBottom: 32 }}>— Steve Jobs</div>
                <div style={{ width: 40, height: 1, background: "rgba(196,168,130,0.2)", margin: "0 auto 24px" }} />
                <div style={{ fontSize: 13, color: "#A89B8F", fontWeight: 500, letterSpacing: "0.04em" }}>Krishna Nihar</div>
                <div style={{ fontSize: 11, color: "#564E45", marginTop: 4, letterSpacing: "0.06em" }}>Product & New Media Designer</div>
              </div>
            </Reveal>
          </Sec>

          <div style={{ height: 80 }} />
        </main>
      </div>
    </>
  );
}

// ============================================================
// DARK THEME COMPARISON (Interactive)
// ============================================================
function DarkThemeComparison() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  };

  return (
    <div style={{ marginBottom: 28, borderRadius: 12, overflow: "hidden", cursor: "ew-resize", position: "relative", height: 220, userSelect: "none" }}
      ref={containerRef} onMouseMove={(e) => e.buttons === 1 && handleMove(e)} onTouchMove={handleMove}>
      {/* Light side */}
      <div style={{ position: "absolute", inset: 0, background: "#F5F0EB", padding: 24, display: "flex", alignItems: "center", gap: 16, clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <div style={{ width: 100, height: 140, borderRadius: 8, background: "#fff", border: "1px solid rgba(44,37,32,0.08)", overflow: "hidden", flexShrink: 0 }}>
          <div style={{ height: "65%", background: "#EDE7DF" }} />
          <div style={{ padding: 8 }}><div style={{ width: "70%", height: 6, background: "#2C2520", borderRadius: 3, marginBottom: 4, opacity: 0.2 }} /><div style={{ width: "40%", height: 4, background: "#8B6E4E", borderRadius: 2, opacity: 0.3 }} /></div>
        </div>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: "#2C2520", marginBottom: 4 }}>Kyoto Morning</div>
          <div style={{ fontSize: 12, color: "#7A6E63", lineHeight: 1.7 }}>Light theme uses warm cream<br />backgrounds with espresso text</div>
          <div style={{ marginTop: 8, padding: "6px 16px", background: "#8B6E4E", color: "#fff", borderRadius: 100, fontSize: 10, fontWeight: 600, display: "inline-block" }}>Order Now</div>
        </div>
      </div>
      {/* Dark side */}
      <div style={{ position: "absolute", inset: 0, background: "#1A1612", padding: 24, display: "flex", alignItems: "center", gap: 16, clipPath: `inset(0 0 0 ${position}%)` }}>
        <div style={{ width: 100, height: 140, borderRadius: 8, background: "#2C2620", border: "1px solid rgba(232,224,214,0.06)", overflow: "hidden", flexShrink: 0 }}>
          <div style={{ height: "65%", background: "#362F28" }} />
          <div style={{ padding: 8 }}><div style={{ width: "70%", height: 6, background: "#E8E0D6", borderRadius: 3, marginBottom: 4, opacity: 0.2 }} /><div style={{ width: "40%", height: 4, background: "#C4A882", borderRadius: 2, opacity: 0.3 }} /></div>
        </div>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, color: "#E8E0D6", marginBottom: 4 }}>Kyoto Morning</div>
          <div style={{ fontSize: 12, color: "#A89B8F", lineHeight: 1.7 }}>Dark theme uses warm brown<br />base — not cold gray</div>
          <div style={{ marginTop: 8, padding: "6px 16px", background: "#C4A882", color: "#1A1612", borderRadius: 100, fontSize: 10, fontWeight: 600, display: "inline-block" }}>Order Now</div>
        </div>
      </div>
      {/* Slider handle */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: `${position}%`, width: 2, background: "#C4A882", zIndex: 10, transform: "translateX(-50%)" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 32, height: 32, borderRadius: "50%", background: "#C4A882", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
          <span style={{ fontSize: 12, color: "#1A1612" }}>⟷</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 8, left: 12, fontSize: 9, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#8B6E4E", zIndex: 5 }}>Light</div>
      <div style={{ position: "absolute", top: 8, right: 12, fontSize: 9, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "#C4A882", zIndex: 5 }}>Dark</div>
    </div>
  );
}

// ============================================================
// MINI PROTOTYPE
// ============================================================
function MiniPrototype({ isMobile }) {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("home");
  const [product, setProduct] = useState(null);
  const [galIdx, setGalIdx] = useState(0);
  const [selColor, setSelColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const [bag, setBag] = useState(0);
  const t = dark ? themes.dark : themes.light;
  const fs = isMobile ? 0.85 : 1;
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2000); };

  return (
    <div style={{ height: "100%", overflowY: "auto", overflowX: "hidden", background: t.bg, color: t.text, fontFamily: "'DM Sans', sans-serif", fontSize: 14 * fs, lineHeight: 1.5, transition: "background 0.4s, color 0.3s", position: "relative" }}>
      {/* Nav */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `${10 * fs}px ${isMobile ? 16 : 24}px`, background: t.overlay, backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: `1px solid ${t.border}`, transition: "all 0.3s" }}>
        <div onClick={() => { setPage("home"); setProduct(null); }} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16 * fs, fontWeight: 500, cursor: "pointer" }}>
          Kōhi <span style={{ fontWeight: 300, opacity: 0.5 }}>Roasters</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setDark(!dark)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${t.borderStrong}`, background: "transparent", color: t.textSecondary, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}>
            {dark ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg> : <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>}
          </button>
          <div style={{ position: "relative", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.textSecondary} strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {bag > 0 && <span style={{ position: "absolute", top: 1, right: 1, width: 12, height: 12, borderRadius: "50%", background: t.accent, color: dark ? "#1A1612" : "#fff", fontSize: 7, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{bag}</span>}
          </div>
        </div>
      </div>

      {page === "home" && (
        <>
          <div style={{ padding: `${isMobile ? 36 : 40}px ${isMobile ? 16 : 32}px`, background: t.bannerBg, color: t.bannerText, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -30, top: "50%", transform: "translateY(-50%)", width: 160, height: 160, borderRadius: "50%", border: `1px solid ${dark ? "rgba(196,168,130,0.1)" : "rgba(245,240,235,0.1)"}` }} />
            <div style={{ fontSize: 8 * fs, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.5, marginBottom: 10 }}>Single Origin · Small Batch</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: (isMobile ? 26 : 32) * fs, fontWeight: 300, lineHeight: 1.1, marginBottom: 8 }}>Crafted with<br /><em style={{ fontStyle: "italic" }}>intention</em></div>
            <div style={{ fontSize: 11 * fs, opacity: 0.6, marginBottom: 16, lineHeight: 1.6, maxWidth: 300 }}>Every cup tells the story of its origin.</div>
            <button style={{ padding: `${8 * fs}px ${20 * fs}px`, background: dark ? "#C4A882" : "#F5F0EB", color: dark ? "#1A1612" : "#2C2520", border: "none", borderRadius: 100, fontSize: 10 * fs, fontWeight: 600, cursor: "pointer", letterSpacing: "0.06em", textTransform: "uppercase" }}>Explore →</button>
          </div>
          <div style={{ padding: `${isMobile ? 20 : 28}px ${isMobile ? 12 : 24}px` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20 * fs, fontWeight: 400 }}>Our Collection</div>
              <div style={{ fontSize: 10 * fs, color: t.textTertiary }}>{PRODUCTS.length} items</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr", gap: isMobile ? 8 : 14 }}>
              {PRODUCTS.map((p) => (
                <div key={p.id} onClick={() => { setProduct(p); setPage("detail"); setGalIdx(0); setSelColor(0); setQty(1); }}
                  style={{ borderRadius: 8, overflow: "hidden", background: t.surface, border: `1px solid ${t.border}`, cursor: "pointer", boxShadow: t.cardShadow, transition: "all 0.3s" }}>
                  <div style={{ aspectRatio: "4/5", overflow: "hidden", background: t.bgTertiary, position: "relative" }}>
                    <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                    {p.id === 3 && <div style={{ position: "absolute", top: 6, left: 6, padding: "2px 8px", borderRadius: 100, background: t.tag, fontSize: 7 * fs, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: t.accent }}>Seasonal</div>}
                  </div>
                  <div style={{ padding: `${8 * fs}px ${10 * fs}px ${10 * fs}px` }}>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 12 * fs, fontWeight: 500, marginBottom: 2, lineHeight: 1.3 }}>{p.title}</div>
                    <div style={{ fontSize: 10 * fs, color: t.textSecondary }}>¥{p.price.toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {page === "detail" && product && (
        <>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            <div style={{ flex: isMobile ? "none" : "0 0 45%", aspectRatio: isMobile ? "4/3.5" : undefined, minHeight: isMobile ? undefined : 440, background: t.bgTertiary, position: "relative", overflow: "hidden" }}>
              <img src={product.gallery[galIdx]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5 }}>
                {product.gallery.map((_, i) => (
                  <button key={i} onClick={() => setGalIdx(i)} style={{ width: i === galIdx ? 16 : 6, height: 6, borderRadius: 100, background: i === galIdx ? (dark ? "#C4A882" : "#fff") : "rgba(255,255,255,0.4)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
                ))}
              </div>
            </div>
            <div style={{ flex: 1, padding: `${isMobile ? 20 : 28}px ${isMobile ? 16 : 28}px ${isMobile ? 80 : 28}px` }}>
              <button onClick={() => { setPage("home"); setProduct(null); }} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: t.textSecondary, fontSize: 11 * fs, cursor: "pointer", marginBottom: 16, fontFamily: "'DM Sans'" }}>← Back</button>
              <div style={{ fontSize: 9 * fs, fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: t.textTertiary, marginBottom: 6 }}>{product.properties.Origin}</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: (isMobile ? 24 : 28) * fs, fontWeight: 400, lineHeight: 1.15, marginBottom: 4 }}>{product.title}</div>
              <div style={{ fontSize: 14 * fs, fontWeight: 500, color: t.accent, marginBottom: 16 }}>¥{product.price.toFixed(2)}</div>
              <div style={{ fontSize: 11 * fs, color: t.textSecondary, lineHeight: 1.7, marginBottom: 20, maxWidth: 400 }}>{product.description}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: t.border, borderRadius: 6, overflow: "hidden", marginBottom: 20, border: `1px solid ${t.border}` }}>
                {Object.entries(product.properties).map(([k, v]) => (
                  <div key={k} style={{ padding: `${8 * fs}px ${10 * fs}px`, background: t.surface }}>
                    <div style={{ fontSize: 7 * fs, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: t.textTertiary, marginBottom: 2 }}>{k}</div>
                    <div style={{ fontSize: 10 * fs, fontWeight: 500 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 9 * fs, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: t.textSecondary, marginBottom: 8 }}>Packaging</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20, alignItems: "center" }}>
                {product.colors.map((c, i) => (
                  <button key={i} onClick={() => setSelColor(i)} style={{ width: 26, height: 26, borderRadius: "50%", background: c, border: i === selColor ? `2px solid ${t.accent}` : "2px solid transparent", cursor: "pointer", transition: "all 0.3s", transform: i === selColor ? "scale(1.15)" : "scale(1)" }} />
                ))}
                <span style={{ fontSize: 10 * fs, color: t.textTertiary, fontStyle: "italic", fontFamily: "'Cormorant Garamond', serif" }}>{product.colorNames[selColor]}</span>
              </div>
              <div style={{ fontSize: 9 * fs, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: t.textSecondary, marginBottom: 8 }}>Quantity</div>
              <div style={{ display: "flex", alignItems: "center", border: `1px solid ${t.borderStrong}`, borderRadius: 100, overflow: "hidden", marginBottom: 24, width: "fit-content" }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 32, height: 32, border: "none", background: "transparent", color: t.textSecondary, cursor: "pointer", fontSize: 14 }}>−</button>
                <div style={{ width: 32, textAlign: "center", fontSize: 12 * fs, fontWeight: 600, borderLeft: `1px solid ${t.border}`, borderRight: `1px solid ${t.border}`, lineHeight: "32px" }}>{qty}</div>
                <button onClick={() => setQty(qty + 1)} style={{ width: 32, height: 32, border: "none", background: "transparent", color: t.textSecondary, cursor: "pointer", fontSize: 14 }}>+</button>
              </div>
              {!isMobile && (
                <button onClick={() => { setBag(b => b + qty); showToast(`Added ${qty} × ${product.title}`); }}
                  style={{ width: "100%", maxWidth: 280, padding: `${12 * fs}px 24px`, background: t.accent, color: dark ? "#1A1612" : "#fff", border: "none", borderRadius: 100, fontSize: 11 * fs, fontWeight: 600, cursor: "pointer", letterSpacing: "0.06em", textTransform: "uppercase", transition: "all 0.3s" }}>
                  Order Now — ¥{(product.price * qty).toFixed(2)}
                </button>
              )}
            </div>
          </div>
          {isMobile && (
            <div style={{ position: "sticky", bottom: 0, padding: "10px 16px", background: t.overlay, backdropFilter: "blur(16px)", borderTop: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 40 }}>
              <div><div style={{ fontSize: 9, color: t.textTertiary }}>Total</div><div style={{ fontSize: 16, fontWeight: 600, fontFamily: "'Cormorant Garamond', serif" }}>¥{(product.price * qty).toFixed(2)}</div></div>
              <button onClick={() => { setBag(b => b + qty); showToast(`Added!`); }}
                style={{ padding: "10px 22px", background: t.accent, color: dark ? "#1A1612" : "#fff", border: "none", borderRadius: 100, fontSize: 11, fontWeight: 600, cursor: "pointer", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Order Now
              </button>
            </div>
          )}
        </>
      )}

      {toast && (
        <div style={{ position: "fixed", bottom: isMobile ? 60 : 20, left: "50%", transform: "translateX(-50%)", padding: "8px 18px", background: dark ? "#C4A882" : "#2C2520", color: dark ? "#1A1612" : "#F5F0EB", borderRadius: 100, fontSize: 10, fontWeight: 600, zIndex: 100, animation: "toastIn 0.3s ease", display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}>
          ✓ {toast}
        </div>
      )}
    </div>
  );
}

// ============================================================
// REUSABLE COMPONENTS
// ============================================================
function Sec({ id, n, title, children }) {
  return (
    <section data-section={id} style={{ padding: "48px 56px", borderBottom: "1px solid rgba(232,224,214,0.04)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 28 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#C4A882", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.1em" }}>{n}</span>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 400 }}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function P({ children, s, mt }) {
  return <p style={{ fontSize: s ? 12 : 13, lineHeight: 1.8, color: "#A89B8F", marginBottom: 16, maxWidth: 600, marginTop: mt ? 12 : 0 }}>{children}</p>;
}

function H3({ children }) {
  return <h3 style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C4A882", marginBottom: 16, marginTop: 8 }}>{children}</h3>;
}

function Grid({ cols, children }) {
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10, marginBottom: 28 }}>{children}</div>;
}

function Card({ title, children, hoverable }) {
  return (
    <div className={hoverable ? "hover-glow" : ""} style={{ padding: "18px 20px", background: "rgba(196,168,130,0.03)", borderRadius: 10, border: "1px solid rgba(232,224,214,0.04)" }}>
      {title && <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 12, color: "#E8E0D6" }}>{title}</div>}
      {children}
    </div>
  );
}

function ComponentCard({ label, children }) {
  return (
    <div className="hover-glow" style={{ background: "rgba(196,168,130,0.03)", borderRadius: 10, overflow: "hidden", border: "1px solid rgba(232,224,214,0.04)" }}>
      <div style={{ padding: "16px 14px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 72 }}>{children}</div>
      <div style={{ padding: "8px 14px", borderTop: "1px solid rgba(232,224,214,0.04)", fontSize: 10, fontWeight: 600, color: "#7A6E63", letterSpacing: "0.06em", textAlign: "center" }}>{label}</div>
    </div>
  );
}

function Callout({ emoji, title, children }) {
  return (
    <div style={{ padding: "18px 20px", background: "rgba(196,168,130,0.06)", borderRadius: 10, marginBottom: 28 }}>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, color: "#E8E0D6" }}>{emoji} {title}</div>
      <div style={{ fontSize: 12, color: "#A89B8F", lineHeight: 1.8 }}>{children}</div>
    </div>
  );
}

function Li({ children }) {
  return (
    <div style={{ fontSize: 12, color: "#A89B8F", lineHeight: 1.7, paddingLeft: 14, position: "relative", marginBottom: 3 }}>
      <span style={{ position: "absolute", left: 0, top: 8, width: 4, height: 4, borderRadius: "50%", background: "rgba(196,168,130,0.3)" }} />
      {children}
    </div>
  );
}
