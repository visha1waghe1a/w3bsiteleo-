import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, ArrowRight, Users, Trophy, HeartHandshake, Megaphone, Droplet, Shield, Ban, Mic2, Waypoints, Mountain, Car, Ticket, Star, Instagram, Facebook, Linkedin, Youtube, X } from "lucide-react";
import { motion, AnimatePresence, animate } from "framer-motion";

// ----------
// Configuration & Data
// ----------

const CONFIG = {
  CLUB_NAME: "Leo Club of Mumbai Young Achievers",
  TERM: "2025–26",
  THEME: "Where Legacy Begins",
  URL: "https://leomya.org", // Replace with actual URL
  SOCIALS: {
    instagram: "https://www.instagram.com/leoclubof_mya/", // Replace with actual handles
    facebook: "https://facebook.com/leomya",
    linkedin: "https://www.linkedin.com/company/leo-club-of-mumbai-young-achivers/",
    youtube: "https://youtube.com/@keepingupwithlcmya?si=UzUjyY3EYqiukoET"
  }
};

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Team", href: "#team" },
  { name: "Initiatives", href: "#initiatives" },
];

const TEAM_MEMBERS = [
  { name: "Leo Lion Aayush Desai", title: "Club President", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Lion Sanskar Raja", title: "Vice President", img: "/assets/team/placeholder.jpg" },
  { name: "MJF Leo Lion Shashank Maheshwari", title: "Advisor & Mentor", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Lion Sudhanshu Maheshwari", title: "Advisor & Mentor", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Pratik Kumar", title: "Tamer & Tail Twister", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Lion Zaahir Kherani", title: "Twinning Director", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Kavish Pandya", title: "Sports Director", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Harsh Rathi", title: "Fellowship Director", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Darshil Shah", title: "Fellowship Director", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Niti Seksaria", title: "Service Director", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Dhiren Vichare", title: "Global Membership Team", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Bansari Jhaveri", title: "Global Leadership Team", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Tisya Asrani", title: "Global Service Team", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Gopika Agrawal", title: "PR & Marketing", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Komal Jagwani", title: "PR & Marketing", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Kush Desai", title: "Treasury", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Aditya Desai", title: "Treasury", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Arsheen Shaikh", title: "Secretarial", img: "/assets/team/placeholder.jpg" },
  { name: "Leo Tatvam Mittal", title: "Secretarial", img: "/assets/team/placeholder.jpg" }
];

const INITIATIVES_CARDS = [
  {
    id: "leadership",
    icon: <Trophy className="h-8 w-8 text-white" />,
    title: "Leadership",
    description: "Where ideas meet grants. A platform for young innovators to pitch and build.",
    fullDescription: "Our flagship initiative, the MYA Pitch Fest, is more than just a competition; it's an incubator for change. We provide a platform for young, aspiring entrepreneurs to present their groundbreaking ideas to a panel of seasoned investors and mentors. The goal is not just to win, but to build. We offer grants, guidance, and the resources needed to turn a brilliant concept into a real-world, impactful venture. It's where young minds meet bold money, and where the legacies of tomorrow's leaders begin.",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-a-team-of-business-people-working-at-a-cafe-42110-large.mp4"
  },
  {
    id: "fellowship",
    icon: <Users className="h-8 w-8 text-white" />,
    title: "Fellowship",
    description: "From Salsa Nights to Dubai Diaries, we create bonds that last a lifetime.",
    fullDescription: (
      <>
        <h2 className="text-4xl font-light text-white mb-4">Forging Bonds. Creating Legends.</h2>
        <p className="text-white/80 mb-12">At the Leo Club of Mumbai Young Achievers, fellowship is the beating heart of our legacy. It's in the shared laughter, the collective cheers, and the unbreakable bonds forged long after the meetings have ended. We believe that the greatest stories aren't just written during service projects, but in the unforgettable experiences we create together. This year, we're taking fellowship to a whole new level with a lineup of events designed to connect, challenge, and celebrate.</p>
        
        <div className="space-y-16">
          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">MYA Premier League 2.0: More Than a Game</h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-white/80 leading-relaxed">The pitch is calling, and a legacy is on the line. The MYA Premier League is back, and it's bigger, bolder, and more intense than ever. This isn't just a tournament; it's a saga of passion and pride. Imagine the thrill of one intense auction where strategies are born, followed by a season where eight teams and over sixty players battle it out. We're talking fierce rivalries, stunning comebacks, and the birth of new legends. With cash prizes on the line and an entire year of bragging rights, this is where you don't just play the game—you become a part of its history. Are you ready to claim victory?</p>
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50">Video/Image Placeholder</div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">The Wildest: Travel, Explore, Throttle</h3>
             <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50 order-last md:order-first">Video/Image Placeholder</div>
              <p className="text-white/80 leading-relaxed">Forget the brochure—we're offering the dream. This year's international fellowship initiative is Throttle: The Dubai Diaries. This is a curated three-night, four-day escape to the city of the future, designed not for tourists, but for adventurers. We're talking about more than just seeing the sights; we're talking about feeling the roar of a supercar's engine as you take the wheel and drive through breathtaking landscapes. This is your chance to form global connections, experience unparalleled luxury, and create stories you'll be telling for a lifetime. This isn't a vacation; it's an adrenaline-fueled expedition. Your adventure awaits.</p>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">Salsa Night: Feel the Rhythm</h3>
             <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-white/80 leading-relaxed">Let the music take control. Join us for an electrifying evening of rhythm and connection at our exclusive Salsa Night. Whether you're a seasoned dancer or have never stepped on a dance floor before, this is your night to let loose, learn the passionate moves of salsa, and lose yourself in the energy of the moment. It’s an experience crafted to bring our members together through the universal language of dance, creating a vibrant atmosphere where new friendships are just a dance step away.</p>
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50">Video/Image Placeholder</div>
            </div>
          </div>
        </div>
      </>
    ),
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-group-of-friends-partying-happily-4640-large.mp4"
  },
  {
    id: "service",
    icon: <HeartHandshake className="h-8 w-8 text-white" />,
    title: "Service",
    description: "Empowering communities through skill-building, blood donation, and dignity projects.",
    fullDescription: (
      <>
        <h2 className="text-4xl font-light text-white mb-4">This Isn't Charity. It's a Revolution.</h2>
        <p className="text-white/80 mb-12">Service is the bedrock of our legacy. For the Leo Club of Mumbai Young Achievers, it's not about passive gestures; it's about igniting a revolution of action and empathy. We believe in moving beyond the surface to tackle the root of the issues that affect our community. We don't just give a handout; we offer a hand up. Our mission is to empower the forgotten, amplify the silenced, and build a future where dignity and opportunity are available to all. This is our commitment, brought to life through projects that aim to create real, sustainable change.</p>
        
        <div className="space-y-16">
          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">Project Dignity: Let's Serve The Ones in Need</h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-white/80 leading-relaxed">Imagine an existence where your identity is erased, your worth forgotten, and your presence becomes a whisper. For thousands of widows in our society, this is a daily reality. They are left without support, income, or the basic dignity every human deserves. Project Dignity is our answer. We are stepping in to restore what has been lost, providing essential resources, medical care, and, most importantly, a community that sees, hears, and respects them. We are turning whispers back into names and shadows back into vibrant individuals.</p>
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50">Video/Image Placeholder</div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">Project Enough: STOP</h3>
             <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50 order-last md:order-first">Video/Image Placeholder</div>
              <p className="text-white/80 leading-relaxed">Enough silence. Enough turning away. Domestic violence is a shadow that thrives in the quiet corners of our society, and we are dragging it into the light. Project Enough is our unwavering stand against abuse in all its forms. In a powerful collaboration with Khaitan & Co, Advocates since 1911, we are creating a movement of awareness, intervention, and support. Through impactful short films, legal aid workshops, and community outreach, we are not just raising our voices—we are arming victims with the resources and courage to say "Enough."</p>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">MYA Blood Bank: When Time is Life, We Will Be There.</h3>
             <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-white/80 leading-relaxed">In a medical emergency, a single pint of blood is the most precious gift in the world. Yet, its scarcity can mean the difference between life and death. The MYA Blood Bank is our promise to the community: when time is life, we will be there. This is more than a donation drive; it's a life-saving network. We are building a comprehensive database of donors and organizing large-scale camps to ensure that anytime, anywhere, a call for blood never goes unanswered.</p>
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50">Video/Image Placeholder</div>
            </div>
          </div>
          
          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">Empowering the Future: Workshops for Sustainable Change</h3>
            <div className="space-y-8">
                <p className="text-white/80 leading-relaxed"><strong className="text-white">Skill Building for the Underprivileged:</strong> We are launching a series of workshops that provide practical, marketable skills to those who need them most. From vocational training to digital literacy, our goal is to unlock potential and create pathways to financial independence, breaking the cycle of poverty.</p>
                <p className="text-white/80 leading-relaxed"><strong className="text-white">Voice Workshops for Girls:</strong> A leader's journey often begins with the confidence to speak. These workshops are a dedicated space for young girls to discover the power of their own voice. Through public speaking, debate, and self-expression sessions, we are nurturing the next generation of female leaders, communicators, and changemakers.</p>
            </div>
          </div>
        </div>
      </>
    ),
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-volunteers-working-in-a-food-bank-42222-large.mp4"
  },
  {
    id: "pr-marketing",
    icon: <Megaphone className="h-8 w-8 text-white" />,
    title: "PR & Marketing",
    description: "Amplifying our message through innovative campaigns and documenting our journey.",
    fullDescription: (
      <>
        <h2 className="text-4xl font-light text-white mb-4">Crafting the Narrative. Building the Buzz.</h2>
        <p className="text-white/80 mb-12">In a world saturated with noise, a powerful story is the only thing that cuts through. At the Leo Club of Mumbai Young Achievers, our PR & Marketing isn't just about promotion; it's about crafting a compelling narrative that captures the essence of our legacy. We are the storytellers, the strategists, and the architects of our club's voice. Our mission is to ensure that every act of service, every leadership milestone, and every moment of fellowship resonates far beyond our immediate circle, inspiring a wider movement of positive change.</p>
        
        <div className="space-y-16">
          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">Viral Rewired: Engineering the Conversation</h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-white/80 leading-relaxed">We're rewriting the rules of engagement. Viral Rewired is our dynamic digital strategy, designed to engineer conversations that matter. Through cutting-edge content, strategic collaborations, and data-driven campaigns, we don't just follow trends—we create them. This is where creativity meets analytics to build a powerful online presence that is authentic, engaging, and impossible to ignore.</p>
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50">Video/Image Placeholder</div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">The Leo Collective: A Symphony of Voices</h3>
             <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50 order-last md:order-first">Video/Image Placeholder</div>
              <p className="text-white/80 leading-relaxed">Our legacy is a chorus of many voices. The Leo Collective is our innovative podcast and interview series, where we bring together thought leaders, changemakers, and our very own members to share their stories. It's a platform for inspiration, a space for meaningful dialogue, and a testament to the diverse talent within our community. We're not just telling our story; we're creating a symphony of voices that inspires action.</p>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-light text-[#FFD700] mb-4">The Prologue & Hall of Records: Documenting the Legacy</h3>
             <div className="grid md:grid-cols-2 gap-8 items-center">
              <p className="text-white/80 leading-relaxed">Every great story deserves to be told. The Prologue (our official PR docket) and the Hall of Records (our Secretarial docket) are the meticulously crafted chronicles of our journey. These aren't just reports; they are beautifully designed narratives that document every milestone, celebrate every achievement, and preserve the moments that define our term. This is how we ensure our legacy is not just lived, but remembered.</p>
              <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center text-white/50">Video/Image Placeholder</div>
            </div>
          </div>
        </div>
      </>
    ),
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-person-typing-on-a-computer-keyboard-4565-large.mp4"
  }
];


// ----------
// Utilities & Hooks
// ----------

/**
 * A simple utility for conditionally joining class names.
 * @param {...(string|boolean|null|undefined)} parts - The class names or conditions.
 * @returns {string} The combined class names.
 */
const cls = (...parts) => parts.filter(Boolean).join(" ");

/**
 * A hook to manage the document head for SEO and metadata.
 */
const useHead = () => {
  useEffect(() => {
    document.title = `${CONFIG.CLUB_NAME} — ${CONFIG.THEME} (${CONFIG.TERM})`;
    
    // Set meta description
    const metaDescription = document.createElement("meta");
    metaDescription.name = "description";
    metaDescription.content = `Official website of the ${CONFIG.CLUB_NAME} (${CONFIG.TERM}). Service, Leadership, Fellowship. ${CONFIG.THEME}.`;
    document.head.appendChild(metaDescription);

    // Set JSON-LD structured data
    const ldJsonScript = document.createElement("script");
    ldJsonScript.type = "application/ld+json";
    ldJsonScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: CONFIG.CLUB_NAME,
      url: CONFIG.URL,
      logo: `${CONFIG.URL}/assets/logo.svg`,
      sameAs: Object.values(CONFIG.SOCIALS)
    });
    document.head.appendChild(ldJsonScript);

    // Cleanup function to remove the elements on component unmount
    return () => {
      document.head.removeChild(metaDescription);
      document.head.removeChild(ldJsonScript);
    };
  }, []);
};


