import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Sparkles, AdaptiveDpr } from "@react-three/drei";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Mail, Download, ExternalLink, Cloud, Shield, Terminal, Database, MapPin } from "lucide-react";
import './App.css';

// Both files loaded directly from your src/ folder
import cert1 from './cert1.jpg';
import resumePdf from './resume.pdf';

// --- BUILT-IN CLOUD ENGINEER AVATAR (No image file required) ---
const CloudAvatar = () => (
  <svg
    viewBox="0 0 200 200"
    className="profile-img"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Chandra Prakash Cloud Engineer Avatar"
    style={{ background: "radial-gradient(circle at 30% 25%, #1e293b, #090d16)" }}
  >
    <defs>
      <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f5d061" />
        <stop offset="100%" stopColor="#b8860b" />
      </linearGradient>
      <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="cloudGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#d4af37" stopOpacity="0.2" />
      </linearGradient>
    </defs>

    {/* Subtle Cloud & Network Nodes */}
    <path
      d="M52 72h32a10 10 0 0 0 1-20 14 14 0 0 0-27-3A11 11 0 0 0 52 72z"
      fill="url(#cloudGlow)"
    />
    <path
      d="M126 64h26a8 8 0 0 0 1-16 11 11 0 0 0-21-2 9 9 0 0 0-6 18z"
      fill="url(#cloudGlow)"
    />
    <circle cx="42" cy="95" r="2.5" fill="#d4af37" opacity="0.7" />
    <circle cx="158" cy="88" r="2.5" fill="#38bdf8" opacity="0.7" />
    <line x1="42" y1="95" x2="64" y2="72" stroke="#d4af37" strokeWidth="1" opacity="0.35" />
    <line x1="158" y1="88" x2="140" y2="64" stroke="#38bdf8" strokeWidth="1" opacity="0.35" />

    {/* Shoulders / Blazer */}
    <path
      d="M42 195 C44 156, 68 144, 100 144 C132 144, 156 156, 158 195 Z"
      fill="url(#suitGrad)"
      stroke="url(#goldRing)"
      strokeWidth="1.5"
    />
    <path d="M82 145 L100 172 L118 145 Z" fill="#0b1120" />

    {/* Neck */}
    <rect x="89" y="122" width="22" height="26" rx="10" fill="#d99b72" />

    {/* Head */}
    <rect x="70" y="64" width="60" height="68" rx="30" fill="#e5aa80" />

    {/* Hair */}
    <path
      d="M69 92 C68 62, 82 50, 102 50 C122 50, 133 63, 131 92 C129 76, 121 68, 104 68 C86 68, 74 75, 69 92 Z"
      fill="#111827"
    />

    {/* Glasses */}
    <rect x="77" y="88" width="19" height="13" rx="4" fill="none" stroke="#f5d061" strokeWidth="2" />
    <rect x="104" y="88" width="19" height="13" rx="4" fill="none" stroke="#f5d061" strokeWidth="2" />
    <line x1="96" y1="94" x2="104" y2="94" stroke="#f5d061" strokeWidth="2" />

    {/* Eyes & Subtle Smile */}
    <circle cx="86.5" cy="94.5" r="2.2" fill="#111827" />
    <circle cx="113.5" cy="94.5" r="2.2" fill="#111827" />
    <path
      d="M92 112 Q100 118 108 112"
      fill="none"
      stroke="#8c5338"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Outer Gold Border */}
    <circle cx="100" cy="100" r="97" fill="none" stroke="url(#goldRing)" strokeWidth="3" />
  </svg>
);

// --- COMPONENTS ---

const Navbar = () => (
  <nav className="navbar">
    <div className="logo"></div>
    <div className="nav-links">
      <a href="#about" className="nav-item">About</a>
      <a href="#skills" className="nav-item">Skills</a>
      <a href="#projects" className="nav-item">Projects</a>
      <a href="#education" className="nav-item">Education</a>
      <a href="#contact" className="nav-item">Contact</a>
    </div>
  </nav>
);

const ThemedButton = ({ href, children, icon: Icon, newTab = true, onClick }) => (
  <motion.a 
    href={href} 
    target={newTab ? "_blank" : undefined}
    rel={newTab ? "noopener noreferrer" : undefined}
    onClick={onClick}
    className="btn-themed"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    {Icon && <Icon size={16} />} {children}
  </motion.a>
);

