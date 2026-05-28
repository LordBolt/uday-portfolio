import React, { useState, useEffect, useRef } from 'react';
import { Play, Image as ImageIcon, BookOpen, X, Download, ExternalLink, Heart, ArrowRight, ChevronLeft, ChevronRight, PenTool, MonitorPlay, Sparkles, Mail, FileText, Users, Target, Lightbulb, TrendingUp, MoveHorizontal, Info } from 'lucide-react';

// ==========================================
// 🛠️ ANIMATION COMPONENT 
// Memory-optimized intersection observer
// ==========================================
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FadeInSection = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setVisible] = useState(prefersReducedMotion);
  const domRef = useRef();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(domRef.current);
        }
      });
    }, { threshold: 0.15 }); 

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.disconnect(); };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-[opacity,transform] duration-1000 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ==========================================
// 📝 MOCK PORTFOLIO DATA
// ==========================================
const portfolioItems = [
  {
    id: 1,
    title: "A Game in Storyline",
    type: "course", 
    source: "https://lordbolt.github.io/course-storage/Game_Example/story.html", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Game_Example.jpg"
  },
  {
    id: 2,
    title: "DiSC Assessment Quiz",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/DiSC_Assessement_Test/story.html", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/DISC_Assessment.jpg"
  },
  {
    id: 3,
    title: "Misc. videos",
    type: "video",
    source: "https://lordbolt.github.io/course-storage/Mix.mp4", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Cut.jpg"
  },
  {
    id: 4,
    title: "5 Ways to Manage Distractions",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/5_Ways_to_Manage_Distractions/story.html",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Managing_Distractions.jpg"
  },
    {
    id: 11,
    title: "Mobile-First Microlearning",
    type: "course", 
    source: "https://lordbolt.github.io/course-storage/microlearning.html", 
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Scenario Based Activity",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/Self_Awareness_Scenario_Based_Activity/story.html",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Scenarios.jpg"
  },
  {
    id: 7,
    title: "Mastering Emotional Intelligence",
    type: "video",
    source: "https://lordbolt.github.io/course-storage/Animated_Video.mp4",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/EQ.jpg"
  },
  {
    id: 8,
    title: "Animated Video",
    type: "video",
    source: "https://lordbolt.github.io/course-storage/Animated_Video.mp4",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Learning_Styles.jpg"
  },
  {
    id: 9,
    title: "Branching Course/Recap Content",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/Trusted_Advisor/story.html",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Trusted_Advisor.jpg"
  },
  {
    id: 10,
    title: "Excel Cheat Sheet",
    type: "document",
    source: "https://lordbolt.github.io/course-storage/Excel_Cheat_Sheet.pdf", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Cheat_Sheet.jpg"
  }
];

// ==========================================
// 📝 CASE STUDIES DATA 
// ==========================================
const caseStudiesData = [
  {
    id: 101,
    title: "Optimizing Storyline with JavaScript",
    tagline: "Bypassing native triggers for scalable, dynamic scoring.",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "Corporate learners requiring complex, randomized assessments.",
      challenge: "Building complex scoring logic and dynamic feedback in Articulate Storyline traditionally requires hundreds of convoluted variables and triggers. This creates file bloat, lag, and makes future updates a maintenance nightmare.",
      solution: "Embedded custom JavaScript directly into the Storyline file to handle all math, arrays, and scoring logic invisibly in the background. The script processes user inputs and seamlessly returns localized feedback.",
      impact: "The final course file is significantly lighter, completely scalable, and eliminated 'trigger-lag' for the end user.",
      // Optional: add more image URLs to this array for process shots, wireframes, etc.
      gallery: [
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      ],
    }
  },
  {
    id: 102,
    title: "AI-Assisted LXD Portfolio",
    tagline: "Designing a modern web experience using AI and React.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "Hiring managers, recruiters, and Learning Experience Design peers.",
      challenge: "Standard ID portfolios rely on restrictive, templated builders (like Wix or Google Sites) that fail to demonstrate an understanding of modern UI/UX design, accessibility, and technical adaptability.",
      solution: "Architected a custom, responsive web application from scratch. I utilized advanced prompting workflows alongside Large Language Models to rapidly prototype, debug, and deploy a React/Tailwind frontend.",
      impact: "Showcases a deep understanding of modern web technologies, aesthetic layout principles, and the ability to leverage AI as a powerful co-pilot to multiply development efficiency.",
      // Optional: add more image URLs to this array for process shots, wireframes, etc.
      gallery: [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      ],
    }
  },
  {
    id: 103,
    title: "Native Mobile Microlearning",
    tagline: "A swipe-based retail simulator built with vanilla web tech.",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "Deskless retail employees.",
      challenge: "Standard SCORM courses are clunky on mobile. When accessed on a phone, text is unreadable, buttons are hard to tap, and the horizontal layout causes high friction for frontline workers.",
      solution: "Bypassed traditional authoring tools entirely to build a lightweight, 'Tinder-style' swipe game using native HTML, CSS, and vanilla JS.",
      impact: "Delivered a friction-free, app-like experience that loads instantly, proving advanced technical LXD capabilities outside the boundaries of typical eLearning software.",
      // Optional: add more image URLs to this array for process shots, wireframes, etc.
      gallery: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      ],
    }
  }
];