// ----------
// Reusable Components
// ----------

const Section = ({ id, className, children, ariaLabel }) => (
  <section id={id} aria-label={ariaLabel || id} className={cls("relative w-full", className)}>
    {children}
  </section>
);

const Container = ({ className, children }) => (
  <div className={cls("mx-auto max-w-[1440px] px-5 sm:px-6 md:px-8", className)}>{children}</div>
);

const NavItem = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="relative px-3 py-2 text-sm text-white/90 transition-colors hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00FFFF]"
  >
    {children}
    <span className="absolute inset-x-2 -bottom-1 h-[2px] scale-x-0 bg-[#FFD700] transition-transform group-hover:scale-x-100" />
  </a>
);

/**
 * An animated counter component.
 * @param {object} props - The component props.
 * @param {number} props.to - The number to animate to.
 * @param {number} [props.duration=2.5] - The duration of the animation in seconds.
 * @returns {JSX.Element}
 */
const Counter = ({ to, duration = 2.5 }) => {
  const countRef = useRef(null);

  useEffect(() => {
    const node = countRef.current;
    if (!node) return;

    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = Math.round(value);
      }
    });

    // Cleanup function to stop the animation if the component unmounts
    return () => controls.stop();
  }, [to, duration]);

  return <span ref={countRef}>0</span>;
};

