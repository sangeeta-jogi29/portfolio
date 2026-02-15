import React, { useState, useEffect, useRef } from 'react';
import { Mail, Linkedin, Github, MapPin, ExternalLink, Menu, X, Briefcase, Code, GraduationCap, User, Award, ChevronDown, Sparkles, Rocket, Star, Phone, Calendar, Download } from 'lucide-react';
// Import your images
import profileImage from "../assets/sangeeta-jogi.jpeg";
import coordinatorId from '../assets/coordinator-id.jpg';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [particles, setParticles] = useState([]);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Create particle trail
      if (Math.random() > 0.7) {
        const newParticle = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 4 + 2,
          color: ['#3b82f6', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 3)],
        };
        setParticles(prev => [...prev.slice(-20), newParticle]);
      }
    };

    // Handle interactive elements
    const handleMouseEnter = () => setCursorVariant('hover');
    const handleMouseLeave = () => setCursorVariant('default');

    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  // Remove old particles
  useEffect(() => {
    const timer = setInterval(() => {
      setParticles(prev => prev.slice(-20));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden cursor-none">
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className={`custom-cursor ${cursorVariant === 'hover' ? 'cursor-hover' : ''}`}
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
      <div
        ref={cursorDotRef}
        className="custom-cursor-dot"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {/* Cursor Trail Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
          }}
        />
      ))}

      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 animate-gradient-shift" />
      
      {/* Mesh gradient overlay with movement */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse-slow" />
      </div>

      {/* Interactive cursor glow */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none transition-all duration-500 blur-3xl opacity-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse-glow"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Floating orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="floating-orb"
            style={{
              left: `${20 + i * 20}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${10 + i * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="fixed inset-0 bg-grid-pattern opacity-5" />

      <div className="relative z-10">
        {/* Side Navigation - Desktop */}
        <nav className="hidden lg:flex fixed left-0 top-0 h-screen w-20 flex-col items-center justify-center bg-slate-900/50 backdrop-blur-xl border-r border-white/10 z-50">
          <div className="flex flex-col gap-6">
            {[
              { id: 'home', icon: User },
              { id: 'about', icon: Award },
              { id: 'experience', icon: Briefcase },
              { id: 'projects', icon: Code },
              { id: 'skills', icon: Sparkles },
              { id: 'education', icon: GraduationCap },
              { id: 'contact', icon: Mail }
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`group relative p-3 rounded-xl transition-all duration-500 transform hover:scale-110 ${
                  activeSection === id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/50 scale-110'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                <Icon 
                  className={`${
                    activeSection === id ? 'text-white animate-bounce-subtle' : 'text-slate-400 group-hover:text-white'
                  } transition-colors`} 
                  size={20} 
                />
                <div className="absolute left-full ml-4 px-3 py-1 bg-slate-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 whitespace-nowrap group-hover:translate-x-1">
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </div>
                {/* Ripple effect */}
                <div className="absolute inset-0 rounded-xl bg-white/20 scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </button>
            ))}
          </div>
        </nav>

        {/* Top Navigation - Mobile */}
        <nav className={`lg:hidden fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-white/10' : 'bg-transparent'
        }`}>
          <div className="px-4 sm:px-6">
            <div className="flex justify-between items-center py-4">
              <div className="text-2xl font-bold">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                  SJ
                </span>
              </div>
              <button 
                className="text-white hover:text-blue-400 transition-colors transform hover:scale-110 hover:rotate-90 duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`overflow-hidden transition-all duration-500 ${
              isMenuOpen ? 'max-h-96 pb-4 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="space-y-2">
                {['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'].map((section, index) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`block w-full text-left px-4 py-3 rounded-xl capitalize transition-all duration-300 transform hover:translate-x-2 ${
                      activeSection === section
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="lg:ml-20">
          {/* Hero Section - Split Screen */}
          <section id="home" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 pt-20 lg:pt-0">
            <div className="max-w-7xl mx-auto w-full">
              <div className="grid lg:grid-cols-5 gap-8 items-center">
                {/* Left - Profile Card */}
                <div className="lg:col-span-2 flex justify-center lg:justify-start animate-fade-in">
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700 animate-pulse-slow" />
                    <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl transition-all duration-500 hover:shadow-blue-500/30 hover:border-blue-400/50 hover:scale-105">
                      <div className="relative mb-6">
                        <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-xl opacity-50 animate-spin-slow" />
                        <img 
                          src={profileImage}
                          alt="Sangeeta Jogi"
                          className="relative w-48 h-48 rounded-full object-cover border-4 border-white/20 shadow-2xl transform transition-transform duration-500 hover:scale-105 hover:rotate-3"
                        />
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-slate-900 animate-pulse" />
                        {/* Decorative sparkles */}
                        <div className="absolute top-0 right-10 w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
                        <div className="absolute bottom-5 left-5 w-2 h-2 bg-blue-400 rounded-full animate-bounce-subtle" />
                      </div>
                      
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-2 transition-colors hover:text-blue-400">Sangeeta Jogi</h3>
                        <p className="text-blue-300 mb-4">Computer Science Student</p>
                        
                        <div className="flex flex-col gap-3 mb-6">
                          <div className="flex items-center gap-2 text-slate-300 text-sm hover:text-white transition-colors interactive">
                            <MapPin className="text-blue-400 animate-pulse" size={16} />
                            <span>Mumbai, India</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-300 text-sm hover:text-white transition-colors interactive">
                            <GraduationCap className="text-purple-400 animate-pulse" size={16} />
                            <span>Mithibai College</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-300 text-sm hover:text-white transition-colors interactive">
                            <Calendar className="text-pink-400 animate-pulse" size={16} />
                            <span>Graduating 2026</span>
                          </div>
                        </div>

                        <div className="flex justify-center gap-3">
                          <a href="https://www.linkedin.com/in/sangeeta-jogi" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-blue-500 rounded-xl transition-all duration-300 transform hover:scale-125 hover:shadow-lg hover:shadow-blue-500/50 hover:-translate-y-1">
                            <Linkedin className="text-white" size={18} />
                          </a>
                          <a href="https://github.com/sangeeta-jogi29" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-purple-500 rounded-xl transition-all duration-300 transform hover:scale-125 hover:shadow-lg hover:shadow-purple-500/50 hover:-translate-y-1">
                            <Github className="text-white" size={18} />
                          </a>
                          <a href="mailto:sangeeta.jogi29@gmail.com" className="p-3 bg-white/10 hover:bg-pink-500 rounded-xl transition-all duration-300 transform hover:scale-125 hover:shadow-lg hover:shadow-pink-500/50 hover:-translate-y-1">
                            <Mail className="text-white" size={18} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right - Hero Content */}
                <div className="lg:col-span-3 animate-slide-in-right">
                  <div className="inline-block mb-4 animate-bounce-subtle">
                    <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-medium shadow-lg shadow-green-500/50 animate-pulse-glow transition-all duration-300 hover:scale-105 interactive">
                      <Star className="inline mr-1 animate-spin-slow" size={14} /> Available for Opportunities
                    </span>
                  </div>
                  
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                    Building
                    <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x hover:scale-105 transition-transform duration-300 inline-block">
                      Digital Solutions
                    </span>
                    That Matter
                  </h1>
                  
                  <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl hover:text-white transition-colors duration-300">
                    Final-year Computer Science student passionate about creating technology that solves real-world problems. From healthcare systems to career guidance platforms, I build with purpose.
                  </p>

                  <div className="flex flex-wrap gap-4 mb-12">
                    <button 
                      onClick={() => scrollToSection('projects')}
                      className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/50 flex items-center gap-2 hover:scale-105"
                    >
                      <Rocket className="group-hover:animate-bounce" size={20} />
                      View Projects
                      <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => scrollToSection('contact')}
                      className="px-8 py-4 border-2 border-blue-400 text-blue-400 rounded-xl font-semibold hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:scale-105"
                    >
                      Get in Touch
                    </button>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: '2.5+', label: 'Years Experience', color: 'blue' },
                      { value: '200+', label: 'Students Helped', color: 'purple' },
                      { value: '8.7', label: 'CGPA', color: 'pink' }
                    ].map((stat, index) => (
                      <div 
                        key={index}
                        className={`bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-${stat.color}-400/50 transition-all transform hover:-translate-y-2 hover:scale-105 hover:shadow-lg hover:shadow-${stat.color}-500/30 interactive`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <p className="text-3xl font-bold text-white mb-1 hover:scale-110 transition-transform">{stat.value}</p>
                        <p className="text-sm text-slate-400">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About Section - Bento Grid Layout */}
          <section id="about" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-24">
            <div className="max-w-7xl mx-auto w-full">
              <div className="text-center mb-16 animate-fade-in-up">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-300 inline-block">About Me</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full animate-pulse-glow" />
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Large Card */}
                <div className="md:col-span-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/20 interactive hover:scale-105">
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <Code className="text-blue-400 animate-pulse" /> My Journey
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4 hover:text-white transition-colors">
                    I'm a final-year Computer Science student at Mithibai College with a passion for transforming ideas into impactful digital solutions. What drives me is the opportunity to work on projects that solve real problems—whether it's streamlining healthcare appointments or helping fellow students navigate their career paths.
                  </p>
                  <p className="text-slate-300 leading-relaxed hover:text-white transition-colors">
                    I believe in learning by doing, which is why I'm constantly working on projects that challenge me and have real-world applications.
                  </p>
                </div>

                {/* Stats Card */}
                <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl p-8 rounded-2xl border border-blue-400/30 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-3 interactive hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30">
                  <Award className="text-yellow-400 mb-4 animate-bounce-subtle" size={32} />
                  <h3 className="text-xl font-bold text-white mb-4 hover:text-blue-400 transition-colors">Achievements</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Coordinator', value: '2.5 Years', color: 'blue' },
                      { label: 'CGPA', value: '8.7', color: 'purple' },
                      { label: 'Projects', value: 'Multiple', color: 'pink' }
                    ].map((item, index) => (
                      <div key={index} className="flex justify-between items-center hover:translate-x-2 transition-transform interactive">
                        <span className="text-slate-300 hover:text-white transition-colors">{item.label}</span>
                        <span className={`text-${item.color}-400 font-bold hover:scale-110 transition-transform`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Role Card */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-purple-400/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20 interactive hover:scale-105">
                  <Briefcase className="text-purple-400 mb-4 animate-bounce-subtle" size={28} />
                  <h3 className="text-xl font-bold text-white mb-2 hover:text-purple-400 transition-colors">Current Role</h3>
                  <p className="text-slate-300 text-sm leading-relaxed hover:text-white transition-colors">
                    Training & Placement Coordinator helping students connect with industry opportunities and prepare for their careers.
                  </p>
                </div>

                {/* Skills Preview Card */}
                <div className="md:col-span-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-pink-400/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-pink-500/20 interactive hover:scale-105">
                  <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2 hover:text-pink-400 transition-colors">
                    <Sparkles className="text-pink-400 animate-spin-slow" /> What I'm Looking For
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {[
                      { text: 'Meaningful projects', color: 'blue' },
                      { text: 'Talented teams', color: 'purple' },
                      { text: 'Growth opportunities', color: 'pink' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-2 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all hover:scale-105 interactive">
                        <div className={`w-2 h-2 bg-${item.color}-400 rounded-full mt-2 animate-pulse`} />
                        <span className="text-slate-300 text-sm hover:text-white transition-colors">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Experience Section - Timeline Layout */}
          <section id="experience" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-24">
            <div className="max-w-6xl mx-auto w-full">
              <div className="text-center mb-16 animate-fade-in-up">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-300 inline-block">Experience</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full animate-pulse-glow" />
              </div>

              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block animate-pulse-glow" />

                <div className="space-y-12">
                  {/* Experience 1 */}
                  <div className="relative pl-0 md:pl-20 animate-slide-in-left">
                    <div className="absolute left-6 top-6 w-5 h-5 bg-blue-500 rounded-full border-4 border-slate-900 hidden md:block animate-pulse shadow-lg shadow-blue-500/50" />
                    
                    <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-x-2 hover:shadow-2xl hover:shadow-blue-500/30 interactive hover:scale-105">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <Briefcase className="text-blue-400 animate-pulse" size={24} />
                            <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                              Volunteer & Coordinator
                            </h3>
                          </div>
                          <p className="text-blue-300 font-semibold text-lg mb-1 hover:text-blue-200 transition-colors">Training and Placement Department</p>
                          <p className="text-slate-400 hover:text-slate-300 transition-colors">Mithibai College</p>
                        </div>
                        
                        <div className="mt-4 lg:mt-0 flex items-start gap-4">
                          <img 
                            src={coordinatorId}
                            alt="Coordinator ID"
                            className="w-20 h-28 object-cover rounded-xl shadow-2xl border-2 border-white/20 hover:scale-125 hover:rotate-6 transition-transform duration-500 interactive"
                          />
                          <span className="inline-block bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm text-blue-300 px-4 py-2 rounded-xl text-sm font-semibold border border-blue-400/30 hover:scale-105 transition-transform interactive">
                            2022 - Present
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-3">
                        {[
                          "Coordinated placement drives for 200+ students",
                          "Liaison between students and recruiters",
                          "Organized technical workshops",
                          "Assisted in resume reviews and prep"
                        ].map((item, index) => (
                          <div key={index} className="flex items-start gap-2 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all hover:translate-x-2 interactive">
                            <span className="text-blue-400 mt-1 animate-pulse">✓</span>
                            <span className="text-slate-300 text-sm hover:text-white transition-colors">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Experience 2 */}
                  <div className="relative pl-0 md:pl-20 animate-slide-in-right">
                    <div className="absolute left-6 top-6 w-5 h-5 bg-purple-500 rounded-full border-4 border-slate-900 hidden md:block animate-pulse shadow-lg shadow-purple-500/50" />
                    
                    <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-purple-400/50 transition-all duration-500 transform hover:-translate-x-2 hover:shadow-2xl hover:shadow-purple-500/30 interactive hover:scale-105">
                      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6">
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <Code className="text-purple-400 animate-pulse" size={24} />
                            <h3 className="text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                              Frontend Developer Intern
                            </h3>
                          </div>
                          <p className="text-purple-300 font-semibold text-lg mb-1 hover:text-purple-200 transition-colors">3Cube Medicare</p>
                        </div>
                        <div className="mt-4 lg:mt-0">
                          <span className="inline-block bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm text-purple-300 px-4 py-2 rounded-xl text-sm font-semibold border border-purple-400/30 hover:scale-105 transition-transform interactive">
                            2 months (Hybrid)
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-3">
                        {[
                          "Developed responsive web components with React.js",
                          "Collaborated in hybrid work environment",
                          "Gained industry-standard development experience"
                        ].map((item, index) => (
                          <div key={index} className="flex items-start gap-2 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all hover:translate-x-2 interactive">
                            <span className="text-purple-400 mt-1 animate-pulse">✓</span>
                            <span className="text-slate-300 text-sm hover:text-white transition-colors">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section - Showcase Card */}
          <section id="projects" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-24">
            <div className="max-w-6xl mx-auto w-full">
              <div className="text-center mb-16 animate-fade-in-up">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-300 inline-block">Featured Project</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full animate-pulse-glow" />
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden hover:border-blue-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/30 transform hover:-translate-y-3 interactive hover:scale-105">
                {/* Project Header */}
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-8 border-b border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h3 className="text-3xl font-bold text-white hover:text-blue-400 transition-colors">Maternal Care Appointment System</h3>
                    <div className="flex gap-2">
                      <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-sm font-semibold border border-green-500/30 animate-pulse hover:scale-105 transition-transform interactive">
                        In Development
                      </span>
                      <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold border border-blue-500/30 hover:scale-105 transition-transform interactive">
                        Full-Stack
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-lg hover:text-white transition-colors">
                    Comprehensive appointment booking system for prenatal care, scaling from single to multi-hospital architecture
                  </p>
                </div>

                {/* Project Body */}
                <div className="p-8">
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Features */}
                    <div>
                      <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2 hover:text-blue-400 transition-colors">
                        <Sparkles className="text-blue-400 animate-spin-slow" /> Key Features
                      </h4>
                      <div className="space-y-3">
                        {[
                          "Appointment scheduling for prenatal care",
                          "Patient management dashboard",
                          "Hospital administrative interface",
                          "Multi-hospital scalability"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all hover:translate-x-2 interactive">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 animate-pulse" />
                            <span className="text-slate-300 hover:text-white transition-colors">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2 hover:text-purple-400 transition-colors">
                        <Code className="text-purple-400 animate-pulse" /> Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST API'].map((tech, index) => (
                          <span 
                            key={tech}
                            className="px-4 py-2 bg-white/10 text-purple-300 rounded-lg text-sm font-medium border border-white/20 hover:border-purple-400/50 hover:bg-purple-500/20 transition-all hover:scale-110 interactive"
                            style={{ animationDelay: `${index * 0.1}s` }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      
                      <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-400/30 hover:border-blue-400/50 transition-all hover:scale-105 interactive">
                        <p className="text-sm text-blue-300 font-semibold mb-1">Current Focus:</p>
                        <p className="text-slate-300 text-sm hover:text-white transition-colors">Scalability, security & UX optimization</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section - Grid Cards */}
          <section id="skills" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-24">
            <div className="max-w-6xl mx-auto w-full">
              <div className="text-center mb-16 animate-fade-in-up">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-300 inline-block">Skills & Expertise</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full animate-pulse-glow" />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Languages */}
                <div className="group bg-gradient-to-br from-blue-500/10 to-blue-500/5 backdrop-blur-xl p-6 rounded-2xl border border-blue-400/30 hover:border-blue-400/60 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/30 interactive hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-blue-500/20 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                      <Code className="text-blue-400 animate-pulse" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Languages</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['JavaScript', 'Python', 'Java', 'HTML/CSS', 'SQL'].map((skill, index) => (
                      <span 
                        key={skill}
                        className="px-3 py-1.5 bg-blue-500/20 text-blue-300 rounded-lg text-sm border border-blue-400/30 hover:bg-blue-500/30 transition-all hover:scale-110 interactive"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Frameworks */}
                <div className="group bg-gradient-to-br from-purple-500/10 to-purple-500/5 backdrop-blur-xl p-6 rounded-2xl border border-purple-400/30 hover:border-purple-400/60 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/30 interactive hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-purple-500/20 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                      <Briefcase className="text-purple-400 animate-pulse" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">Frameworks</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'MongoDB', 'Git', 'Tailwind'].map((skill, index) => (
                      <span 
                        key={skill}
                        className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm border border-purple-400/30 hover:bg-purple-500/30 transition-all hover:scale-110 interactive"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Soft Skills */}
                <div className="group bg-gradient-to-br from-pink-500/10 to-pink-500/5 backdrop-blur-xl p-6 rounded-2xl border border-pink-400/30 hover:border-pink-400/60 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-pink-500/30 interactive hover:scale-105">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-pink-500/20 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                      <User className="text-pink-400 animate-pulse" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-pink-400 transition-colors">Soft Skills</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Team Coordination', 'Adaptability', 'Problem Solving', 'Leadership'].map((skill, index) => (
                      <span 
                        key={skill}
                        className="px-3 py-1.5 bg-pink-500/20 text-pink-300 rounded-lg text-sm border border-pink-400/30 hover:bg-pink-500/30 transition-all hover:scale-110 interactive"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Education Section - Card */}
          <section id="education" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-24">
            <div className="max-w-4xl mx-auto w-full">
              <div className="text-center mb-16 animate-fade-in-up">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-300 inline-block">Education</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full animate-pulse-glow" />
              </div>

              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/20 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/30 interactive hover:scale-105">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl group-hover:rotate-6 transition-transform duration-300">
                    <GraduationCap className="text-white animate-bounce-subtle" size={48} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-white mb-2 hover:text-blue-400 transition-colors">
                      Bachelor of Science in Computer Science
                    </h3>
                    <p className="text-blue-300 font-semibold text-xl mb-4 hover:text-blue-200 transition-colors">Mithibai College, Mumbai</p>
                    
                    <div className="flex flex-wrap gap-4">
                      <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 hover:scale-105 transition-transform interactive">
                        <span className="text-slate-400 text-sm">Expected Graduation</span>
                        <p className="text-white font-semibold">2026</p>
                      </div>
                      <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-400/30 hover:scale-105 transition-transform interactive">
                        <span className="text-slate-400 text-sm">CGPA</span>
                        <p className="text-white font-semibold">8.7</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section - Cards Grid */}
          <section id="contact" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-24">
            <div className="max-w-5xl mx-auto w-full">
              <div className="text-center mb-16 animate-fade-in-up">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-300 inline-block">Let's Connect</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mb-6 animate-pulse-glow" />
                <p className="text-xl text-slate-300 hover:text-white transition-colors">
                  I'm actively seeking internship and project opportunities
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <a 
                  href="mailto:sangeeta.jogi29@gmail.com" 
                  className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                      <Mail className="text-white" size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors">Email</p>
                      <p className="text-slate-400 text-sm">Send me a message</p>
                    </div>
                  </div>
                  <p className="text-blue-300 group-hover:text-blue-200 transition-colors">sangeeta.jogi29@gmail.com</p>
                </a>

                <a 
                  href="https://www.linkedin.com/in/sangeeta-jogi" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-blue-400/50 transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                      <Linkedin className="text-white" size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors">LinkedIn</p>
                      <p className="text-slate-400 text-sm">Let's connect</p>
                    </div>
                  </div>
                  <p className="text-blue-300 group-hover:text-blue-200 transition-colors">Connect with me</p>
                </a>

                <a 
                  href="https://github.com/sangeeta-jogi29" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-purple-400/50 transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                      <Github className="text-white" size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg group-hover:text-purple-400 transition-colors">GitHub</p>
                      <p className="text-slate-400 text-sm">Check my code</p>
                    </div>
                  </div>
                  <p className="text-purple-300 group-hover:text-purple-200 transition-colors">View my repositories</p>
                </a>

                <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/20 hover:border-pink-400/50 transition-all duration-300 transform hover:-translate-y-3 hover:scale-105">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                      <MapPin className="text-white" size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg group-hover:text-pink-400 transition-colors">Location</p>
                      <p className="text-slate-400 text-sm">Based in</p>
                    </div>
                  </div>
                  <p className="text-pink-300">Mumbai, India</p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-slate-950/50 backdrop-blur-xl border-t border-white/10 text-white py-8 px-4">
            <div className="max-w-7xl mx-auto text-center">
              <p className="text-slate-400 mb-2 hover:text-white transition-colors">© 2026 Sangeeta Jogi. All rights reserved.</p>
              <p className="text-slate-500 text-sm hover:text-slate-400 transition-colors">Built with React & Tailwind CSS ✨</p>
            </div>
          </footer>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        /* Custom Cursor */
        .custom-cursor {
          position: fixed;
          width: 40px;
          height: 40px;
          border: 2px solid rgba(59, 130, 246, 0.5);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: all 0.15s ease;
          z-index: 9999;
          mix-blend-mode: difference;
        }

        .custom-cursor-dot {
          position: fixed;
          width: 8px;
          height: 8px;
          background: rgba(139, 92, 246, 0.8);
          border-radius: 50%;
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: all 0.1s ease;
          z-index: 9999;
        }

        .cursor-hover {
          width: 60px;
          height: 60px;
          border-color: rgba(139, 92, 246, 0.8);
          background: rgba(139, 92, 246, 0.1);
        }

        /* Particle Trail */
        .particle {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
          animation: particle-fade 1s ease-out forwards;
        }

        @keyframes particle-fade {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0);
          }
        }

        /* Floating Orbs */
        .floating-orb {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent);
          animation: float-orb 15s ease-in-out infinite;
          filter: blur(40px);
        }

        @keyframes float-orb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(100px, -100px) scale(1.1);
          }
          66% {
            transform: translate(-100px, 100px) scale(0.9);
          }
        }

        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px currentColor; }
          50% { box-shadow: 0 0 40px currentColor; }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 15s ease infinite;
        }

        .animate-gradient-x {
          background-size: 200% auto;
          animation: gradient-x 3s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.6s ease-out forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        html {
          scroll-behavior: smooth;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #0f172a;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }

        /* Smooth transitions for all interactive elements */
        * {
          transition-property: color, background-color, border-color, transform, opacity, box-shadow;
          transition-duration: 300ms;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Prevent transition on page load */
        .no-transition * {
          transition: none !important;
        }
      `}</style>
    </div>
  );
}