// ==========================================
// 📝 SKILLS DATA 
// ==========================================
const skills = [
  {
    category: "Instructional Design & Strategy",
    icon: <PenTool size={22} />,
    items: ["Customer & Product Education", "Learning Experience Design (LXD)", "Curriculum & Storyboarding", "Scenario & Interactive Learning", "Blended Learning (ILT, VILT, WBT)", "UI/UX Flaw Identification"]
  },
  {
    category: "Course Authoring & Media",
    icon: <MonitorPlay size={22} />,
    items: ["Articulate Storyline 360", "Adobe After Effects", "Articulate Rise 360", "Adobe Premiere Pro", "SCORM Development", "Adobe Audition", "Camtasia", "Adobe Photoshop", "Canva", "Adobe Illustrator"]
  },
  {
    category: "AI Content Creation",
    icon: <Sparkles size={22} />,
    items: ["AI Topic Analysis & Structuring", "Generate Storyboards & Scripts", "Iterative Enhancement Workflows", "Prompt Engineering & AI Ideation"]
  },
  {
    category: "LMS & Learning Tech",
    icon: <BookOpen size={22} />,
    items: ["Moodle LMS Administration", "Course Creation & User Management", "Troubleshooting & Reporting", "LMS Optimization"]
  }
];

// ==========================================
// 🎨 NAVIGATION STYLES (warm editorial)
// ==========================================
const NAV_BASE = 'fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full p-1 md:p-1.5 flex gap-0.5 md:gap-1 transition-[transform,opacity,background-color,border-color,box-shadow] duration-300 ease-out backdrop-blur-sm ';
const NAV_MOBILE_HIDDEN = ' -translate-y-[calc(100%+2.5rem)] opacity-0 pointer-events-none';
const MOBILE_NAV_MQ = '(max-width: 767px)';
const NAV_CLASS_TOP = `${NAV_BASE}bg-white/90 border border-stone-200/80 shadow-paper`;
const NAV_CLASS_SCROLLED = `${NAV_BASE}bg-cream-50/95 border border-stone-300/80 shadow-paper`;

