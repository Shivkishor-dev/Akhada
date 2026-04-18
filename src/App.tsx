import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Target, 
  Users, 
  Zap, 
  ChevronRight, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  Star, 
  ArrowUp,
  Award,
  Heart,
  TrendingUp,
  Clock
} from 'lucide-react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useSpring, 
  useTransform, 
  useInView 
} from 'motion/react';

// --- Components ---

const Logo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Upward Triangle */}
    <path d="M200 50L350 320H50L200 50Z" stroke="#FF0000" strokeWidth="20" />
    <path d="M200 100L300 280H100L200 100Z" fill="#FF0000" />
    
    {/* Downward Triangle */}
    <path d="M200 350L50 80H350L200 350Z" stroke="#FF0000" strokeWidth="20" />
    <path d="M200 300L100 120H300L200 300Z" fill="#FF0000" />

    {/* Center Text Area Background */}
    <rect x="20" y="160" width="360" height="80" fill="#050505" />
    
    {/* AKHADA Text */}
    <text x="200" y="215" fontFamily="Outfit, sans-serif" fontSize="68" fontWeight="900" fontStyle="italic" fill="white" textAnchor="middle">AKHADA</text>
    
    {/* Subtext */}
    <text x="200" y="245" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="800" fill="white" textAnchor="middle" letterSpacing="2">ALL AGE FITNESS CENTRE</text>
    
    {/* Dumbbell lines on sides */}
    <rect x="40" y="185" width="8" height="30" fill="gray" transform="rotate(-15 40 185)" opacity="0.5" />
    <rect x="55" y="181" width="8" height="38" fill="gray" transform="rotate(-15 55 181)" opacity="0.5" />
    <rect x="70" y="177" width="8" height="46" fill="gray" transform="rotate(-15 70 177)" opacity="0.5" />
    
    <rect x="350" y="185" width="8" height="30" fill="gray" transform="rotate(15 350 185)" opacity="0.5" />
    <rect x="335" y="181" width="8" height="38" fill="gray" transform="rotate(15 335 181)" opacity="0.5" />
    <rect x="320" y="177" width="8" height="46" fill="gray" transform="rotate(15 320 177)" opacity="0.5" />
  </svg>
);

const LoadingScreen = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8 }}
    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative mb-6"
    >
      <Logo className="w-32 h-32" />
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-8 border-2 border-dashed border-red-600 rounded-full opacity-30"
      />
    </motion.div>
    <motion.h1 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-2xl font-display font-black tracking-widest text-white uppercase"
    >
      AKHADA
    </motion.h1>
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: 200 }}
      transition={{ delay: 0.5, duration: 1.5 }}
      className="h-1 bg-gold mt-4 rounded-full"
    />
  </motion.div>
);

const MouseGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-30 opacity-40 blur-[100px]"
      animate={{
        background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255, 215, 0, 0.15), transparent 80%)`,
      }}
    />
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Plans', href: '#plans' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <Logo className="w-10 h-10 group-hover:scale-110 transition-transform duration-300" />
          <div className="flex flex-col">
            <span className="text-xl font-display font-black tracking-tighter text-white uppercase leading-none">AKHADA</span>
            <span className="text-[8px] font-bold text-gray-500 tracking-[0.2em] uppercase">All Age Fitness</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-gold transition-colors tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-neon-red hover:bg-red-700 text-white px-6 py-2 rounded font-bold transition-all text-sm uppercase shine-hover"
          >
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-white/10"
          >
            <div className="flex flex-col items-center py-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold hover:text-gold uppercase"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="bg-gold text-dark px-8 py-3 rounded-full font-black uppercase text-sm mt-4"
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Counter = ({ value, label, icon: Icon }: { value: string, label: string, icon: any }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center text-center p-6 glass rounded-2xl border-t-2 border-gold/30"
    >
      <div className="bg-gold/10 p-4 rounded-full mb-4">
        <Icon className="text-gold" size={32} />
      </div>
      <h3 className="text-4xl font-display font-black text-white mb-2">{value}</h3>
      <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">{label}</p>
    </motion.div>
  );
};

const ProgramCard = ({ title, desc, icon: Icon, delay }: { title: string, desc: string, icon: any, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -10 }}
    className="glass p-8 rounded-3xl group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
    <div className="bg-neon-red/10 p-5 rounded-2xl w-fit mb-6 group-hover:bg-neon-red/20 transition-colors">
      <Icon className="text-neon-red" size={40} />
    </div>
    <h3 className="text-2xl font-display font-black mb-4 group-hover:text-gold transition-colors">{title}</h3>
    <p className="text-gray-400 leading-relaxed mb-6">{desc}</p>
    <button className="flex items-center gap-2 text-gold font-bold uppercase text-sm tracking-widest group-hover:translate-x-2 transition-transform">
      Explore <ChevronRight size={16} />
    </button>
  </motion.div>
);

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <MouseGlow />
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30 brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-transparent to-dark" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-6"
            >
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Top Rated in Darbhanga</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter mb-8 bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
              TRAIN LIKE A <br />
              <span className="text-gold neon-gold">WARRIOR</span> <br />
              AT AKHADA
            </h1>
            
            <p className="text-xl text-gray-400 max-w-lg mb-12 leading-relaxed font-medium">
              Premium fitness center for all age groups in Darbhanga. Experience high-end training environment with world-class facilities.
            </p>

            <div className="flex flex-wrap gap-6">
              <motion.a 
                href="#plans"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold text-dark px-10 py-5 rounded-xl font-black uppercase text-sm tracking-widest shine-hover shadow-[0_0_30px_rgba(255,215,0,0.3)] transition-all"
              >
                Join Now — Free Trial
              </motion.a>
              <motion.a 
                href="tel:07808021221"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 border border-white/20 backdrop-blur-md px-10 py-5 rounded-xl font-black uppercase text-sm tracking-widest hover:bg-white/10 transition-all flex items-center gap-3"
              >
                <Phone size={20} className="text-gold" />
                Call Now
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 glass p-8 rounded-[40px] border-2 border-gold/20">
              <img 
                src="https://images.unsplash.com/photo-1583454110551-21f2fa29a0a0?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Feature" 
                className="rounded-[30px] w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 glass p-6 rounded-3xl border-2 border-neon-red/30 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-red/20 rounded-2xl">
                    <TrendingUp className="text-neon-red" size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-white">100%</h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Growth Rate</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-neon-red/10 rounded-full blur-3xl" />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-black">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 relative z-10 bg-dark">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Counter value="5.0 ★" label="Google Reviews" icon={Star} />
            <Counter value="All Age" label="Fitness Programs" icon={Users} />
            <Counter value="Premium" label="Imported Machines" icon={Award} />
            <Counter value="10,000+" label="Sq. Ft. Space" icon={Zap} />
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-[2rem] overflow-hidden neon-border-gold">
                <img 
                  src="https://images.unsplash.com/photo-1593079831268-3381b0fbd988?q=80&w=2070&auto=format&fit=crop" 
                  alt="Akhada Gym Interior" 
                  className="w-full aspect-video object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-gold rounded-tl-3xl opacity-30" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r-4 border-b-4 border-neon-red rounded-br-3xl opacity-30" />
              
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[80%] glass p-8 rounded-3xl">
                <p className="text-gray-300 italic text-center font-medium leading-relaxed">
                  "Equipment is premium, space is massive, and atmosphere is electric. Best in Darbhanga."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-black text-gold uppercase tracking-[0.4em] mb-4">Strength for Every Age</h2>
              <h3 className="text-5xl font-display font-black leading-tight mb-8">
                Premium Fitness Experience <br />
                <span className="text-gray-500">In the Heart of Bihar</span>
              </h3>
              <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                Akhada Gym is a premium fitness center designed for all age groups, offering a huge spacious workout area with a comfortable energetic environment. Equipped with latest modern machines for fat loss, muscle gain and complete transformation.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                {[
                  { icon: Heart, text: "Health-Focused Training" },
                  { icon: Target, text: "Personalized Goals" },
                  { icon: Award, text: "Certified Trainers" },
                  { icon: Clock, text: "Flexible Memberships" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="p-3 bg-white/5 rounded-xl group-hover:bg-gold/20 transition-colors">
                      <item.icon className="text-gold" size={24} />
                    </div>
                    <span className="font-bold tracking-tight">{item.text}</span>
                  </div>
                ))}
              </div>

              <motion.button 
                whileHover={{ x: 10 }}
                className="group flex items-center gap-4 text-white font-black uppercase tracking-widest"
              >
                <span>Read Our Full Story</span>
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-gold transition-all duration-300">
                  <ChevronRight className="group-hover:text-dark transition-colors" />
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- PROGRAMS SECTION --- */}
      <section id="programs" className="py-32 bg-dark/50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-gold font-black uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
            <h3 className="text-5xl font-display font-black mb-6">Elite Training Programs</h3>
            <p className="text-gray-400">Choose the perfect path for your fitness journey. Our programs are designed by experts for guaranteed results.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProgramCard 
              icon={TrendingUp}
              title="Weight Loss"
              desc="Targeted fat burning routines combined with scientific nutrition plans to help you shed those extra kilos fast."
              delay={0.1}
            />
            <ProgramCard 
              icon={Dumbbell}
              title="Muscle Gain"
              desc="Heavy-duty hypertrophy programs designed to maximize muscle growth and functional strength."
              delay={0.2}
            />
            <ProgramCard 
              icon={Award}
              title="Strength Training"
              desc="Master the fundamentals of powerlifting and Olympic lifting with professional technique guidance."
              delay={0.3}
            />
            <ProgramCard 
              icon={Zap}
              title="Cardio Zone"
              desc="Premium treadmills, ellipticals, and HIIT circuits to push your cardiovascular endurance to the limit."
              delay={0.4}
            />
            <ProgramCard 
              icon={Users}
              title="Personal Training"
              desc="One-on-one attention from elite coaches who build custom roadmaps centered around your unique body type."
              delay={0.5}
            />
            <ProgramCard 
              icon={Heart}
              title="Fitness for All Ages"
              desc="Specialized routines for seniors and juniors to ensure safe, effective, and fun physical development."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us" className="py-32 relative overflow-hidden bg-dark">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="text-neon-red font-black uppercase tracking-[0.3em] mb-4">The Akhada Advantage</h2>
              <h3 className="text-4xl font-display font-black mb-8 leading-tight">Why We Are the Best Choice in Darbhanga</h3>
              <p className="text-gray-400 mb-10">We don't just provide a place to workout; we provide a temple of transformation where elite standards meet the community spirit.</p>
              
              <div className="space-y-6">
                {[
                  "Spacious Workout Area (10,000+ Sq Ft)",
                  "Premium Imported Equipment",
                  "Most Affordable Premium Plans",
                  "Elite Certified Trainers",
                  "Inclusive For All Age Groups"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-neon-red/20 flex items-center justify-center">
                      <Zap size={14} className="text-neon-red" fill="currentColor" />
                    </div>
                    <span className="font-bold text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-2/3 grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="col-span-2 md:col-span-1 rounded-3xl overflow-hidden h-[400px]"
              >
                <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Gym" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="col-span-2 md:col-span-1 border-2 border-white/5 rounded-3xl bg-white/5 p-10 flex flex-col justify-end"
              >
                <h4 className="text-3xl font-black mb-4">Spacious Environment</h4>
                <p className="text-gray-400">Workout without feeling crowded. Our massive floor area ensures you have your own space to breathe and focus.</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="col-span-2 md:col-span-1 border-2 border-gold/20 rounded-3xl bg-gold/5 p-10"
              >
                <h4 className="text-3xl font-black mb-4 text-gold">Latest Machines</h4>
                <p className="text-gray-400 font-medium">Equipped with biometric trackers and smooth mechanical resistance for the most effective workout.</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="col-span-2 md:col-span-1 rounded-3xl overflow-hidden h-[300px]"
              >
                <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Gym" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="gallery" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-gold font-black uppercase tracking-[0.3em] mb-4">Gallery</h2>
            <h3 className="text-5xl font-display font-black">Life at Akhada</h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1593079831268-3381b0fbd988?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1590239926044-239698947693?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
            ].map((url, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className={`overflow-hidden rounded-2xl relative group ${i === 0 || i === 5 ? 'col-span-2 row-span-2' : 'aspect-square'}`}
              >
                <img 
                  src={url} 
                  alt={`Gym Gallery ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gold/40 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- REVIEWS --- */}
      <section className="py-32 bg-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-sm font-black text-gold uppercase tracking-[0.5em] mb-10">Real Results</h2>
            <div className="max-w-4xl mx-auto">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex flex-col items-center"
              >
                <div className="flex gap-2 mb-8 text-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={32} fill="currentColor" />)}
                </div>
                <p className="text-3xl md:text-5xl font-display font-black leading-tight mb-12 italic">
                  "Fantastic gym 💪 with ample space and a great environment. The trainers are friendly and the atmosphere is exactly what you need to push your limits."
                </p>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center font-black text-2xl text-gold border-2 border-gold/30">VG</div>
                    <div className="text-left">
                        <h4 className="text-xl font-bold">Vr Glow</h4>
                        <p className="text-gray-500 uppercase tracking-widest text-xs font-black">Google Reviewer</p>
                    </div>
                </div>
              </motion.div>
            </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 text-[30rem] font-black text-white/10 select-none">5.0</div>
        </div>
      </section>

      {/* --- MEMBERSHIP PLANS --- */}
      <section id="plans" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-gold font-black uppercase tracking-[0.3em] mb-4">Subscription</h2>
            <h3 className="text-5xl font-display font-black">Premium Memberships</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Monthly Plan", 
                price: "₹1,200", 
                features: ["Unlimited access to Gym", "Cardio Zone access", "Locker facility", "Diet assistance"],
                btn: "Select Monthly",
                popular: false
              },
              { 
                name: "Quarterly Transformation", 
                price: "₹3,000", 
                features: ["Everything in Monthly", "Free Protein shaker", "2 PT Sessions", "Monthly Body Analysis"],
                btn: "Best Value",
                popular: true
              },
              { 
                name: "VIP Training", 
                price: "Custom", 
                features: ["Personal Coach 1-on-1", "Celebrity Workout Plan", "Private Sessions", "24/7 Expert Support"],
                btn: "Contact for VIP",
                popular: false
              }
            ].map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass p-10 rounded-[40px] flex flex-col relative ${plan.popular ? 'border-2 border-gold/50 shadow-[0_0_50px_rgba(255,215,0,0.1)] scale-105 z-10' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gold text-dark font-black px-6 py-2 rounded-full text-xs uppercase tracking-widest shadow-xl">
                    Most Popular
                  </div>
                )}
                <h4 className="text-xl font-black mb-2 uppercase tracking-tight">{plan.name}</h4>
                <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-5xl font-display font-black">{plan.price}</span>
                    <span className="text-gray-500 font-bold uppercase text-xs">/ period</span>
                </div>
                
                <div className="space-y-4 mb-12 flex-grow">
                    {plan.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-3">
                            <Zap size={16} className={plan.popular ? 'text-gold' : 'text-gray-500'} />
                            <span className="text-gray-300 font-medium">{f}</span>
                        </div>
                    ))}
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-5 rounded-2xl font-black uppercase text-sm tracking-widest transition-all ${plan.popular ? 'bg-gold text-dark shadow-gold/20 shadow-lg' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
                >
                  {plan.btn}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-gold font-black uppercase tracking-[0.3em] mb-4">Get In Touch</h2>
              <h3 className="text-5xl font-display font-black mb-8">Contact Akhada Gym</h3>
              <p className="text-gray-400 mb-12 text-lg">Have a fitness goal? Need a transformation? Our world-class facilities are waiting for you in the center of Darbhanga.</p>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                    <div className="p-4 bg-gold/10 rounded-2xl">
                        <MapPin size={32} className="text-gold" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-2 uppercase tracking-wide">Location</h4>
                        <p className="text-gray-400 font-medium">1st Floor, Monarch Plaza, Singh Darwaza Path,<br />near WIT Road, Mansaar Colony, Darbhanga, Bihar 846004</p>
                    </div>
                </div>

                <div className="flex items-start gap-6">
                    <div className="p-4 bg-neon-red/10 rounded-2xl">
                        <Phone size={32} className="text-neon-red" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold mb-2 uppercase tracking-wide">Call Now</h4>
                        <a href="tel:07808021221" className="text-3xl font-display font-black text-white hover:text-gold transition-colors">07808021221</a>
                    </div>
                </div>

                <div className="flex gap-4">
                  <motion.a 
                    href="https://www.instagram.com/akhadagym.dbg?igsh=azl0dXVibXMzdDRw" 
                    target="_blank"
                    whileHover={{ y: -5, background: 'rgba(255, 215, 0, 0.2)' }}
                    className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white"
                  >
                    <Instagram />
                  </motion.a>
                  <motion.a 
                    href="#" 
                    whileHover={{ y: -5, background: 'rgba(255, 215, 0, 0.2)' }}
                    className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white"
                  >
                    <Facebook />
                  </motion.a>
                  <motion.a 
                    href="#" 
                    whileHover={{ y: -5, background: 'rgba(255, 215, 0, 0.2)' }}
                    className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-white"
                  >
                    <Twitter />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-[40px] border-2 border-white/5"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 focus:border-gold outline-none transition-colors" placeholder="Warrior Name" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                        <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 focus:border-gold outline-none transition-colors" placeholder="+91 XXXXX XXXXX" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Fitness Goal</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 focus:border-gold outline-none transition-colors appearance-none">
                        <option>Weight Loss</option>
                        <option>Muscle Gain</option>
                        <option>Bodybuilding</option>
                        <option>Just Fitness</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Message</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 focus:border-gold outline-none transition-colors" placeholder="Tell us about yourself..."></textarea>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-neon-red py-6 rounded-2xl font-black uppercase text-sm tracking-widest text-white shine-hover shadow-lg shadow-red-900/20"
                >
                  Send Inquiry
                </motion.button>
              </form>
            </motion.div>
          </div>
          
          <div className="mt-20 rounded-[40px] overflow-hidden border-2 border-white/10 h-[450px] grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3590.871020299616!2d85.8906663!3d26.151978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed99131920786f%3A0xe1043c75ab3f2a7a!2sAkhada%20-%20all%20age%20fitness%20centre!5e0!3m2!1sen!2sin!4v1713430000000!5m2!1sen!2sin" 
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 bg-dark border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Logo className="w-12 h-12" />
                <span className="text-2xl font-display font-black tracking-tighter text-white uppercase">AKHADA</span>
              </div>
              <p className="text-gray-500 max-w-sm mb-8 font-medium leading-relaxed">
                Premium fitness center designed for all age groups. Modern equipment, elite environment, and results that speak for themselves. Strength for Every Age.
              </p>
              <div className="flex gap-4">
                <a href="https://wa.me/917808021221" target="_blank" className="bg-gold text-dark px-6 py-2 rounded font-black text-xs uppercase tracking-widest">Chat on WhatsApp</a>
              </div>
            </div>
            
            <div>
              <h5 className="font-black uppercase tracking-widest text-sm mb-8 text-white">Quick Links</h5>
              <ul className="space-y-4">
                {['About', 'Programs', 'Why Us', 'Gallery', 'Plans', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-500 hover:text-gold transition-colors font-medium">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-black uppercase tracking-widest text-sm mb-8 text-white">Contact Info</h5>
              <ul className="space-y-6">
                <li className="flex gap-3">
                  <MapPin className="text-gold shrink-0" size={18} />
                  <span className="text-gray-500 text-sm">Monarch Plaza, Singh Darwaza Path, Darbhanga, Bihar 846004</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="text-gold shrink-0" size={18} />
                  <span className="text-gray-500 text-sm">07808021221</span>
                </li>
                <li className="flex gap-3">
                  <MessageSquare className="text-gold shrink-0" size={18} />
                  <a href="mailto:aslifestyleandwellness@gmail.com" className="text-gray-500 text-sm hover:text-gold transition-colors">aslifestyleandwellness@gmail.com</a>
                </li>
                <li className="flex gap-3">
                  <Clock className="text-gold shrink-0" size={18} />
                  <div className="text-sm">
                    <p className="text-gray-500">Mon - Sat: 5AM - 10PM</p>
                    <p className="text-gold font-bold">Opens at 3PM (Evening Session)</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">© 2026 Akhada Gym. All Rights Reserved.</p>
            <div className="flex items-center gap-2">
                <span className="text-gray-600 text-xs uppercase tracking-widest font-black">Developed with</span>
                <Heart size={14} className="text-neon-red fill-current" />
                <span className="text-gray-600 text-xs font-black">for Darbhanga Fitness</span>
            </div>
          </div>
        </div>
      </footer>

      {/* --- FLOATING BUTTONS --- */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        <motion.a 
            href="https://wa.me/917808021221"
            target="_blank"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1, y: -5 }}
            className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl relative"
        >
            <MessageSquare size={32} />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -inset-2 bg-[#25D366]/20 rounded-full"
            />
        </motion.a>
        
        <motion.button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.1, backgroundColor: '#FFD700', color: '#000' }}
            className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 shadow-2xl"
        >
            <ArrowUp size={24} />
        </motion.button>
      </div>
    </div>
  );
}
