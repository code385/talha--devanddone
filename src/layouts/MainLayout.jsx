import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, User, FolderGit2, FileText, Code, Mail, 
  Github, Linkedin, MessageSquare, BrainCircuit,
  Phone, MapPin, ArrowRight, Menu, X, Sparkles
} from 'lucide-react';
import PropTypes from 'prop-types';

const MainLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/", Icon: Home },
    { name: "About", path: "/about", Icon: User },
    { name: "Projects", path: "/projects", Icon: FolderGit2 },
    { name: "Resume", path: "/resume", Icon: FileText },
    { name: "Skills", path: "/skills", Icon: Code },
    { name: "Contact", path: "/contact", Icon: Mail }
  ];

  const socials = [
    { 
      name: 'GitHub', 
      Icon: Github, 
      url: "https://github.com/TalhaShahzad-321"
    },
    { 
      name: 'LinkedIn', 
      Icon: Linkedin, 
      url: "#"
    },
    { 
      name: 'WhatsApp', 
      Icon: MessageSquare, 
      url: "https://wa.me/923036037675"
    }
  ];

  const handleNavClick = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-cyber-bg-primary text-cyber-text-primary">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass border-b border-cyber-border-default shadow-glow-soft' 
          : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              onClick={() => handleNavClick('/')}
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyber-primary-500 to-cyber-secondary-500 flex items-center justify-center shadow-glow-primary">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-cyber-text-primary group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyber-primary-400 group-hover:to-cyber-secondary-400 transition-all">
                Talha Shahzad
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === item.path
                      ? 'bg-cyber-primary-500/10 text-cyber-primary-400 border border-cyber-primary-500/30'
                      : 'text-cyber-text-secondary hover:text-cyber-text-primary hover:bg-cyber-bg-tertiary'
                  }`}
                >
                  <item.Icon className="w-4 h-4" />
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-cyber-text-secondary hover:text-cyber-text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-cyber-border-default"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-base font-medium transition-all ${
                      location.pathname === item.path
                        ? 'bg-cyber-primary-500/10 text-cyber-primary-400 border border-cyber-primary-500/30'
                        : 'text-cyber-text-secondary hover:text-cyber-text-primary hover:bg-cyber-bg-tertiary'
                    }`}
                  >
                    <item.Icon className="w-5 h-5" />
                    {item.name}
                  </button>
                ))}
              </div>
              
              {/* Mobile Social Links */}
              <div className="px-4 py-4 border-t border-cyber-border-default flex justify-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-cyber-bg-tertiary hover:bg-cyber-primary-500/10 rounded-lg transition-colors"
                    aria-label={social.name}
                  >
                    <social.Icon className="w-5 h-5 text-cyber-text-secondary hover:text-cyber-primary-400" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-cyber-bg-secondary/30 border-t border-cyber-border-default">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-primary-500 to-cyber-secondary-500 flex items-center justify-center shadow-glow-primary">
                  <BrainCircuit className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-semibold text-cyber-text-primary">
                  Talha Shahzad
                </span>
              </div>
              <p className="text-cyber-text-secondary text-sm mb-4 leading-relaxed">
                GenAI Engineer specializing in RAG systems, LangGraph & LangChain agents, 
                building reliable, scalable AI applications with AWS and Docker.
              </p>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass border-cyber-border-default hover:border-cyber-primary-500/50 rounded-lg transition-all group"
                    aria-label={social.name}
                  >
                    <social.Icon className="w-5 h-5 text-cyber-text-secondary group-hover:text-cyber-primary-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-cyber-text-primary mb-4 uppercase tracking-wider">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <button
                      onClick={() => handleNavClick(item.path)}
                      className="flex items-center gap-2 text-cyber-text-secondary hover:text-cyber-primary-400 transition-colors text-sm"
                    >
                      <item.Icon className="w-4 h-4" />
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-semibold text-cyber-text-primary mb-4 uppercase tracking-wider">
                Get in Touch
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-cyber-primary-500/10 rounded-lg">
                    <Mail className="w-4 h-4 text-cyber-primary-400" />
                  </div>
                  <div>
                    <p className="text-xs text-cyber-text-tertiary mb-1">Email</p>
                    <a 
                      href="mailto:shahzadtalha843@gmail.com" 
                      className="text-sm text-cyber-text-primary hover:text-cyber-primary-400 transition-colors"
                    >
                      shahzadtalha843@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-cyber-secondary-500/10 rounded-lg">
                    <Phone className="w-4 h-4 text-cyber-secondary-400" />
                  </div>
                  <div>
                    <p className="text-xs text-cyber-text-tertiary mb-1">Phone</p>
                    <a 
                      href="tel:+923036037675" 
                      className="text-sm text-cyber-text-primary hover:text-cyber-primary-400 transition-colors"
                    >
                      +92 303 6037675
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-2 bg-cyber-accent-500/10 rounded-lg">
                    <MapPin className="w-4 h-4 text-cyber-accent-400" />
                  </div>
                  <div>
                    <p className="text-xs text-cyber-text-tertiary mb-1">Location</p>
                    <p className="text-sm text-cyber-text-primary">Multan, Punjab, Pakistan</p>
                  </div>
                </li>
              </ul>

              <button
                onClick={() => handleNavClick('/contact')}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary mt-6 w-full cursor-pointer"
                >
                  Contact Me
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-cyber-border-default">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-cyber-text-tertiary text-sm">
                © {new Date().getFullYear()} Talha Shahzad. All rights reserved.
              </p>
              <div className="flex gap-6">
                <button className="text-cyber-text-tertiary hover:text-cyber-text-secondary text-sm transition-colors">
                  Privacy Policy
                </button>
                <button className="text-cyber-text-tertiary hover:text-cyber-text-secondary text-sm transition-colors">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default MainLayout;