// --- 3D TILT CARD ---
const TiltCard = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
    >
      <div className="tilt-content">{children}</div>
    </motion.div>
  );
};

// --- LIQUID TRANSITION ---
const LiquidTransition = ({ isTransitioning }) => (
  <AnimatePresence>
    {isTransitioning && (
      <>
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <filter id="water-ripple">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" />
          </filter>
        </svg>
        <div className="liquid-overlay">
          <motion.div
            className="liquid-blob"
            initial={{ width: 0, height: 0, opacity: 0 }}
            animate={{ width: "200vmax", height: "200vmax", opacity: 1 }}
            exit={{ width: "200vmax", height: "200vmax", opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </div>
      </>
    )}
  </AnimatePresence>
);

// --- ULTRA SMOOTH REVEAL ---
const Reveal = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    viewport={{ once: false, amount: 0.1 }}
    transition={{ 
      type: "spring",
      stiffness: 40,  
      damping: 15,    
      delay: delay
    }}
  >
    {children}
  </motion.div>
);

const FloatAnim = ({ children, delay = 0 }) => (
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
  >
    {children}
  </motion.div>
);

// --- VISIBLE INFINITE ROPE ---
const Rope = ({ onPull, theme }) => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let width = 100;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const resize = () => { 
        width = 100;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };
    window.addEventListener('resize', resize);
    
    let isDragging = false;
    let startX = 50; let startY = 0; 
    
    const getRestLength = () => window.innerWidth < 768 ? 300 : 150;
    
    let endX = 50; let endY = getRestLength(); 
    let velocityX = 0; let velocityY = 0;

    const animate = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      const restLength = getRestLength();
      
      if (!isDragging) {
        const k = 0.05; 
        const damping = 0.88; 
        
        const forceX = (50 - endX) * k;
        const forceY = (restLength - endY) * k;
        velocityX += forceX; velocityY += forceY;
        velocityY += 0.4; 
        velocityX *= damping; velocityY *= damping;
        endX += velocityX; endY += velocityY;
      }

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      
      const color = getComputedStyle(document.documentElement).getPropertyValue('--rope-color').trim();
      ctx.lineWidth = 3; ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(endX, endY, 6, 0, Math.PI*2);
      ctx.fillStyle = color; ctx.fill();
      
      requestAnimationFrame(animate);
    };
    animate();

    const handleStart = (clientX, clientY) => {
       const rect = canvas.getBoundingClientRect();
       const x = clientX - rect.left;
       const y = clientY - rect.top;
       if (y < 400) {
          isDragging = true;
          endX = x; endY = y;
       }
    };

    const handleMove = (clientX, clientY) => {
       if(isDragging) {
          const rect = canvas.getBoundingClientRect();
          endX = clientX - rect.left;
          endY = clientY - rect.top;
          if(endY > (window.innerWidth < 768 ? 450 : 350)) { 
             onPull(); isDragging = false; 
          }
       }
    };

    const handleEnd = () => { isDragging = false; };

    const onMouseDown = (e) => handleStart(e.clientX, e.clientY);
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onMouseUp = () => handleEnd();
    
    const onTouchStart = (e) => {
        handleStart(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e) => {
        e.preventDefault();
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = () => handleEnd();

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('touchstart', onTouchStart, {passive: false});
    canvas.addEventListener('touchmove', onTouchMove, {passive: false});
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
       window.removeEventListener('mousedown', onMouseDown);
       window.removeEventListener('mousemove', onMouseMove);
       window.removeEventListener('mouseup', onMouseUp);
       window.removeEventListener('resize', resize);
       canvas.removeEventListener('touchstart', onTouchStart);
       canvas.removeEventListener('touchmove', onTouchMove);
       canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [onPull, theme]);

  return <div className="rope-anchor"><canvas ref={canvasRef} style={{width:'100%', height:'100%'}}/></div>
}