/**
 * A custom cursor component that displays a white dot.
 */
const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
    />
  );
};

/**
 * A button with a ripple effect on hover.
 */
const RippleButton = ({ children, className, isCard = false, as: Component = 'a', ...props }) => {
  const handleMouseMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--mouse-x', `${x}px`);
    btn.style.setProperty('--mouse-y', `${y}px`);
  };

  const contentWrapperClass = isCard
    ? "relative z-10"
    : "relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-white";

  return (
    <Component
      onMouseMove={handleMouseMove}
      className={cls(
        "ripple-btn relative overflow-hidden group",
        className
      )}
      {...props}
    >
      <div className={contentWrapperClass}>
        {children}
      </div>
    </Component>
  );
};


// ----------
// Header & Navigation
// ----------

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Effect to detect scroll position for header styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on initial render
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={cls(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-white/10 bg-black/50 backdrop-blur-lg" : "bg-transparent"
      )}
      role="banner"
    >
      <Container className="flex h-16 items-center justify-between">
        {/* Left: Logo */}
        <a href="#home" className="flex items-center gap-3">
          <img src="https://res.cloudinary.com/daojydl14/image/upload/e_background_removal/v1755273222/Untitled_design_hgvmmf.png" alt="Leo Club MYA Logo" className="h-10 w-auto" />
          <span className="text-sm tracking-wide text-white/90">LCMYA • {CONFIG.TERM}</span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 group" aria-label="Primary">
          {NAV_LINKS.map(link => <NavItem key={link.href} href={link.href}>{link.name}</NavItem>)}
        </nav>

        {/* Right: CTA */}
        <div className="hidden md:flex">
          <RippleButton
            href="#join"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#111]"
          >
            Join The Legacy <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </RippleButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden inline-flex items-center gap-2 rounded-full border border-white/40 px-3 py-1.5 text-white"
          aria-label="Open Menu"
        >
          <span>Menu</span>
        </button>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/70"
              onClick={closeMenu}
            >
              <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-x-0 top-0 rounded-b-2xl bg-[#111] p-6 shadow-2xl"
                aria-label="Mobile"
              >
                <div className="flex items-center justify-between">
                  <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
                    <img src="https://res.cloudinary.com/daojydl14/image/upload/e_background_removal/v1755273222/Untitled_design_hgvmmf.png" alt="Leo Club MYA Logo" className="h-10 w-auto" />
                    <span className="text-sm tracking-wide text-white/90">LCMYA • {CONFIG.TERM}</span>
                  </a>
                  <button className="text-sm text-white/80" onClick={closeMenu} aria-label="Close Menu">Close</button>
                </div>
                <div className="mt-6 grid gap-3 text-lg">
                  {NAV_LINKS.map(link => <a key={link.href} onClick={closeMenu} className="py-2 text-white/90" href={link.href}>{link.name}</a>)}
                  <RippleButton
                    onClick={closeMenu} 
                    href="#join"
                    className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#111]"
                  >
                    Join The Legacy
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </RippleButton>
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
};


