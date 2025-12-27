import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  ArrowRight, Code, Cpu, Database, 
  Server, TerminalSquare, BookOpen, BrainCircuit, 
  Network, Binary, CircuitBoard, 
  FunctionSquare, Cloud, Mail, ExternalLink, Sparkles
} from 'lucide-react';
import { Link } from "react-router-dom";
import CTASection from "../components/CTASection";
// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Typing Animation Component
const TypeWriter = () => {
  const roles = [
    "GenAI Engineer",
    "RAG Specialist",
    "LLM Agent Developer"
  ];
  
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 100;
    
    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(isDeleting 
          ? currentRole.substring(0, text.length - 1)
          : currentRole.substring(0, text.length + 1)
        );
      }
    }, speed);
    
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles]);
  
  return (
    <span className="inline-flex items-center">
      {text}
      <span className="ml-1 w-0.5 h-6 bg-cyber-primary-500 animate-pulse" />
    </span>
  );
};

// Tech Stack Badge Component
const TechBadge = ({ icon: Icon, name, delay = 0 }) => (
  <motion.div
    variants={fadeInUp}
    transition={{ delay }}
    whileHover={{ scale: 1.05, y: -2 }}
    className="flex items-center gap-2 px-4 py-2 glass rounded-lg hover:border-cyber-primary-500/50 transition-all shadow-lg"
  >
    <Icon className="w-4 h-4 text-cyber-accent-400" />
    <span className="text-sm text-cyber-text-primary font-medium">{name}</span>
  </motion.div>
);

// Skill Progress Bar Component
const SkillBar = ({ name, level, icon: Icon }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-cyber-primary-400" />
        <span className="text-sm text-cyber-text-primary font-medium">{name}</span>
      </div>
      <span className="text-xs text-cyber-text-secondary">{level}%</span>
    </div>
    <div className="h-1.5 bg-cyber-bg-tertiary rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-cyber-primary-500 to-cyber-secondary-500 rounded-full shadow-glow-primary"
      />
    </div>
  </div>
);

// Section Header Component
const SectionHeader = ({ title, subtitle }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
    className="text-center mb-16"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-cyber-text-primary mb-3">
      {title}
    </h2>
    {subtitle && (
      <p className="text-cyber-text-secondary max-w-2xl mx-auto">{subtitle}</p>
    )}
    <div className="w-20 h-1 bg-gradient-to-r from-cyber-primary-500 via-cyber-secondary-500 to-cyber-accent-500 mx-auto mt-4 rounded-full shadow-glow-primary" />
  </motion.div>
);