const Cursor = () => {
  useEffect(()=>{
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    const onMove = (e) => {
        if(dot) dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        if(ring) ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return <><div id="cursor-dot" className="cursor-dot"/><div id="cursor-ring" className="cursor-ring"/></>
};

// --- APP ---
function App() {
  const [theme, setTheme] = useState("noir");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const emailAddress = "chandraprakashswami69@gmail.com";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;

  // Fixes blank page when Vite inlines resume.pdf as a base64 data: URL
  const handleViewCv = (e) => {
    if (typeof resumePdf === "string" && resumePdf.startsWith("data:")) {
      e.preventDefault();
      const base64Data = resumePdf.split(",")[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const blob = new Blob([new Uint8Array(byteNumbers)], { type: "application/pdf" });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleSwitch = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => { setTheme(t => t === 'noir' ? 'frontier' : 'noir'); }, 600);
    setTimeout(() => { setIsTransitioning(false); }, 1300);
  };

  useEffect(() => { document.body.setAttribute('data-theme', theme); }, [theme]);

  return (
    <div className="app">
      <Cursor />
      <div className="vignette-overlay" />
      <div className="noise-overlay" />
      <LiquidTransition isTransitioning={isTransitioning} />
      <Navbar />
      <Rope onPull={handleSwitch} theme={theme} />

      <div id="canvas-container">
        <Canvas dpr={[1, 1.5]}>
          <Suspense fallback={null}>
            <AdaptiveDpr pixelated />
            <Sparkles 
              count={theme === 'noir' ? 1000 : 600} 
              scale={25} size={theme === 'noir' ? 2 : 4} 
              speed={0.4} opacity={0.6} 
              color={theme === 'noir' ? "#d4af37" : "#b8860b"} 
            />
          </Suspense>
        </Canvas>
      </div>

      {/* 1. HERO */}
      <section id="about">
        <Reveal>
          <div className="content-wrapper">
            <FloatAnim>
              <CloudAvatar />
            </FloatAnim>
            <h1>Chandra Prakash</h1>
            <p style={{ color: 'var(--accent)', fontFamily: 'Cinzel', fontWeight: 'bold', letterSpacing: '4px', fontSize: '1.2rem', marginBottom:'30px' }}>
              ASPIRING CLOUD ENGINEER
            </p>
            <p style={{maxWidth: '800px', margin: '0 auto'}}>
              B.Tech Computer Science student at <strong>Lovely Professional University</strong> (Reg. No: <strong>12323757</strong>).
              Focusing on <strong>Cloud Computing</strong>, <strong>Cloud Hosting</strong>, and <strong>Online Privacy & Security</strong>.
              Learning how modern applications are deployed, hosted, and managed on the cloud.
            </p>
            <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', marginTop: '50px', flexWrap: 'wrap' }}>
              <ThemedButton href={resumePdf} icon={Download} onClick={handleViewCv}>View CV</ThemedButton>
              <ThemedButton href={gmailComposeUrl} icon={Mail}>Contact Me</ThemedButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. EASY BASIC CLOUD SKILLS */}
      <section id="skills">
        <Reveal><h2>Technical Skills</h2></Reveal>
        <div className="content-wrapper" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px' }}>
          
          <TiltCard className="skills-card">
            <h3 style={{ display:'flex', gap:'10px' }}><Cloud/> Cloud Basics</h3>
            <p>AWS Basics (EC2, S3), Cloud Hosting (Vercel), Virtualization</p>
          </TiltCard>
          
          <TiltCard className="skills-card">
            <h3 style={{ display:'flex', gap:'10px' }}><Terminal/> Operating Systems</h3>
            <p>Linux Basics, Windows, Basic Command Line (CLI)</p>
          </TiltCard>

          <TiltCard className="skills-card">
            <h3 style={{ display:'flex', gap:'10px' }}><Shield/> Networking & Security</h3>
            <p>IP Addressing, DNS, HTTP/HTTPS, Data Privacy</p>
          </TiltCard>

          <TiltCard className="skills-card">
            <h3 style={{ display:'flex', gap:'10px' }}><Database/> Databases & Tools</h3>
            <p>MySQL, MongoDB, Git, GitHub</p>
          </TiltCard>

        </div>
      </section>

      {/* 3. PROJECTS */}
      <section id="projects">
        <Reveal><h2>Featured Projects</h2></Reveal>
        <div className="content-wrapper">
          
          {/* Vyom */}
          <Reveal>
            <div className="project-row">
              <div className="project-visual">
                <TiltCard>
                  <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800" className="project-img" alt="Vyom" />
                </TiltCard>
              </div>
              <div className="project-info">
                <h3>Vyom Clothing</h3>
                <p style={{ fontWeight:'bold', color:'var(--text-main)', marginBottom:'10px' }}>E-Commerce Store</p>
                <p>
                  A premium fashion marketplace. Features dynamic cart management, 
                  secure Stripe payments, and a seamless shopping experience using Commerce.js.
                </p>
                <div style={{marginBottom:'25px'}}>
                  <span className="tech-badge">React</span><span className="tech-badge">Stripe</span><span className="tech-badge">Commerce.js</span>
                </div>
                <ThemedButton href="https://vyom-clothing-system-qrdb.vercel.app/" icon={ExternalLink}>Visit Store</ThemedButton>
              </div>
            </div>
          </Reveal>

          {/* Story Verse */}
          <Reveal>
            <div className="project-row" style={{flexDirection: 'row-reverse'}}>
              <div className="project-visual">
                <TiltCard>
                  <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800" className="project-img" alt="Story Verse" />
                </TiltCard>
              </div>
              <div className="project-info" style={{textAlign: 'right'}}>
                <h3>Story Verse</h3>
                <p style={{ fontWeight:'bold', color:'var(--text-main)', marginBottom:'10px' }}>Digital Library</p>
                <p>
                  A digital sanctuary for book lovers. Users can browse, purchase, and read books online.
                  Features tracking for reading progress and personal archives.
                </p>
                <div style={{marginBottom:'25px'}}>
                  <span className="tech-badge">MERN Stack</span><span className="tech-badge">Node.js</span><span className="tech-badge">MongoDB</span>
                </div>
                <ThemedButton href="https://reading-tracker-system1-vkbm.vercel.app/" icon={ExternalLink}>Enter Library</ThemedButton>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* 4. SINGLE CERTIFICATE */}
      <section id="certs" style={{ width: '100%', padding: '120px 20px' }}>
        <Reveal><h2>Certification</h2></Reveal>
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '40px' }}>
            <img
              src={cert1}
              className="cert-item"
              alt="NPTEL Certification - Privacy and Security in Online Social Media"
              style={{ maxWidth: '520px', width: '100%', height: 'auto', borderRadius: '12px' }}
            />
          </div>
        </Reveal>
      </section>

      {/* 5. EDUCATION */}
      <section id="education">
        <Reveal><h2>Academic Journey</h2></Reveal>
        <div className="timeline">
          
          <Reveal>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <p style={{ color:'var(--accent)', fontWeight:'bold' }}>2023 - Present</p>
              <h3>B.Tech Computer Science</h3>
              <p style={{ color:'var(--text-main)', fontWeight:'bold' }}>Lovely Professional University</p>
              <p style={{ fontSize:'0.9rem' }}>Reg. No: 12323757 | Punjab, India</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <p style={{ color:'var(--accent)', fontWeight:'bold' }}>2022 - 2023</p>
              <h3>Intermediate (12th)</h3>
              <p style={{ color:'var(--text-main)', fontWeight:'bold' }}>Vivekanand Vidhya Mandir Senior Secondary School, Bidasar</p>
              <p style={{ fontSize:'0.9rem' }}>Percentage: 70% | Rajasthan, India</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <p style={{ color:'var(--accent)', fontWeight:'bold' }}>2020 - 2021</p>
              <h3>Matriculation (10th)</h3>
              <p style={{ color:'var(--text-main)', fontWeight:'bold' }}>Vivekanand Vidhya Mandir Senior Secondary School, Bidasar</p>
              <p style={{ fontSize:'0.9rem' }}>Percentage: 88% | Rajasthan, India</p>
            </div>
          </Reveal>

        </div>
      </section>

      {/* 6. CONTACT */}
      <section id="contact">
        <Reveal>
          <h1>Contact Me</h1>
          <p>
            Open to cloud computing internships, projects, and learning opportunities.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center', marginBottom: '50px', color: '#aaa' }}>
             <p style={{display:'flex', gap:'10px'}}><Mail size={18}/> {emailAddress}</p>
             <p style={{display:'flex', gap:'10px'}}><MapPin size={18}/> Bidasar, Churu, Rajasthan 331501</p>
          </div>
          <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <ThemedButton href={gmailComposeUrl} icon={Mail}>Send via Gmail</ThemedButton>
            <ThemedButton href={`mailto:${emailAddress}`} icon={Mail} newTab={false}>Open Mail App</ThemedButton>
          </div>
          <p style={{ marginTop: '120px', opacity: 0.4, fontSize: '0.9rem' }}>
            © 2026 Chandra Prakash. All Rights Reserved.
          </p>
        </Reveal>
      </section>

    </div>
  );
}

export default App;
