export default function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #FFF0F5 0%, #FFE4EF 50%, #FFF0F5 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      fontFamily: "'Helvetica Neue', Arial, sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background dots */}
      {[
        { top: "8%", left: "6%", size: 10 },
        { top: "15%", right: "10%", size: 6 },
        { bottom: "20%", left: "8%", size: 8 },
        { bottom: "10%", right: "6%", size: 12 },
        { top: "50%", left: "3%", size: 5 },
        { top: "30%", right: "4%", size: 7 },
      ].map((d, i) => (
        <div key={i} style={{
          position: "absolute",
          width: d.size, height: d.size,
          borderRadius: "50%",
          background: "#F9A8C9",
          opacity: 0.5,
          top: d.top, left: (d as {left?: string}).left,
          right: (d as {right?: string}).right,
          bottom: (d as {bottom?: string}).bottom,
          animation: `blink ${2 + i * 0.4}s ease-in-out infinite`,
        }} />
      ))}

      <div style={{ textAlign: "center", maxWidth: "420px", width: "100%" }}>

        {/* Hello Kitty SVG */}
        <div style={{
          animation: "float 3s ease-in-out infinite",
          display: "inline-block",
          marginBottom: "2rem",
          filter: "drop-shadow(0 8px 24px rgba(249,168,201,0.5))",
        }}>
          <svg width="180" height="180" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            {/* Head */}
            <ellipse cx="100" cy="105" rx="72" ry="68" fill="white" stroke="#F9A8C9" strokeWidth="2"/>
            {/* Left ear */}
            <ellipse cx="44" cy="52" rx="22" ry="26" fill="white" stroke="#F9A8C9" strokeWidth="2"/>
            <ellipse cx="44" cy="54" rx="12" ry="16" fill="#FFB6C8"/>
            {/* Right ear */}
            <ellipse cx="156" cy="52" rx="22" ry="26" fill="white" stroke="#F9A8C9" strokeWidth="2"/>
            <ellipse cx="156" cy="54" rx="12" ry="16" fill="#FFB6C8"/>
            {/* Eyes */}
            <ellipse cx="78" cy="98" rx="7" ry="8" fill="#222"/>
            <ellipse cx="122" cy="98" rx="7" ry="8" fill="#222"/>
            <circle cx="80" cy="95" r="2.5" fill="white"/>
            <circle cx="124" cy="95" r="2.5" fill="white"/>
            {/* Nose */}
            <ellipse cx="100" cy="112" rx="4" ry="3" fill="#F9A8C9"/>
            {/* Whiskers left */}
            <line x1="28" y1="108" x2="74" y2="113" stroke="#ccc" strokeWidth="1.5"/>
            <line x1="28" y1="118" x2="74" y2="118" stroke="#ccc" strokeWidth="1.5"/>
            <line x1="28" y1="128" x2="74" y2="123" stroke="#ccc" strokeWidth="1.5"/>
            {/* Whiskers right */}
            <line x1="172" y1="108" x2="126" y2="113" stroke="#ccc" strokeWidth="1.5"/>
            <line x1="172" y1="118" x2="126" y2="118" stroke="#ccc" strokeWidth="1.5"/>
            <line x1="172" y1="128" x2="126" y2="123" stroke="#ccc" strokeWidth="1.5"/>
            {/* Bow — top right of head */}
            <g transform="translate(138, 36)">
              <polygon points="0,0 -18,10 0,20" fill="#FF91B4"/>
              <polygon points="0,0 18,10 0,20" fill="#FF6BA8"/>
              <circle cx="0" cy="10" r="5" fill="#FF91B4"/>
            </g>
          </svg>
        </div>

        {/* Text */}
        <h1 style={{
          fontSize: "clamp(1.5rem, 5vw, 2.25rem)",
          fontWeight: 300,
          color: "#C2185B",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
          lineHeight: 1.2,
        }}>
          Risha Pumarai
        </h1>

        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          background: "white",
          border: "1.5px solid #F9A8C9",
          borderRadius: "100px",
          padding: "0.5rem 1.5rem",
          marginBottom: "1.75rem",
        }}>
          <span style={{
            width: 7, height: 7,
            borderRadius: "50%",
            background: "#F9A8C9",
            display: "inline-block",
            animation: "blink 1.4s ease-in-out infinite",
          }} />
          <span style={{ fontSize: "0.8125rem", color: "#C2185B", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>
            Coming soon
          </span>
        </div>

        <p style={{
          fontSize: "0.9375rem",
          color: "#E991B8",
          lineHeight: 1.7,
          fontWeight: 300,
        }}>
          Something cute is on its way. ✿
        </p>

      </div>
    </div>
  );
}