// ----------
// Hero Section
// ----------

const Hero = ({ onOpenAnthem, setSelectedCard }) => {
  const handleCardLinkClick = (e, cardId) => {
    e.preventDefault();
    const card = INITIATIVES_CARDS.find(c => c.id === cardId);
    if (card) {
      setSelectedCard(card);
    }
  };

  return (
    <Section id="home" ariaLabel="Home / Hero" className="pt-16">
      <div className="relative">
        {/* Background Video */}
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-b-[2.5rem]">
          <video
            className="h-full w-full object-cover opacity-40"
            src="https://assets.mixkit.co/videos/preview/mixkit-flying-over-a-large-city-at-night-4288-large.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster="https://storage.googleapis.com/gemini-prod-us-west1-assets/leomya/hero-poster.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#111]/70 to-[#111]" />
        </div>

        <Container className="py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="md:col-span-7"
            >
              <img src="https://res.cloudinary.com/daojydl14/image/upload/e_background_removal/v1755273222/Untitled_design_hgvmmf.png" alt="Leo Club MYA Logo" className="h-64 w-auto mb-4" />
              <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl">Where <span className="text-[#FFD700]">Legacy</span> Begins</h1>
              <p className="mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
                The {CONFIG.CLUB_NAME}. The {CONFIG.TERM} term is here. A new era of service, leadership, and fellowship awaits.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <RippleButton 
                  href="#about" 
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#111]"
                >
                  Explore Our Vision <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </RippleButton>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-5"
            >
              <div className="rounded-2xl bg-black p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-black p-5 text-center flex flex-col h-full border border-white/10">
                    <p className="text-xs tracking-widest text-white">A GROWING MOVEMENT</p>
                    <div className="flex-grow flex items-center justify-center">
                        <p className="text-7xl font-light text-white">
                            <Counter to={82} />+
                        </p>
                    </div>
                    <p className="text-xs text-white">Members & Still Growing</p>
                  </div>
                  <div className="rounded-xl bg-black p-5 border border-white/10">
                    <p className="text-xs tracking-widest text-white">OUR THREE PILLARS</p>
                    <p className="mt-3 text-sm text-white/90">
                      We are built on a foundation of <span className="font-semibold uppercase text-[#FFD700]">Service</span>, <span className="font-semibold uppercase text-[#FFD700]">Leadership</span>, and <span className="font-semibold uppercase text-[#FFD700]">Fellowship</span>. Every action makes a tangible impact.
                    </p>
                  </div>
                  <RippleButton 
                    href="#initiatives" 
                    isCard={true}
                    className="rounded-xl bg-white p-5 border border-black/10 text-black"
                  >
                    <p className="text-xs tracking-widest text-black/70 transition-colors duration-300 group-hover:text-white">EXPLORE OUR INITIATIVES</p>
                    <p className="mt-3 text-sm text-black/90 transition-colors duration-300 group-hover:text-white">See the projects that define our mission and drive our passion.</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm text-black transition-colors duration-300 group-hover:text-white">Go to Initiatives <ArrowRight className="h-4 w-4"/></div>
                  </RippleButton>
                  <div className="rounded-xl bg-black p-5 border border-white/10">
                    <p className="text-xs tracking-widest text-white">SIGNATURE EVENTS</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <RippleButton href="#!" onClick={(e) => handleCardLinkClick(e, 'leadership')} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#111]">MYA Pitch Fest <ArrowRight className="h-3 w-3"/></RippleButton>
                      <RippleButton href="#!" onClick={(e) => handleCardLinkClick(e, 'fellowship')} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#111]">The Wildest: Dubai <ArrowRight className="h-3 w-3"/></RippleButton>
                      <RippleButton href="#!" onClick={(e) => handleCardLinkClick(e, 'fellowship')} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#111]">The Concert <ArrowRight className="h-3 w-3"/></RippleButton>
                    </div>
                  </div>
                  <button onClick={onOpenAnthem} className="col-span-full rounded-xl bg-black p-5 text-left transition-colors hover:bg-gray-900 border border-white/10">
                    <div className="flex items-center gap-3 text-white">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg:white/10"><Play className="h-5 w-5"/></span>
                      <div>
                        <p className="text-sm">Watch Our Anthem: <span className="italic">“We Rise”</span></p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>
    </Section>
  );
};


// ----------
// Anthem Modal
// ----------

const AnthemModal = ({ open, onClose }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (open) {
      const playPromise = videoElement.play();
      if (playPromise !== undefined) {
          playPromise.catch(error => console.error("Video play failed:", error));
      }
    } else {
      videoElement.pause();
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="anthem-title"
        >
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border:white/10 bg-[#0b0b0b] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 id="anthem-title" className="text-sm text-white">Club Anthem — “We Rise”</h3>
              <button className="text-sm text-white/70 hover:text-white" onClick={onClose} aria-label="Close">Close</button>
            </div>
            <div className="aspect-video bg-black">
              <video 
                ref={videoRef} 
                controls 
                className="h-full w-full" 
                src="https://res.cloudinary.com/daojydl14/video/upload/v1756310228/CROWN_CREST_-_5TH_INSTALLATION_CEREMONY_2_iude2s.mp4" 
                poster="https://storage.googleapis.com/gemini-prod-us-west1-assets/leomya/anthem-poster.jpg" 
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


// ----------
// About Section
// ----------

const About = ({ onOpenAnthem }) => (
  <Section id="about" className="py-20 md:py-28">
    <Container>
      <div className="grid gap-10 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-6"
        >
          <p className="text-xs tracking-[0.2em] text-white/60">ABOUT THE LEO CLUB OF MYA</p>
          <h2 className="mt-3 text-3xl font-light text-white sm:text-4xl">We Are The Pulse, We Are The Flame.</h2>
          <p className="mt-5 leading-relaxed text-white/80">
            The {CONFIG.CLUB_NAME} (MYA) is more than just a club; it's a movement. As the youth wing of Lions Clubs International, we are a collective of passionate, bold, and driven individuals committed to creating a lasting impact on our community. Our journey for {CONFIG.TERM} is guided by a simple yet powerful theme: “{CONFIG.THEME}.” We don't just participate; we lead. We don't just help; we empower.
          </p>
          <h3 className="mt-8 text-2xl font-light text:white">From City Lights to Service Calls</h3>
          <p className="mt-4 leading-relaxed text-white/80">
            Our mission is to provide young people with an opportunity for development and contribution, individually and collectively, as responsible members of the local, national, and international community. We turn every challenge into a game and every spark into an arc, building a legacy of positive change through dedicated service, transformative leadership, and unforgettable fellowship.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-6"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
            <img 
              src="https://storage.googleapis.com/gemini-prod-us-west1-assets/leomya/about-still.jpg" 
              alt="MYA members during a service activity" 
              className="h-full w-full object-cover" 
            />
          </div>
        </motion.div>
      </div>
    </Container>
  </Section>
);


// ----------
// Team Section
// ----------

const Team = () => (
  <Section id="team" className="py-20 md:py-28">
    <Container>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-light text-white sm:text-4xl"
      >
        Meet the Team for {CONFIG.TERM}
      </motion.h2>
      <p className="mt-2 text-white/70">A legacy is not built by one, but by many.</p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {TEAM_MEMBERS.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.4) }}
            className="group overflow-hidden rounded-2xl border border-white/10 bg:white/[0.04] transition-colors hover:bg-white/[0.07]"
          >
            <div className="aspect-square bg-gradient-to-br from-white/10 to-white/0">
              <img src={member.img} alt={`Portrait of ${member.name}`} className="h-full w-full object-cover object-top"/>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-medium text-white">{member.name}</h3>
              <p className="mt-1 text-xs text-white/60">{member.title}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
);


// ----------
// Initiatives Section
// ----------

const InitiativeCard = ({ icon, title, description, videoSrc, onClick }) => {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Autoplay prevented: ", error);
        });
      }
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsHovered(false);
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative aspect-[9/12] overflow-hidden rounded-2xl border border-white/10 text-left"
      whileHover={{ scale: 1.02 }}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500"
        style={{ opacity: isHovered ? 0.4 : 0 }}
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify:end p-6 text-white">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mb-4"
        >
          <p className="text-sm">{description}</p>
        </motion.div>
        <div className="flex items-center gap-4">
          <span className="text-4xl">{typeof icon === 'string' ? icon : React.cloneElement(icon, { className: "h-8 w-8 text-white" })}</span>
          <h3 className="text-2xl font-light">{title}</h3>
        </div>
      </div>
    </motion.button>
  );
};

