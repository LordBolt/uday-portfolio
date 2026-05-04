import React, { useState, useEffect, useRef } from 'react';
import { Play, Image as ImageIcon, BookOpen, X, Download, ExternalLink, Heart, ArrowRight, ChevronLeft, ChevronRight, PenTool, MonitorPlay, Palette, Sparkles, Mail, FileText, Users, Target, Lightbulb, TrendingUp, MoveHorizontal, Server } from 'lucide-react';

// ==========================================
// 🛠️ ANIMATION COMPONENT 
// Memory-optimized intersection observer
// ==========================================
const FadeInSection = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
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
      className={`transition-all duration-1000 ease-out ${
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
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Game_Example.jpg",
    description: "Description Coming Soon"
  },
  {
    id: 2,
    title: "DiSC Assessment Quiz",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/DiSC_Assessement_Test/story.html", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/DISC_Assessment.jpg",
    description: "Description Coming Soon"
  },
  {
    id: 3,
    title: "Misc. videos",
    type: "video",
    source: "https://lordbolt.github.io/course-storage/Mix.mp4", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Cut.jpg",
    description: "Description Coming Soon"
  },
  {
    id: 4,
    title: "5 Ways to Manage Distractions",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/5_Ways_to_Manage_Distractions/story.html",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Managing_Distractions.jpg",
    description: "Description Coming Soon"
  },
  {
    id: 6,
    title: "Scenario Based Activity",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/Self_Awareness_Scenario_Based_Activity/story.html",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Scenarios.jpg",
    description: "Description and Thumbnail Coming Soon"
  },
  {
    id: 7,
    title: "Mastering Emotional Intelligence",
    type: "video",
    source: "https://lordbolt.github.io/course-storage/Animated_Video.mp4",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/EQ.jpg",
    description: "Description Coming Soon"
  },
  {
    id: 8,
    title: "Animated Video",
    type: "video",
    source: "https://lordbolt.github.io/course-storage/Animated_Video.mp4",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Learning_Styles.jpg",
    description: "Thumbnail Coming Soon"
  },
  {
    id: 9,
    title: "Branching Course/Recap Content",
    type: "course",
    source: "https://lordbolt.github.io/course-storage/Trusted_Advisor/story.html",
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Trusted_Advisor.jpg",
    description: "Description Coming Soon"
  },
  {
    id: 10,
    title: "Excel Cheat Sheet",
    type: "document",
    source: "https://lordbolt.github.io/course-storage/Excel_Cheat_Sheet.pdf", 
    thumbnail: "https://lordbolt.github.io/course-storage/Thumbnails/Cheat_Sheet.jpg",
    description: "Coming Soon!"
  }
];

// ==========================================
// 📝 CASE STUDIES DATA 
// ==========================================
const caseStudiesData = [
  {
    id: 101,
    title: "Leadership Soft Skills",
    tagline: "Interactive branching scenarios for conflict resolution.",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "Mid-level managers facing team conflicts.",
      challenge: "Managers were relying on static policy documents to handle interpersonal conflicts, resulting in poor outcomes and escalated disputes.",
      solution: "Developed a series of high-fidelity, interactive branching scenarios where users must navigate nuanced conversations and experience natural consequences of poor communication choices.",
      impact: "Increased positive resolution metrics by 40% in post-training assessments and received a 95% learner satisfaction score.",
      
      // Optional extra section
      extraSection: {
        heading: "The Design Process",
        content: "To build authentic branches, I interviewed 12 senior leaders to collect real-world phrases that trigger defensive reactions in employees.\n\nUsing variables in Storyline, I tracked an invisible 'emotional bank account' score that influenced the final outcome."
      },

      gallery: [
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ]
    }
  },
  {
    id: 102,
    title: "New Manager Onboarding",
    tagline: "Reducing HR escalations through scenario-based simulation.",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "First-time people leaders across global branches.",
      challenge: "New managers were struggling with giving constructive feedback, leading to a 15% drop in team retention within their first six months.",
      solution: "Designed a blended learning journey combining asynchronous modules on feedback frameworks with live, role-play workshops.",
      impact: "Reduced negative HR escalations by 30% and improved manager confidence scores by 60% post-training."
      // No extraSection or gallery needed, UI handles this gracefully
    }
  },
  {
    id: 103,
    title: "Software Migration",
    tagline: "Upskilling 500+ employees on a new enterprise CRM.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "Enterprise sales and customer support teams.",
      challenge: "The company migrated to a new CRM system, and employees were intimidated by the interface, causing severe workflow bottlenecks and data entry errors.",
      solution: "Developed a series of micro-learning software simulations with 'Watch, Try, Do' mechanics, paired with quick-reference PDF job aids.",
      impact: "Decreased IT helpdesk tickets related to the CRM by 45% in the first month of deployment.",
      gallery: [
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      ]
    }
  },
  {
    id: 104,
    title: "Diversity & Inclusion",
    tagline: "Fostering psychological safety through storytelling.",
    thumbnail: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    caseStudy: {
      audience: "All full-time and part-time staff globally.",
      challenge: "Annual DEI training was perceived as a 'check-the-box' compliance activity, resulting in low engagement and retention of core concepts.",
      solution: "Replaced text-heavy slides with animated storytelling using relatable workplace personas, highlighting microaggressions and inclusive actions.",
      impact: "Achieved a 98% completion rate within the first two weeks, and qualitative surveys indicated a significant increase in awareness."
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
    icon: <Server size={22} />,
    items: ["Moodle LMS Administration", "Course Creation & User Management", "Troubleshooting & Reporting", "LMS Optimization"]
  }
];

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState(0); // NEW: State for interactive tabs
  
  // Conditional UI State
  const [showProjectScroll, setShowProjectScroll] = useState(false);
  const [showCaseStudyScroll, setShowCaseStudyScroll] = useState(false);
  
  // Performance Refs
  const scrollRef = useRef(null);
  const progressBarRef = useRef(null);
  const caseStudyScrollRef = useRef(null);
  const caseStudyProgressBarRef = useRef(null);
  const mouseSpotlightRef = useRef(null);

  // ==========================================
  // ✨ INTERACTIVE MOUSE SPOTLIGHT ✨
  // High-performance pointer tracking
  // ==========================================
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (mouseSpotlightRef.current) {
        // Creates a smooth subtle glow exactly where the cursor is
        mouseSpotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(79, 70, 229, 0.08), transparent 40%)`;
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // ==========================================
  // ✨ CONDITIONAL SCROLL DETECTION ✨
  // Hides arrows/bars if items fit on screen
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

    // Check on mount and window resize
    setTimeout(checkScrollable, 150); // slight delay to allow layout to settle
    window.addEventListener('resize', checkScrollable);
    return () => window.removeEventListener('resize', checkScrollable);
  }, []);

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

  const closeModal = () => {
    setSelectedItem(null);
    setSelectedCaseStudy(null);
  };
  
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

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

  // Safe Observers & Global Window Scroll Tracker
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.4 }); 

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    const handleWindowScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleWindowScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleWindowScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-300 relative overflow-x-hidden font-jakarta flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
        
        /* Premium Custom Scrollbar for Windows/Linux */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #030712; 
        }
        ::-webkit-scrollbar-thumb {
          background: #1e293b; 
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #334155; 
        }

        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        html, body { overflow-x: hidden; margin: 0; padding: 0; }
        
        /* Premium Background Dot Grid */
        .bg-dots {
          background-image: radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px);
          background-size: 32px 32px;
        }
      `}</style>
      
      {/* ==========================================
          BACKGROUND LAYER (Dots, Vignette, & Mouse Spotlight)
          ========================================== */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#030712]">
        <div className="absolute inset-0 bg-dots"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/60 to-[#030712]"></div>
        
        {/* Invisible Spotlight tracking the user's cursor */}
        <div ref={mouseSpotlightRef} className="absolute inset-0 transition-opacity duration-300"></div>
      </div>

      {/* ==========================================
          DYNAMIC FROSTED NAVIGATION BAR
          ========================================== */}
      <div 
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full p-1.5 flex gap-1 transition-all duration-500 ease-out ${
          isScrolled 
            ? 'bg-slate-900/70 backdrop-blur-xl border border-slate-700/60 shadow-[0_8px_32px_rgba(0,0,0,0.6)]' 
            : 'bg-slate-900/30 backdrop-blur-md border border-slate-800/30 shadow-lg'
        }`}
      >
        <button onClick={() => scrollTo('home')} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeSection === 'home' ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>Home</button>
        <button onClick={() => scrollTo('projects')} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeSection === 'projects' ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>Projects</button>
        <button onClick={() => scrollTo('casestudies')} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeSection === 'casestudies' ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>Case Studies</button>
        <button onClick={() => scrollTo('skills')} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeSection === 'skills' ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}>Skills</button>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 flex-1">
        
        {/* ==========================================
            HERO SECTION (Split Humanized Layout)
            ========================================== */}
        <section id="home" className="pt-32 pb-24 px-6 max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-center min-h-screen gap-12 md:gap-8 relative z-10">
          
          {/* Left Text Block */}
          <div className="space-y-8 flex-1 w-full max-w-2xl text-center md:text-left">
            <FadeInSection delay={0}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.1] tracking-tight">
                Translating complexity <br className="hidden lg:block" /> 
                into <span className="text-indigo-400">clarity.</span>
              </h1>
            </FadeInSection>
            
            <FadeInSection delay={200}>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-xl mx-auto md:mx-0 font-light text-balance">
                Hi, I'm Uday. I design <span className="text-white font-medium">end-to-end learning solutions</span>. By blending <span className="text-indigo-400 font-medium">adult learning theories</span> with <span className="text-sky-400 font-medium">premium multimedia</span>, I translate complex concepts into intuitive and engaging training programs.
              </p>
            </FadeInSection>
            
            <FadeInSection delay={400}>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                <button 
                  onClick={() => scrollTo('projects')} 
                  className="px-8 py-3.5 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all flex items-center gap-2"
                >
                  Explore Projects <ArrowRight size={18} />
                </button>
                <a 
                  href="https://www.linkedin.com/in/udaypatel2790" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3.5 bg-slate-900/50 text-slate-300 border border-slate-700 rounded-full hover:bg-slate-800 hover:text-white hover:border-slate-500 transition-all flex items-center justify-center group"
                  title="LinkedIn Profile"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a 
                  href="mailto:upatel2790@gmail.com" 
                  className="p-3.5 bg-slate-900/50 text-slate-300 border border-slate-700 rounded-full hover:bg-slate-800 hover:text-white hover:border-slate-500 transition-all flex items-center justify-center group"
                  title="Email Me"
                >
                  <Mail size={20} className="group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="/Uday_Resume.pdf" 
                  download="Uday_Patel_Resume.pdf"
                  className="px-6 py-3.5 bg-slate-900/50 text-slate-300 border border-slate-700 rounded-full hover:bg-slate-800 hover:text-white hover:border-slate-500 transition-all flex items-center justify-center gap-2 font-bold group"
                  title="Download Resume"
                >
                  <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
                  Resume
                </a>
              </div>
            </FadeInSection>
          </div>

          {/* Right Portrait Block */}
          <FadeInSection delay={300} className="flex-1 flex justify-center md:justify-end w-full max-w-[280px] sm:max-w-[320px] md:max-w-md">
            <div className="relative aspect-square w-full rounded-full border border-slate-700/50 p-2 bg-slate-900/50 shadow-2xl backdrop-blur-sm group">
              <img 
                src="/profile.jpg" 
                alt="Uday Patel" 
                className="rounded-full w-full h-full object-cover bg-slate-800 text-slate-500 text-sm flex items-center justify-center" 
              />
              {/* Subtle accent ring */}
              <div className="absolute inset-0 rounded-full border border-indigo-500/20 shadow-[0_0_30px_rgba(79,70,229,0.1)] pointer-events-none transition-all duration-500 group-hover:border-indigo-400/40"></div>
            </div>
          </FadeInSection>

        </section>

        {/* ==========================================
            PROJECTS SECTION
            ========================================== */}
        <section id="projects" className="py-24 w-full">
          <FadeInSection delay={0}>
            <div className="max-w-6xl w-full mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="text-left w-full">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight text-left">Featured Projects</h2>
                <p className="text-slate-400 max-w-2xl text-lg font-medium text-left">A curated selection of interactive modules, videos, and design architecture.</p>
              </div>
              
              {/* Responsive Navigation Arrows / Swipe Indicator - conditionally rendered */}
              {showProjectScroll && (
                <div className="flex items-center gap-3 mt-2 md:mt-0">
                  <div className="hidden [@media(pointer:fine)]:flex items-center gap-2">
                    <button onClick={scrollLeft} className="p-3 rounded-full bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-white transition-all shadow-lg">
                      <ChevronLeft size={24} />
                    </button>
                    <button onClick={scrollRight} className="p-3 rounded-full bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-white transition-all shadow-lg">
                      <ChevronRight size={24} />
                    </button>
                  </div>
                  <div className="flex [@media(pointer:fine)]:hidden items-center gap-2 text-slate-500 text-sm font-medium">
                    <MoveHorizontal size={16} className="animate-pulse text-indigo-400" /> Swipe
                  </div>
                </div>
              )}
            </div>
          </FadeInSection>
          
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className={`flex overflow-x-auto gap-6 md:gap-8 px-6 md:px-12 xl:px-[calc((100%-1152px)/2)] snap-x snap-mandatory pb-12 pt-4 hide-scrollbar scroll-smooth ${!showProjectScroll && 'md:justify-center xl:justify-start'}`}
          >
            {portfolioItems.map((item) => (
              <div 
                key={item.id} 
                className="w-[85vw] md:w-[24rem] lg:w-[28rem] shrink-0 snap-center flex flex-col group cursor-pointer"
              >
                <div 
                  onClick={() => setSelectedItem(item)}
                  className="flex flex-col h-full bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 md:p-6 transition-all duration-500 hover:bg-slate-900/60 hover:-translate-y-2 hover:border-slate-700 hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)]"
                >
                  {/* Image Container */}
                  <div className="w-full aspect-[16/9] relative rounded-2xl overflow-hidden bg-slate-950 mb-6 border border-slate-800/50">
                    <img 
                      src={item.thumbnail} 
                      alt={item.title} 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80"></div>
                    
                    {/* Badge */}
                    <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 text-[10px] font-bold text-slate-200 border border-slate-700/50 uppercase tracking-wider shadow-sm">
                      {item.type === 'course' && <><BookOpen size={12} className="text-indigo-400" /> Course</>}
                      {item.type === 'video' && <><Play size={12} className="text-violet-400" /> Video</>}
                      {item.type === 'image' && <><ImageIcon size={12} className="text-emerald-400" /> Graphic</>}
                      {item.type === 'document' && <><FileText size={12} className="text-pink-400" /> Document</>}
                    </div>
                  </div>
                  
                  {/* Text Container */}
                  <div className="flex flex-col flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-tight group-hover:text-indigo-300 transition-colors">{item.title}</h3>
                    <p className="text-slate-400 text-[15px] leading-relaxed font-medium line-clamp-3">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {showProjectScroll && (
            <FadeInSection delay={400}>
              <div className="max-w-6xl mx-auto px-6 mt-4 flex justify-center">
                <div className="w-full max-w-md h-1.5 bg-slate-800/80 rounded-full overflow-hidden shadow-inner">
                  {/* DOM Manipulation handled via Ref for zero-render high performance */}
                  <div 
                    ref={progressBarRef}
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-75 ease-linear w-0"
                    style={{ width: '2%' }}
                  ></div>
                </div>
              </div>
            </FadeInSection>
          )}
        </section>

        {/* ==========================================
            NEW: CASE STUDIES SECTION (Vertical Cards)
            ========================================== */}
        <section id="casestudies" className="py-24 px-6 max-w-6xl mx-auto w-full relative z-10">
          <FadeInSection delay={0}>
            <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="text-left w-full">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Case Studies</h2>
                <p className="text-slate-400 max-w-2xl text-lg font-medium">Deep dives into learning strategy, problem solving, and business impact.</p>
              </div>
              
              {/* Responsive Navigation Arrows / Swipe Indicator */}
              {showCaseStudyScroll && (
                <div className="flex items-center gap-3 mt-2 md:mt-0">
                  <div className="hidden [@media(pointer:fine)]:flex items-center gap-2">
                    <button onClick={scrollCaseStudyLeft} className="p-3 rounded-full bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-white transition-all shadow-lg">
                      <ChevronLeft size={24} />
                    </button>
                    <button onClick={scrollCaseStudyRight} className="p-3 rounded-full bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-white transition-all shadow-lg">
                      <ChevronRight size={24} />
                    </button>
                  </div>
                  <div className="flex [@media(pointer:fine)]:hidden items-center gap-2 text-slate-500 text-sm font-medium">
                    <MoveHorizontal size={16} className="animate-pulse text-indigo-400" /> Swipe
                  </div>
                </div>
              )}
            </div>
          </FadeInSection>

          <div 
            ref={caseStudyScrollRef}
            onScroll={handleCaseStudyScroll}
            className={`flex overflow-x-auto gap-6 md:gap-8 snap-x snap-mandatory pb-12 pt-4 hide-scrollbar scroll-smooth ${!showCaseStudyScroll && 'md:justify-center xl:justify-start'}`}
          >
            {caseStudiesData.map((study) => (
              <div key={study.id} className="w-[85vw] md:w-[20rem] lg:w-[22rem] shrink-0 snap-center">
                <div 
                  onClick={() => setSelectedCaseStudy(study)}
                  className="group relative flex flex-col h-full bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[2rem] overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-slate-600 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] aspect-[4/5] min-h-[400px]"
                >
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-indigo-500/30 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <img 
                    src={study.thumbnail} 
                    alt={study.title} 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-500 group-hover:scale-105"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/10 via-[#030712]/50 to-[#030712]/95"></div>

                  <div className="relative z-10 flex flex-col justify-end h-full p-8">
                    <h3 className="text-2xl font-extrabold text-white mb-2 leading-tight group-hover:text-indigo-300 transition-colors">{study.title}</h3>
                    <p className="text-slate-400 text-sm font-medium leading-relaxed line-clamp-3">{study.tagline}</p>
                    
                    <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-indigo-400 group-hover:text-indigo-300 transition-colors">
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
                <div className="w-full max-w-md h-1.5 bg-slate-800/80 rounded-full overflow-hidden shadow-inner">
                  <div 
                    ref={caseStudyProgressBarRef}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-75 ease-linear w-0"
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
        <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
          <FadeInSection delay={0}>
            <div className="mb-12 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Technical Arsenal</h2>
              <p className="text-slate-400 max-w-2xl text-lg font-medium">The software, methodologies, and tools I use to build experiences.</p>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            {/* ✨ CHANGED: Unified Glass Panel Layout for Perfect Height Alignment */}
            <div className="flex flex-col lg:flex-row w-full bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl min-h-[400px]">
              
              {/* Left Column: Sidebar Tabs */}
              <div className="w-full lg:w-[380px] shrink-0 bg-slate-900/80 border-b lg:border-b-0 lg:border-r border-slate-800/80 p-4 lg:p-6 flex flex-row lg:flex-col lg:justify-center gap-2 overflow-x-auto hide-scrollbar snap-x relative z-20">
                {skills.map((skill, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveSkillTab(idx)}
                    className={`w-full flex items-center gap-3 p-3 lg:p-4 rounded-xl transition-all duration-300 snap-start whitespace-nowrap text-left border focus:outline-none ${
                      activeSkillTab === idx 
                      ? 'bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(79,70,229,0.05)]' 
                      : 'border-transparent hover:bg-slate-800/50 hover:border-slate-700/50'
                    }`}
                  >
                    <div className={`transition-colors duration-300 ${activeSkillTab === idx ? 'text-indigo-400' : 'text-slate-500'}`}>
                      {/* React.cloneElement lets us dynamically shrink the icons from the data array */}
                      {React.cloneElement(skill.icon, { size: 18 })}
                    </div>
                    <span className={`font-semibold tracking-wide transition-colors duration-300 text-[14px] ${activeSkillTab === idx ? 'text-indigo-100' : 'text-slate-400'}`}>
                      {skill.category}
                    </span>
                  </button>
                ))}
              </div>

              {/* Right Column: Active Content Window */}
              <div className="w-full flex-1 p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden bg-[#030712]/20">
                
                {/* Decorative background glow for the active window */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none transition-all duration-700"></div>
                
                {/* Two-column structural list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-10 relative z-10">
                  {skills[activeSkillTab].items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3.5 group">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-80 shrink-0 group-hover:scale-150 group-hover:bg-sky-400 transition-all duration-300"></div>
                      <span className="text-slate-300 font-medium text-[14px] lg:text-[15px] leading-relaxed group-hover:text-slate-100 transition-colors">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
                
              </div>
            </div>
          </FadeInSection>
        </section>

      </div>

      {/* ==========================================
          FOOTER
          ========================================== */}
      <footer className="border-t border-slate-800/50 py-8 relative z-10">
        <div className="flex flex-col items-center justify-center gap-2 text-sm text-slate-500 font-semibold tracking-wide">
          <div className="flex items-center gap-2">
            made with <Heart size={16} className="text-indigo-500 shrink-0" strokeWidth={2.5} fill="transparent" /> by Uday
          </div>
        </div>
      </footer>

      {/* ==========================================
          MODAL 1: MEDIA VIEWER
          ========================================== */}
      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10 font-jakarta">
          <div 
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-md transition-opacity"
            onClick={closeModal}
          ></div>
          
          <div className="relative bg-slate-900 border border-slate-700 w-full max-w-6xl rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[85vh] animate-in fade-in zoom-in-95 duration-300">
            
            <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
              <div>
                <h3 className="font-extrabold text-white text-xl">{selectedItem.title}</h3>
              </div>
              <button 
                onClick={closeModal}
                className="p-3 bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 rounded-xl transition-all border border-slate-600 hover:scale-105"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 bg-[#030712] overflow-hidden flex items-center justify-center relative">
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
               <div className="p-5 bg-slate-900 border-t border-slate-800 text-center">
                 <a 
                   href={selectedItem.source} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-flex items-center gap-2 text-sm text-white hover:text-indigo-300 font-bold transition-colors uppercase tracking-wider"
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
        <div className="fixed inset-0 z-[70] flex justify-end font-jakarta">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
            onClick={closeModal}
          ></div>
          
          <div className="relative w-full md:w-[600px] lg:w-[700px] h-full bg-slate-900 border-l border-slate-700 shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 overflow-hidden">
            
            <button 
              onClick={closeModal} 
              className="absolute top-6 right-6 z-20 p-3 bg-slate-900/80 backdrop-blur-md text-slate-300 hover:text-white hover:bg-slate-800 rounded-full transition-all border border-slate-700 shadow-lg hover:scale-105"
            >
              <X size={20} />
            </button>

            <div className="flex-1 overflow-y-auto hide-scrollbar">
              
              <div className="w-full h-64 md:h-80 relative bg-[#030712]">
                <img 
                  src={selectedCaseStudy.thumbnail} 
                  alt={selectedCaseStudy.title} 
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              </div>

              <div className="px-8 md:px-12 pb-24 -mt-16 relative z-10">
                
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-12 leading-tight drop-shadow-md">
                  {selectedCaseStudy.title}
                </h2>

                <div className="space-y-12">
                  
                  {/* The Audience */}
                  {selectedCaseStudy.caseStudy.audience && (
                    <div className="relative pl-6 border-l-2 border-blue-500/50">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-slate-900 rounded-full text-blue-400 border border-blue-500/50">
                        <Users size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">The Audience</h3>
                      <p className="text-slate-400 leading-relaxed text-lg whitespace-pre-line">{selectedCaseStudy.caseStudy.audience}</p>
                    </div>
                  )}

                  {/* The Challenge */}
                  {selectedCaseStudy.caseStudy.challenge && (
                    <div className="relative pl-6 border-l-2 border-amber-500/50">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-slate-900 rounded-full text-amber-400 border border-amber-500/50">
                        <Target size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">The Challenge</h3>
                      <p className="text-slate-400 leading-relaxed text-lg whitespace-pre-line">{selectedCaseStudy.caseStudy.challenge}</p>
                    </div>
                  )}

                  {/* The Solution */}
                  {selectedCaseStudy.caseStudy.solution && (
                    <div className="relative pl-6 border-l-2 border-emerald-500/50">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-slate-900 rounded-full text-emerald-400 border border-emerald-500/50">
                        <Lightbulb size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">The Solution</h3>
                      <p className="text-slate-400 leading-relaxed text-lg whitespace-pre-line">{selectedCaseStudy.caseStudy.solution}</p>
                    </div>
                  )}

                  {/* The Impact */}
                  {selectedCaseStudy.caseStudy.impact && (
                    <div className="relative pl-6 border-l-2 border-indigo-500/50">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-slate-900 rounded-full text-indigo-400 border border-indigo-500/50">
                        <TrendingUp size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">The Impact</h3>
                      <p className="text-slate-400 leading-relaxed text-lg whitespace-pre-line">{selectedCaseStudy.caseStudy.impact}</p>
                    </div>
                  )}

                  {/* ✨ OPTIONAL EXTRA SECTION */}
                  {selectedCaseStudy.caseStudy.extraSection && (
                    <div className="relative pl-6 border-l-2 border-fuchsia-500/50">
                      <div className="absolute -left-[17px] top-0 p-1.5 bg-slate-900 rounded-full text-fuchsia-400 border border-fuchsia-500/50">
                        <FileText size={18} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                        {selectedCaseStudy.caseStudy.extraSection.heading}
                      </h3>
                      <p className="text-slate-400 leading-relaxed text-lg whitespace-pre-line">
                        {selectedCaseStudy.caseStudy.extraSection.content}
                      </p>
                    </div>
                  )}

                </div>

                {/* Optional Gallery Section */}
                {selectedCaseStudy.caseStudy.gallery && selectedCaseStudy.caseStudy.gallery.length > 0 && (
                  <div className="mt-16 pt-12 border-t border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6 tracking-tight flex items-center gap-2">
                      <ImageIcon size={20} className="text-slate-400" /> Project Gallery
                    </h3>
                    <div className="flex flex-col gap-6">
                      {selectedCaseStudy.caseStudy.gallery.map((img, i) => (
                        <img 
                          key={i} 
                          src={img} 
                          alt={`Gallery image ${i + 1}`} 
                          className="w-full rounded-xl border border-slate-800 shadow-lg object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}
                
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none"></div>
          </div>
        </div>
      )}

    </div>
  );
}