const Home = () => {
  const techStack = [
    { name: 'Python', icon: Code },
    { name: 'LangChain', icon: BrainCircuit },
    { name: 'LangGraph', icon: Network },
    { name: 'OpenAI APIs', icon: Sparkles },
    { name: 'AWS', icon: Cloud },
    { name: 'Docker', icon: Server }
  ];

  const coreSkills = [
    { name: "Data Structures & Algorithms", icon: BrainCircuit, level: 88 },
    { name: "Machine Learning Fundamentals", icon: Binary, level: 90 },
    { name: "Deep Learning", icon: CircuitBoard, level: 85 },
    { name: "System Design for AI", icon: FunctionSquare, level: 87 }
  ];

  const genAISkills = [
    { name: "LangChain & RAG Pipelines", icon: BrainCircuit, level: 92 },
    { name: "LangGraph (LLM Agents)", icon: Network, level: 90 },
    { name: "Vector Databases (FAISS/Pinecone)", icon: Database, level: 88 },
    { name: "AWS & Cloud Deployment", icon: Cloud, level: 80 }
  ];

  return (
    <div className="min-h-screen bg-cyber-bg-primary">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 cyber-grid">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary-500/5 via-transparent to-cyber-secondary-500/5 animate-gradient" />
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-block px-4 py-1.5 glass border-cyber-primary-500/30 rounded-full text-sm text-cyber-primary-400 mb-8 font-medium shadow-glow-primary">
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1 
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-bold text-cyber-text-primary mb-6"
          >
            Hi, I'm <span className="text-gradient animate-gradient">Talha Shahzad</span>
          </motion.h1>

          <motion.div 
            variants={fadeInUp}
            className="text-xl md:text-2xl text-cyber-text-secondary mb-8 h-8"
          >
            <TypeWriter />
          </motion.div>

          <motion.p 
            variants={fadeInUp}
            className="text-lg text-cyber-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Computer Science graduate specializing in Generative AI, Retrieval-Augmented Generation (RAG), 
            and LLM agent architectures with cloud deployment expertise.
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <Link to="/contact">
              <button className="btn-primary group">
                Get in Touch
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

            <Link to="/projects"  rel="noopener noreferrer">
              <button className="btn-outline">
                View Work
                <ExternalLink className="w-4 h-4" />
              </button>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <p className="text-xs text-cyber-text-tertiary uppercase tracking-wider mb-6 font-semibold">
              Tech Stack
            </p>
            <motion.div 
              variants={staggerContainer}
              className="flex flex-wrap justify-center gap-3"
            >
              {techStack.map((tech, i) => (
                <TechBadge key={tech.name} {...tech} delay={i * 0.05} />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-cyber-bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            title="About Me"
            subtitle="Bridging computer science fundamentals with production-ready AI systems"
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeInUp} className="space-y-6">
              <p className="text-cyber-text-secondary leading-relaxed">
                I hold a Bachelor's degree in Computer Science from Bahauddin Zakariya University (GPA: 3.19/4.0), 
                with a strong academic foundation in software engineering, data structures, and algorithm design, 
                and a focused interest in Artificial Intelligence and Generative AI systems.
              </p>
              <p className="text-cyber-text-secondary leading-relaxed">
                My approach combines core computer science principles with hands-on AI engineering, 
                enabling me to design reliable, scalable, and non-hallucinating GenAI solutions, 
                particularly in RAG-based architectures and LLM-powered applications.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-4">
                <span className="badge-primary">
                  GenAI Projects
                </span>
                <span className="badge-secondary">
                  RAG Architectures
                </span>
                <span className="badge-accent">
                  LLM Agents
                </span>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="card card-hover">
                <div className="flex items-center gap-3 mb-3">
                  <div className="icon-container">
                    <BrainCircuit className="w-5 h-5 text-cyber-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-cyber-text-primary">Technical Strengths</h3>
                </div>
                <p className="text-cyber-text-secondary text-sm leading-relaxed">
                  Designing RAG pipelines, LangGraph agent workflows, and LLM-powered systems with an emphasis 
                  on accuracy, reliability, and production readiness. Strong understanding of system design, 
                  API integrations, and AI application architecture.
                </p>
              </div>

              <div className="card card-hover">
                <div className="flex items-center gap-3 mb-3">
                  <div className="icon-container">
                    <Sparkles className="w-5 h-5 text-cyber-secondary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-cyber-text-primary">AI & Academic Focus</h3>
                </div>
                <p className="text-cyber-text-secondary text-sm leading-relaxed">
                  Focused on Generative AI, Retrieval-Augmented Generation (RAG), and LLM agent frameworks. 
                  Hands-on experience with LangChain, LangGraph, and deploying AI systems using Docker and AWS cloud services.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeader 
            title="Education & Skills"
            subtitle="Strong computer science foundations with production-grade GenAI expertise"
          />

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Core AI & CS Skills */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="card card-glow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-container">
                  <BrainCircuit className="w-6 h-6 text-cyber-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-cyber-text-primary">Core AI & Computer Science</h3>
              </div>
              <div className="space-y-6">
                {coreSkills.map((skill) => (
                  <motion.div key={skill.name} variants={fadeInUp}>
                    <SkillBar {...skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* GenAI & Cloud Skills */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="card card-glow"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-container">
                  <Sparkles className="w-6 h-6 text-cyber-secondary-400" />
                </div>
                <h3 className="text-xl font-semibold text-cyber-text-primary">GenAI & Cloud Technologies</h3>
              </div>
              <div className="space-y-6">
                {genAISkills.map((skill) => (
                  <motion.div key={skill.name} variants={fadeInUp}>
                    <SkillBar {...skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* University Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mt-8 card card-hover"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-cyber-text-primary mb-2">
                  BS Computer Science
                </h3>
                <p className="text-cyber-primary-400 mb-1 font-medium">
                  Bahauddin Zakariya University, Multan
                </p>
                <p className="text-cyber-text-secondary">2022 - 2026 • GPA: 3.19/4.0</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient">15+</div>
                  <div className="text-xs text-cyber-text-tertiary">Core Courses</div>
                </div>
                <div className="w-px h-12 bg-cyber-border-default" />
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient">10+</div>
                  <div className="text-xs text-cyber-text-tertiary">AI Projects</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      

<CTASection
  title="Let's Build Intelligent AI Systems"
  description="I'm always open to discussing GenAI projects, RAG implementations, and LLM agent architectures. Let's create something intelligent together."
  primaryText="Get in Touch"
  primaryTo="/contact"
  secondaryText="View Projects"
  secondaryTo="/projects"
/>

    </div>
  );
};

export default Home;