// Project type filter options (UI only — data stays in portfolioItems)
const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'course', label: 'Courses' },
  { id: 'video', label: 'Videos' },
  { id: 'document', label: 'Documents' },
];

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [activeSkillTab, setActiveSkillTab] = useState(0);
  // Filter state for project carousel (does not change portfolioItems data)
  const [projectFilter, setProjectFilter] = useState('all');
  
  // Conditional UI State
  const [showProjectScroll, setShowProjectScroll] = useState(false);
  const [showCaseStudyScroll, setShowCaseStudyScroll] = useState(false);
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });
  const [capabilitySpotlight, setCapabilitySpotlight] = useState({ x: 50, y: 50, visible: false });
  
  // Performance Refs
  const scrollRef = useRef(null);
  const progressBarRef = useRef(null);
  const caseStudyScrollRef = useRef(null);
  const caseStudyProgressBarRef = useRef(null);
  const navRef = useRef(null);
  const pageProgressRef = useRef(null);
  const heroRef = useRef(null);

  // Filtered list derived from portfolioItems (same objects, no copy)
  const visibleProjects =
    projectFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.type === projectFilter);

  // ==========================================
  // ✨ CONDITIONAL SCROLL DETECTION ✨
  // ==========================================
  useEffect(() => {
    const checkScrollable = () => {
      if (scrollRef.current) {
        setShowProjectScroll(scrollRef.current.scrollWidth > scrollRef.current.clientWidth);
      }
      if (caseStudyScrollRef.current) {
        setShowCaseStudyScroll(caseStudyScrollRef.current.scrollWidth > caseStudyScrollRef.current.clientWidth);
      }
    };

    const timeoutId = setTimeout(checkScrollable, 150);
    window.addEventListener('resize', checkScrollable);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', checkScrollable);
    };
  }, [projectFilter, visibleProjects.length, caseStudiesData.length]);

  // ==========================================
  // ✨ THE ANTI-JUMP SCROLL LOCK ✨
  // ==========================================
  useEffect(() => {
    if (selectedItem || selectedCaseStudy) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.paddingRight = '0px';
    }
    return () => { 
      document.body.style.overflow = ''; 
      document.documentElement.style.overflow = '';
      document.body.style.paddingRight = '0px';
    };
  }, [selectedItem, selectedCaseStudy]);

  // ==========================================
  // 🔗 MODAL OPEN / CLOSE + HASH DEEP LINKS
  // ==========================================
  const closeModal = () => {
    setSelectedItem(null);
    setSelectedCaseStudy(null);
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const openProject = (item) => {
    setSelectedItem(item);
    history.replaceState(null, '', `#project-${item.id}`);
  };

  const openCaseStudy = (study) => {
    setSelectedCaseStudy(study);
    history.replaceState(null, '', `#case-${study.id}`);
  };
  
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  // Page scroll progress (top accent bar)
  const updatePageScrollProgress = () => {
    const el = document.documentElement;
    const height = el.scrollHeight - el.clientHeight;
    const progress = height > 0 ? (el.scrollTop / height) * 100 : 0;
    if (pageProgressRef.current) {
      pageProgressRef.current.style.width = `${progress}%`;
    }
  };

  // High-performance scroll tracking for Projects
  const handleScroll = () => {
    if (scrollRef.current && progressBarRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollWidth === clientWidth) return;
      
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      progressBarRef.current.style.width = `${Math.max(2, progress)}%`;
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
  };

  // High-performance scroll tracking for Case Studies
  const handleCaseStudyScroll = () => {
    if (caseStudyScrollRef.current && caseStudyProgressBarRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = caseStudyScrollRef.current;
      if (scrollWidth === clientWidth) return;
      
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      caseStudyProgressBarRef.current.style.width = `${Math.max(2, progress)}%`;
    }
  };

  const scrollCaseStudyLeft = () => {
    if (caseStudyScrollRef.current) caseStudyScrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
  };
  const scrollCaseStudyRight = () => {
    if (caseStudyScrollRef.current) caseStudyScrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
  };

  const handleCapabilityTilt = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 8;
    const rotateY = (px - 0.5) * 10;
    card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
    card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
  };

  const resetCapabilityTilt = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  // ==========================================
  // 🔗 HASH ON LOAD — open project/case from URL
  // ==========================================
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash.startsWith('project-')) {
      const id = parseInt(hash.replace('project-', ''), 10);
      const item = portfolioItems.find((p) => p.id === id);
      if (item) setSelectedItem(item);
    } else if (hash.startsWith('case-')) {
      const id = parseInt(hash.replace('case-', ''), 10);
      const study = caseStudiesData.find((s) => s.id === id);
      if (study) setSelectedCaseStudy(study);
    }
  }, []);

  // Desktop-only hero parallax for dynamic feel.
  useEffect(() => {
    if (!heroRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!window.matchMedia('(pointer:fine)').matches) return undefined;

    const handleMouseMove = (event) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      setHeroParallax({
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      });
    };

    const reset = () => setHeroParallax({ x: 0, y: 0 });
    const currentHero = heroRef.current;
    currentHero.addEventListener('mousemove', handleMouseMove);
    currentHero.addEventListener('mouseleave', reset);
    return () => {
      currentHero.removeEventListener('mousemove', handleMouseMove);
      currentHero.removeEventListener('mouseleave', reset);
    };
  }, []);

  // ==========================================
  // ⌨️ ESCAPE — close any open modal
  // ==========================================
  useEffect(() => {
    if (!selectedItem && !selectedCaseStudy) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, selectedCaseStudy]);

  // Global window scroll tracker + robust active section detection
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'));

    const updateActiveSection = () => {
      const midpoint = window.innerHeight * 0.4;
      let closestSection = sections[0]?.id ?? 'home';
      let closestDistance = Number.POSITIVE_INFINITY;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - midpoint);
        const sectionContainsMidpoint = rect.top <= midpoint && rect.bottom >= midpoint;

        if (sectionContainsMidpoint) {
          closestSection = section.id;
          closestDistance = -1;
          return;
        }

        if (closestDistance !== -1 && distance < closestDistance) {
          closestDistance = distance;
          closestSection = section.id;
        }
      });

      setActiveSection((prev) => (prev === closestSection ? prev : closestSection));
    };

    let navScrolled = window.scrollY > 40;
    let navHiddenMobile = false;
    let lastScrollY = window.scrollY;

    const applyNavClasses = () => {
      if (!navRef.current) return;
      const base = navScrolled ? NAV_CLASS_SCROLLED : NAV_CLASS_TOP;
      const hideOnMobile = window.matchMedia(MOBILE_NAV_MQ).matches && navHiddenMobile;
      navRef.current.className = base + (hideOnMobile ? NAV_MOBILE_HIDDEN : '');
    };

    applyNavClasses();
    updatePageScrollProgress();
    updateActiveSection();

    const handleWindowScroll = () => {
      const y = window.scrollY;
      navScrolled = y > 40;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (window.matchMedia(MOBILE_NAV_MQ).matches && !prefersReducedMotion) {
        if (y < 60) {
          navHiddenMobile = false;
        } else if (y > lastScrollY + 8) {
          navHiddenMobile = true;
        } else if (y < lastScrollY - 8) {
          navHiddenMobile = false;
        }
      } else {
        navHiddenMobile = false;
      }
      lastScrollY = y;

      applyNavClasses();
      updatePageScrollProgress();
      updateActiveSection();
    };

    const handleResize = () => {
      if (!window.matchMedia(MOBILE_NAV_MQ).matches) {
        navHiddenMobile = false;
      }
      applyNavClasses();
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleWindowScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navBtnClass = (section) =>
    `px-2.5 py-1.5 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap transition-all ${
      activeSection === section
        ? 'bg-accent text-white shadow-paper'
        : 'text-ink-light hover:text-ink hover:bg-cream-100'
    }`;

  return (
    <div className="min-h-screen bg-editorial-shell text-ink-muted relative overflow-x-hidden font-sans flex flex-col">
      {/* Page scroll progress — thin accent bar at top of viewport */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-0.5 bg-stone-200">
        <div ref={pageProgressRef} className="h-full bg-accent transition-[width] duration-75 ease-out" style={{ width: '0%' }} />
      </div>

      {/* ==========================================
          BACKGROUND LAYER — paper grain + vignette
          ========================================== */}
      <div className="bg-editorial-grain" aria-hidden="true" />
      <div className="bg-editorial-vignette" aria-hidden="true" />

      {/* ==========================================
          NAVIGATION BAR
          ========================================== */}
      <div ref={navRef} className={NAV_CLASS_TOP}>
        <button onClick={() => scrollTo('home')} className={navBtnClass('home')}>Home</button>
        <button onClick={() => scrollTo('projects')} className={navBtnClass('projects')}>Projects</button>
        <button onClick={() => scrollTo('casestudies')} className={navBtnClass('casestudies')}>
          <span className="md:hidden">Cases</span>
          <span className="hidden md:inline">Case Studies</span>
        </button>
        <button onClick={() => scrollTo('skills')} className={navBtnClass('skills')}>Skills</button>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 flex-1">
        
        {/* ==========================================
            HERO SECTION
            ========================================== */}
        <section id="home" ref={heroRef} className="relative overflow-hidden bg-cream-100 pt-32 min-h-screen z-10">
          {/* 3 — soft accent blobs (hero only) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div
                className="bg-hero-blob bg-hero-blob-1 absolute -top-24 -right-32 w-[30rem] h-[30rem] rounded-full bg-accent/15 blur-3xl"
            />
            <div
                className="bg-hero-blob bg-hero-blob-2 absolute top-1/3 -left-40 w-[24rem] h-[24rem] rounded-full bg-stone-400/15 blur-3xl"
            />
            <div
                className="bg-hero-blob bg-hero-blob-3 absolute bottom-28 right-1/4 w-72 h-72 rounded-full bg-accent/10 blur-3xl"
            />
          </div>

          <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-center min-h-[calc(100vh-8rem)] gap-12 md:gap-8 pb-28 relative z-10">
          
          {/* Left Text Block */}
          <div
            className="space-y-8 flex-1 w-full max-w-2xl text-center md:text-left transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translate(${heroParallax.x * 4}px, ${heroParallax.y * 3}px)` }}
          >
            <FadeInSection delay={0}>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-ink leading-[1.08] tracking-tight">
                Translating complexity <br className="hidden lg:block" /> 
                into <span className="text-accent">clarity.</span>
              </h1>
            </FadeInSection>
            
            <FadeInSection delay={200}>
              <div className="space-y-4 max-w-xl mx-auto md:mx-0">
                <p className="font-serif text-2xl md:text-3xl leading-snug tracking-tight text-ink md:border-l-2 md:border-accent/35 md:pl-5">
                  Hi, I'm <span className="text-accent font-semibold">Uday.</span>
                </p>
                <p className="text-lg md:text-xl text-ink-muted/95 leading-[1.8] font-light text-balance">
                  I design <span className="text-ink font-medium">end-to-end learning solutions</span>. By blending <span className="text-accent font-medium">adult learning theories</span> with <span className="text-ink font-medium">premium multimedia</span>, I translate complex concepts into intuitive and engaging training programs.
                </p>
              </div>
            </FadeInSection>
            
            <FadeInSection delay={400}>
              <div className="flex flex-nowrap items-center justify-center md:justify-start gap-2 md:gap-4 pt-4">
                <button 
                  onClick={() => scrollTo('projects')} 
                  className="h-11 shrink-0 px-4 md:px-8 md:h-auto md:py-3.5 bg-accent text-white text-sm md:text-base font-bold rounded-full hover:bg-accent-dark shadow-paper hover:shadow-paper-hover transition-all flex items-center justify-center gap-1.5 md:gap-2"
                >
                  <span className="md:hidden">Projects</span>
                  <span className="hidden md:inline">Explore Projects</span>
                  <ArrowRight size={16} className="md:w-[18px] md:h-[18px]" />
                </button>
                <a 
                  href="https://www.linkedin.com/in/udaypatel2790" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="h-11 w-11 shrink-0 md:w-auto md:h-auto md:p-3.5 bg-white text-ink-muted border border-stone-200/80 rounded-full hover:bg-cream-200 hover:text-ink hover:border-stone-300/80 transition-all flex items-center justify-center group shadow-paper"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a 
                  href="mailto:upatel2790@gmail.com" 
                  className="h-11 w-11 shrink-0 md:w-auto md:h-auto md:p-3.5 bg-white text-ink-muted border border-stone-200/80 rounded-full hover:bg-cream-200 hover:text-ink hover:border-stone-300/80 transition-all flex items-center justify-center group shadow-paper"
                  title="Email Me"
                  aria-label="Email Me"
                >
                  <Mail size={20} className="group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="/Uday_Resume.pdf" 
                  download="Uday_Patel_Resume.pdf"
                  className="h-11 w-11 shrink-0 md:w-auto md:h-auto md:px-6 md:py-3.5 bg-white text-ink-muted border border-stone-200/80 rounded-full hover:bg-cream-200 hover:text-ink hover:border-stone-300/80 transition-all flex items-center justify-center gap-2 font-bold group shadow-paper"
                  title="Download Resume"
                  aria-label="Download Resume"
                >
                  <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
                  <span className="hidden md:inline">Resume</span>
                </a>
              </div>
            </FadeInSection>
          </div>

          {/* Right Portrait Block */}
          <FadeInSection delay={300} className="flex-1 flex justify-center md:justify-end w-full max-w-[280px] sm:max-w-[320px] md:max-w-md">
                <div className="relative aspect-square w-full rounded-full border border-stone-200/80 p-2 bg-white shadow-paper group">
              <img 
                src="/profile.jpg" 
                alt="Uday Patel"
                className="rounded-full w-full h-full object-cover bg-stone-100 text-stone-400 text-sm flex items-center justify-center" 
              />
              {/* Subtle accent ring */}
              <div className="absolute inset-0 rounded-full border border-accent/20 shadow-[0_0_30px_rgba(196,92,62,0.08)] pointer-events-none transition-[border-color,box-shadow] duration-500 group-hover:border-accent/40"></div>
            </div>
          </FadeInSection>

          </div>

          {/* 7 — organic wave into white projects band */}
          <div className="absolute bottom-0 left-0 right-0 text-white pointer-events-none leading-[0]" aria-hidden="true">
            <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="block w-full h-10 md:hidden drop-shadow-[0_-2px_10px_rgba(28,25,23,0.07)]">
              <path
                fill="currentColor"
                d="M0,50 C360,46 720,54 1080,48 C1260,46 1380,52 1440,50 L1440,64 L0,64 Z"
              />
            </svg>
            <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="hidden md:block w-full h-20 drop-shadow-[0_-2px_10px_rgba(28,25,23,0.07)]">
              <path
                fill="currentColor"
                d="M0,42 C360,4 720,58 1080,26 C1260,12 1380,50 1440,42 L1440,64 L0,64 Z"
              />
            </svg>
          </div>
        </section>

        {/* ==========================================
            PROJECTS SECTION
            ========================================== */}
        <section id="projects" className="py-14 md:py-24 w-full bg-white relative z-10">
          <FadeInSection delay={0}>
            <div className="max-w-6xl w-full mx-auto px-6 mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="text-left w-full">
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-ink mb-4 tracking-tight text-left">Learning experiences</h2>
                <p className="text-ink-light/90 max-w-2xl text-base md:text-lg leading-relaxed font-medium text-left">A curated selection of interactive modules, videos, and design architecture.</p>
                {visibleProjects.some((item) => item.type === 'course') && (
                  <p
                    role="note"
                    className="lg:hidden flex items-start gap-2.5 mt-4 p-3.5 rounded-xl bg-accent-muted border border-accent/20 text-sm text-ink-muted font-medium text-left max-w-2xl"
                  >
                    <Info size={18} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Interactive courses work best on a desktop browser—the full layout and interactions are designed for a larger screen.</span>
                  </p>
                )}
                {/* Project type filters — UI only; add items in portfolioItems above */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {PROJECT_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setProjectFilter(f.id)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                        projectFilter === f.id
                          ? 'bg-accent text-white border-accent shadow-paper'
                          : 'bg-white text-ink-muted border-stone-200/80 hover:border-stone-300/80 hover:bg-cream-50'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Responsive Navigation Arrows / Swipe Indicator - conditionally rendered */}
              {showProjectScroll && (
                <div className="flex items-center gap-3 mt-2 md:mt-0">
                  <div className="hidden [@media(pointer:fine)]:flex items-center gap-2">
                    <button onClick={scrollLeft} className="p-3 rounded-full bg-white border border-stone-200/80 hover:bg-cream-50 hover:border-stone-300/80 text-ink transition-all shadow-paper">
                      <ChevronLeft size={24} />
                    </button>
                    <button onClick={scrollRight} className="p-3 rounded-full bg-white border border-stone-200/80 hover:bg-cream-50 hover:border-stone-300/80 text-ink transition-all shadow-paper">
                      <ChevronRight size={24} />
                    </button>
                  </div>
                  <div className="flex [@media(pointer:fine)]:hidden items-center gap-2 text-ink-light text-sm font-medium">
                    <MoveHorizontal size={16} className="animate-pulse text-accent/70" /> Swipe
                  </div>
                </div>
              )}
            </div>
          </FadeInSection>
          
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className={`flex overflow-x-auto gap-4 md:gap-8 px-6 md:px-12 xl:px-[calc((100%-1152px)/2)] snap-x snap-mandatory pb-6 md:pb-12 pt-2 md:pt-4 hide-scrollbar scroll-smooth ${!showProjectScroll && 'md:justify-center xl:justify-start'}`}
          >
            {visibleProjects.map((item, index) => (
              <FadeInSection key={item.id} delay={index * 80} className="w-[min(72vw,17.5rem)] md:w-[24rem] lg:w-[28rem] shrink-0 snap-center flex flex-col group cursor-pointer">
                <div 
                  onClick={() => openProject(item)}
                  className="flex flex-col h-full bg-white border border-stone-200/80 rounded-2xl md:rounded-3xl p-4 md:p-6 transition-[transform,background-color,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-stone-300/80 hover:shadow-paper-hover motion-reduce:hover:translate-y-0"
                >
                  {/* Image Container */}
                  <div className="w-full aspect-[16/9] relative rounded-xl md:rounded-2xl overflow-hidden bg-stone-100 mb-3 md:mb-4 border border-stone-200">
                    <img 
                      src={item.thumbnail} 
                      alt={item.title} 
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-[transform] duration-500 motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-60"></div>
                    
                    {/* Badge */}
                    <div className="absolute top-4 right-4 bg-white/95 px-3 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-bold text-ink-muted border border-stone-200 uppercase tracking-wider shadow-sm">
                      {item.type === 'course' && <><BookOpen size={12} className="text-accent" /> Course</>}
                      {item.type === 'video' && <><Play size={12} className="text-accent" /> Video</>}
                      {item.type === 'image' && <><ImageIcon size={12} className="text-accent" /> Graphic</>}
                      {item.type === 'document' && <><FileText size={12} className="text-accent" /> Document</>}
                    </div>
                  </div>
                  
                  {/* Text Container - Centered vertically without description */}
                  <div className="flex flex-col flex-1 justify-center">
                    <h3 className="text-lg md:text-2xl font-bold text-ink leading-tight group-hover:text-accent transition-colors">{item.title}</h3>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          {showProjectScroll && (
            <FadeInSection delay={400}>
              <div className="max-w-6xl mx-auto px-6 mt-4 flex justify-center">
                <div className="w-full max-w-md h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  {/* DOM Manipulation handled via Ref for zero-render high performance */}
                  <div 
                    ref={progressBarRef}
                    className="h-full bg-accent rounded-full transition-[width] duration-75 ease-linear w-0"
                    style={{ width: '2%' }}
                  ></div>
                </div>
              </div>
            </FadeInSection>
          )}
        </section>

        {/* ==========================================
            CASE STUDIES SECTION
            ========================================== */}
        <section id="casestudies" className="py-14 md:py-24 w-full relative z-10 bg-cream-100">
          <div className="max-w-6xl mx-auto px-6">
          <FadeInSection delay={0}>
            <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="text-left w-full">
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-ink mb-4 tracking-tight">Design stories</h2>
                <p className="text-ink-light/90 max-w-2xl text-base md:text-lg leading-relaxed font-medium">Deep dives into learning strategy, problem solving, and business impact.</p>
              </div>
              
              {/* Responsive Navigation Arrows / Swipe Indicator */}
              {showCaseStudyScroll && (
                <div className="flex items-center gap-3 mt-2 md:mt-0">
                  <div className="hidden [@media(pointer:fine)]:flex items-center gap-2">
                    <button onClick={scrollCaseStudyLeft} className="p-3 rounded-full bg-white border border-stone-200/80 hover:bg-cream-50 hover:border-stone-300/80 text-ink transition-all shadow-paper">
                      <ChevronLeft size={24} />
                    </button>
                    <button onClick={scrollCaseStudyRight} className="p-3 rounded-full bg-white border border-stone-200/80 hover:bg-cream-50 hover:border-stone-300/80 text-ink transition-all shadow-paper">
                      <ChevronRight size={24} />
                    </button>
                  </div>
                  <div className="flex [@media(pointer:fine)]:hidden items-center gap-2 text-ink-light text-sm font-medium">
                    <MoveHorizontal size={16} className="animate-pulse text-accent/70" /> Swipe
                  </div>
                </div>
              )}
            </div>
          </FadeInSection>
          </div>

          <div 
            ref={caseStudyScrollRef}
            onScroll={handleCaseStudyScroll}
            className={`flex overflow-x-auto gap-4 md:gap-8 px-6 md:px-12 xl:px-[calc((100%-1152px)/2)] snap-x snap-mandatory pb-6 md:pb-12 pt-2 md:pt-4 hide-scrollbar scroll-smooth ${!showCaseStudyScroll && 'md:justify-center xl:justify-start'}`}
          >
            {caseStudiesData.map((study) => (
              <div key={study.id} className="w-[min(72vw,16.5rem)] md:w-[20rem] lg:w-[22rem] shrink-0 snap-center">
                <div 
                  onClick={() => openCaseStudy(study)}
                  className="group relative flex flex-col h-full bg-white border border-stone-200/80 rounded-2xl md:rounded-[2rem] overflow-hidden cursor-pointer transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-stone-300/80 hover:shadow-paper-hover aspect-[3/4] md:aspect-[4/5] md:min-h-[400px] motion-reduce:hover:translate-y-0"
                >
                  <img 
                    src={study.thumbnail} 
                    alt={study.title} 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-[transform] duration-500 motion-reduce:group-hover:scale-100"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/20 to-ink/85"></div>

                  <div className="relative z-10 flex flex-col justify-end h-full p-5 md:p-8">
                    <h3 className="text-lg md:text-2xl font-serif font-bold text-white mb-1.5 md:mb-2 leading-tight group-hover:text-accent-light transition-colors">{study.title}</h3>
                    <p className="text-stone-200/95 text-xs md:text-sm font-medium leading-[1.7] line-clamp-2 md:line-clamp-3">{study.tagline}</p>
                    
                    <div className="mt-4 md:mt-6 flex items-center text-[10px] md:text-xs font-bold uppercase tracking-wider text-accent-light group-hover:text-white transition-colors">
                      Read Case Study <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {showCaseStudyScroll && (
            <FadeInSection delay={400}>
              <div className="max-w-6xl mx-auto mt-4 flex justify-center">
                <div className="w-full max-w-md h-1.5 bg-stone-200 rounded-full overflow-hidden">
                  <div 
                    ref={caseStudyProgressBarRef}
                    className="h-full bg-accent rounded-full transition-[width] duration-75 ease-linear w-0"
                    style={{ width: '2%' }}
                  ></div>
                </div>
              </div>
            </FadeInSection>
          )}
        </section>

        {/* ==========================================
            SKILLS SECTION (Interactive Tab Dashboard)
            ========================================== */}
        <section id="skills" className="py-14 md:py-24 w-full bg-white relative z-10">
          <div className="max-w-6xl mx-auto px-6">
          <FadeInSection delay={0}>
            <div className="mb-8 md:mb-12 text-center md:text-left">
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-ink mb-4 tracking-tight">Capabilities</h2>
              <p className="text-ink-light/90 max-w-2xl text-base md:text-lg leading-relaxed font-medium">The software, methodologies, and tools I use to build experiences.</p>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            <div className="flex flex-col lg:flex-row w-full bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-paper min-h-0 md:min-h-[400px]">
              
              {/* Left Column: Sidebar Tabs */}
              <div className="w-full lg:w-[380px] shrink-0 bg-cream-50 border-b lg:border-b-0 lg:border-r border-stone-200/80 p-4 lg:p-6 flex flex-row lg:flex-col lg:justify-center gap-2 overflow-x-auto hide-scrollbar snap-x relative z-20">
                {skills.map((skill, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveSkillTab(idx)}
                    className={`w-full flex items-center gap-3 p-3 lg:p-4 rounded-xl transition-[background-color,border-color,box-shadow,color] duration-300 snap-start whitespace-nowrap text-left border focus:outline-none ${
                      activeSkillTab === idx 
                      ? 'bg-accent-muted border-accent/20'
                      : 'border-transparent hover:bg-white hover:border-stone-200/80'
                    }`}
                  >
                    <div className={`transition-colors duration-300 ${activeSkillTab === idx ? 'text-accent' : 'text-stone-400'}`}>
                      {React.cloneElement(skill.icon, { size: 18 })}
                    </div>
                    <span className={`font-semibold tracking-wide transition-colors duration-300 text-[14px] ${activeSkillTab === idx ? 'text-ink' : 'text-ink-light'}`}>
                      {skill.category}
                    </span>
                  </button>
                ))}
              </div>

              {/* Right Column: Active Content Window */}
              <div
                className="capability-spotlight w-full flex-1 p-5 md:p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden bg-cream-50/50"
                style={{
                  '--spotlight-x': `${capabilitySpotlight.x}%`,
                  '--spotlight-y': `${capabilitySpotlight.y}%`,
                  '--spotlight-opacity': capabilitySpotlight.visible ? 1 : 0,
                }}
                onMouseMove={(e) => {
                  if (!window.matchMedia('(pointer:fine)').matches) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  setCapabilitySpotlight({ x, y, visible: true });
                }}
                onMouseLeave={() => setCapabilitySpotlight((prev) => ({ ...prev, visible: false }))}
              >
                
                {/* Decorative background glow for the active window */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full pointer-events-none"></div>
                
                {/* Two-column structural list */}
                <div key={activeSkillTab} className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 relative z-10 animate-skill-fade motion-reduce:animate-none">
                  {skills[activeSkillTab].items.map((item, i) => (
                    <div
                      key={i}
                      className="capability-card group rounded-xl px-1 py-1.5 transition-colors duration-300 motion-reduce:transition-none"
                      onMouseMove={handleCapabilityTilt}
                      onMouseLeave={resetCapabilityTilt}
                    >
                      <span className="text-ink-muted/95 font-semibold text-[14px] lg:text-[15px] leading-[1.75] group-hover:text-ink transition-colors">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
                
              </div>
            </div>
          </FadeInSection>
          </div>
        </section>

      </div>

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="border-t border-stone-200 py-8 relative z-10 bg-cream-100">
        <div className="flex flex-col items-center justify-center gap-2 text-sm text-ink-light font-semibold tracking-wide">
          <div className="flex items-center gap-2">
            made with <Heart size={16} className="text-accent shrink-0" strokeWidth={2.5} fill="transparent" /> by Uday
          </div>
        </div>
      </footer>

      {/* ==========================================
          MODAL 1: MEDIA VIEWER
          ========================================== */}
      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans">
          <div 
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-modal-fade motion-reduce:animate-none"
            onClick={closeModal}
          ></div>
          
          <div className="relative bg-white border border-stone-200 w-full max-w-6xl rounded-2xl shadow-paper-lg overflow-hidden flex flex-col h-[85vh] animate-modal-slide motion-reduce:animate-none">
            
            <div className="flex justify-between items-center p-6 border-b border-stone-200 bg-cream-50">
              <div className="flex items-center gap-3">
                <h3 className="font-serif font-bold text-ink text-xl">{selectedItem.title}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent border border-accent/30 bg-accent-muted px-2 py-1 rounded-full">
                  {selectedItem.type}
                </span>
              </div>
              <button 
                onClick={closeModal}
                className="p-3 bg-white text-ink-light hover:text-ink hover:bg-stone-100 rounded-xl transition-[background-color,color,transform] border border-stone-200 hover:scale-105 motion-reduce:hover:scale-100"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 bg-stone-100 overflow-hidden flex items-center justify-center relative">
              {(selectedItem.type === 'course' || selectedItem.type === 'video' || selectedItem.type === 'document') && (
                <iframe 
                  src={selectedItem.source} 
                  className="w-full h-full border-0 absolute inset-0"
                  title={selectedItem.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}

              {selectedItem.type === 'image' && (
                <img 
                  src={selectedItem.source} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-contain p-4"
                />
              )}
            </div>
            
            {(selectedItem.type === 'course' || selectedItem.type === 'document') && (
               <div className="p-5 bg-cream-50 border-t border-stone-200 text-center">
                 <a 
                   href={selectedItem.source} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-dark font-bold transition-colors uppercase tracking-wider"
                 >
                   Open {selectedItem.type === 'course' ? 'course' : 'document'} in full screen <ExternalLink size={16} />
                 </a>
               </div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 2: CASE STUDY SIDE SHEET 
          ========================================== */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-[70] flex justify-end font-sans">
          <div 
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-modal-fade motion-reduce:animate-none"
            onClick={closeModal}
          ></div>
          
          <div className="relative w-full md:w-[600px] lg:w-[700px] h-full bg-white border-l border-stone-200 shadow-paper-lg flex flex-col overflow-hidden animate-sheet-slide motion-reduce:animate-none">
            
            <button 
              onClick={closeModal} 
              className="absolute top-6 right-6 z-20 p-3 bg-white text-ink-muted hover:text-ink hover:bg-stone-100 rounded-full transition-[background-color,color,transform] border border-stone-200 shadow-paper hover:scale-105 motion-reduce:hover:scale-100"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="flex-1 overflow-y-auto hide-scrollbar">
              
              <div className="w-full h-64 md:h-80 relative bg-stone-100">
                <img 
                  src={selectedCaseStudy.thumbnail} 
                  alt={selectedCaseStudy.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
              </div>

              <div className="px-8 md:px-12 pb-24 -mt-16 relative z-10">
                
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-12 leading-tight">
                  {selectedCaseStudy.title}
                </h2>

                <div className="space-y-12">
                  
                  {/* The Audience */}
                  {selectedCaseStudy.caseStudy.audience && (
                    <div className="relative pl-6 border-l-2 border-accent/40">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-white rounded-full text-accent border border-accent/40 shadow-paper">
                        <Users size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-ink mb-3 tracking-tight">The Audience</h3>
                      <p className="text-ink-muted/95 leading-[1.85] text-[1.05rem] whitespace-pre-line">{selectedCaseStudy.caseStudy.audience}</p>
                    </div>
                  )}

                  {/* The Challenge */}
                  {selectedCaseStudy.caseStudy.challenge && (
                    <div className="relative pl-6 border-l-2 border-accent/40">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-white rounded-full text-accent border border-accent/40 shadow-paper">
                        <Target size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-ink mb-3 tracking-tight">The Challenge</h3>
                      <p className="text-ink-muted/95 leading-[1.85] text-[1.05rem] whitespace-pre-line">{selectedCaseStudy.caseStudy.challenge}</p>
                    </div>
                  )}

                  {/* The Solution */}
                  {selectedCaseStudy.caseStudy.solution && (
                    <div className="relative pl-6 border-l-2 border-accent/40">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-white rounded-full text-accent border border-accent/40 shadow-paper">
                        <Lightbulb size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-ink mb-3 tracking-tight">The Solution</h3>
                      <p className="text-ink-muted/95 leading-[1.85] text-[1.05rem] whitespace-pre-line">{selectedCaseStudy.caseStudy.solution}</p>
                    </div>
                  )}

                  {/* The Impact */}
                  {selectedCaseStudy.caseStudy.impact && (
                    <div className="relative pl-6 border-l-2 border-accent/40">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-white rounded-full text-accent border border-accent/40 shadow-paper">
                        <TrendingUp size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-ink mb-3 tracking-tight">The Impact</h3>
                      <p className="text-ink-muted/95 leading-[1.85] text-[1.05rem] whitespace-pre-line">{selectedCaseStudy.caseStudy.impact}</p>
                    </div>
                  )}

                  {/* ✨ OPTIONAL EXTRA SECTION */}
                  {selectedCaseStudy.caseStudy.extraSection && (
                    <div className="relative pl-6 border-l-2 border-accent/40">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-white rounded-full text-accent border border-accent/40 shadow-paper">
                        <FileText size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-ink mb-3 tracking-tight">
                        {selectedCaseStudy.caseStudy.extraSection.heading}
                      </h3>
                      <p className="text-ink-muted/95 leading-[1.85] text-[1.05rem] whitespace-pre-line">
                        {selectedCaseStudy.caseStudy.extraSection.content}
                      </p>
                    </div>
                  )}

                </div>

                {/* Optional Gallery Section */}
                {selectedCaseStudy.caseStudy.gallery && selectedCaseStudy.caseStudy.gallery.length > 0 && (
                  <div className="mt-16 pt-12 border-t border-stone-200">
                    <h3 className="text-xl font-bold text-ink mb-6 tracking-tight flex items-center gap-2">
                      <ImageIcon size={20} className="text-ink-light" /> Project Gallery
                    </h3>
                    <div className="flex flex-col gap-6">
                      {selectedCaseStudy.caseStudy.gallery.map((img, i) => (
                        <img 
                          key={i} 
                          src={img} 
                          alt={`Gallery image ${i + 1}`} 
                          className="w-full rounded-xl border border-stone-200 shadow-paper object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}
                
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
          </div>
        </div>
      )}

    </div>
  );
}