const InitiativeDetail = ({ card, onClose }) => {
  return (
    <motion.div 
      className="fixed inset-0 z-[70] bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Container className="py-28 max-h-screen overflow-y-auto">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-white/80 hover:text-white">
            <X className="h-8 w-8" />
          </button>
        </div>
        <div className="mt-8">
            {typeof card.fullDescription === 'string' ? (
                <div className="grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <div className="flex items-center gap-4">
                            <span className="text-6xl">{card.icon}</span>
                            <h2 className="text-5xl font-light text-white">{card.title}</h2>
                        </div>
                        <p className="mt-6 text-lg text-white/80 leading-relaxed">
                            {card.fullDescription}
                        </p>
                    </div>
                    <div className="aspect-video rounded-2xl overflow-hidden">
                        <video src={card.videoSrc} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                    </div>
                </div>
            ) : (
                card.fullDescription
            )}
        </div>
      </Container>
    </motion.div>
  )
};

const Initiatives = ({ selectedCard, setSelectedCard }) => {
  return (
    <Section id="initiatives" className="py-20 md:py-28">
      <Container>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-light text-white sm:text-4xl"
        >
          Our Plans & Policies for {CONFIG.TERM}
        </motion.h2>
        <p className="mt-2 text-white/70">Fun and purpose—that’s our core. Here's a look at the groundbreaking initiatives we are launching this year.</p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INITIATIVES_CARDS.map(card => (
            <InitiativeCard 
              key={card.id}
              {...card}
              onClick={() => setSelectedCard(card)}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};


// ----------
// Join Us / Contact Form
// ----------

const Join = () => {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Honeypot check for spam
    if (data.website) return;

    // Basic client-side validation
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(data.email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    if (!/^(\\+?91[-\\s]?)?[6-9]\\d{9}$/.test(data.phone)) {
      setError("Please enter a valid 10-digit Indian phone number.");
      setStatus("error");
      return;
    }

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, you would fetch to your backend here.
    // For now, we'll just simulate success.
    console.log("Form submitted:", data);
    setStatus("success");
    form.reset();
  };

  return (
    <Section id="join" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="text-3xl font-light text-white sm:text-4xl">Become a Mumbai Young Achiever</h2>
            <p className="mt-2 text-white/80">Ready to Build Your Legacy?</p>
            <p className="mt-4 text-white/70">
              Joining the Leo Club of MYA means becoming part of a family dedicated to making a difference. You will develop leadership skills, participate in life‑changing service projects, and build friendships that last a lifetime. If you have the passion to serve and the drive to lead, we want you on our team.
            </p>
          </div>
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-lg font-medium text-white">Register Your Interest</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-xs text-white/70">Full Name</label>
                  <input id="name" name="name" required className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#00FFFF]" placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs text-white/70">Email Address</label>
                  <input id="email" name="email" type="email" required className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#00FFFF]" placeholder="you@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs text-white/70">Phone Number</label>
                  <input id="phone" name="phone" inputMode="tel" required className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text:white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#00FFFF]" placeholder="98XXXXXXXX" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="reason" className="block text-xs text-white/70">Tell us why you want to join MYA</label>
                  <textarea id="reason" name="reason" rows={4} required className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white placeholder:white/30 focus:outline-none focus:ring-2 focus:ring-[#00FFFF]" placeholder="Share a short note" />
                </div>
                {/* Honeypot field for spam prevention */}
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
              </div>

              {status === "error" && <p className="mt-3 text-sm text-red-400">{error}</p>}
              {status === "success" && (
                <div className="mt-4 rounded-lg border border-green-500/30 bg-green-500/20 p-3 text-sm text-green-300">
                  Thank You! We've received your interest and will be in touch soon.
                </div>
              )}

              <div className="mt-6">
                <RippleButton
                  as="button"
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#111] disabled:opacity-70"
                >
                  {status === "submitting" ? "Submitting…" : "I'm Ready to Rise!"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </RippleButton>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
};


// ----------
// Footer
// ----------

const Footer = () => (
  <footer className="relative border-t border-white/10 bg-[#0b0b0b]">
    <Container className="py-10 text-center">
      <div>
        <p className="text-sm text-white">{CONFIG.CLUB_NAME}</p>
        <p className="text-xs text-white/60">© {new Date().getFullYear()} {CONFIG.CLUB_NAME}</p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <a href={CONFIG.SOCIALS.instagram} aria-label="Instagram" className="text-white/70 hover:text-white"><Instagram className="h-6 w-6" /></a>
        <a href={CONFIG.SOCIALS.linkedin} aria-label="LinkedIn" className="text-white/70 hover:text-white"><Linkedin className="h-6 w-6" /></a>
        <a href={CONFIG.SOCIALS.youtube} aria-label="YouTube" className="text-white/70 hover:text-white"><Youtube className="h-6 w-6" /></a>
      </div>

      <p className="mt-6 text-xs text-white/50">All Right Reserved, All Wrong Reversed.</p>
    </Container>
  </footer>
);


// ----------
// App Shell
// ----------

export default function App() {
  useHead();
  const [anthemOpen, setAnthemOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="min-h-screen bg-[#111] font-sans text-white selection:bg-[#00FFFF] selection:text-[#111]">
      <CustomCursor />
      <style>{`
        :root { 
          --bg: #111111; 
          --fg: #ffffff; 
          --accent: #00FFFF; 
          --gold: #FFD700; 
        }
        html { 
          scroll-behavior: smooth; 
          scroll-padding-top: 4rem; /* Offset for fixed header */
        }
        body { 
          font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"; 
          cursor: none;
        }
        a, button {
          cursor: none;
        }
        h1, h2, h3 { 
          font-family: 'Raleway', 'Montserrat', 'Inter', ui-sans-serif, system-ui; 
          font-weight: 300; 
        }
        .custom-cursor {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: white;
          position: fixed;
          top: 0;
          left: 0;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9999;
          transition: width 0.2s, height 0.2s, background-color 0.2s;
          will-change: transform;
          mix-blend-mode: difference;
        }
        .ripple-btn::before {
          content: '';
          position: absolute;
          top: var(--mouse-y);
          left: var(--mouse-x);
          width: 0;
          height: 0;
          background: #111;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.4s ease, height 0.4s ease;
          z-index: 0;
        }
        .ripple-btn:hover::before {
          width: 250px; 
          height: 250px;
        }
        @media (prefers-reduced-motion: reduce) { 
          html { scroll-behavior: auto; }
          * { 
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          } 
        }
      `}</style>

      <Header />
      <main>
        <Hero onOpenAnthem={() => setAnthemOpen(true)} setSelectedCard={setSelectedCard} />
        <About onOpenAnthem={() => setAnthemOpen(true)} />
        <Team />
        <Initiatives selectedCard={selectedCard} setSelectedCard={setSelectedCard} />
        <Join />
      </main>
      <Footer />

      <AnthemModal open={anthemOpen} onClose={() => setAnthemOpen(false)} />
      <AnimatePresence>
        {selectedCard && <InitiativeDetail card={selectedCard} onClose={() => setSelectedCard(null)} />}
      </AnimatePresence>
    </div>
  );
}
