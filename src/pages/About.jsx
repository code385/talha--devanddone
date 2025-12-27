import { motion } from 'framer-motion';
import { 
  Code, Server, Database, Smartphone,
  GraduationCap, Briefcase, Award, TrendingUp,
  MapPin, Calendar, Star, BrainCircuit, Network,
  Sparkles, Cloud, GitBranch, Zap
} from 'lucide-react';
import profileImg from "../assets/talha1.png";

import { Link } from "react-router-dom";

const About = () => {
  // Animation variants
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

  // Skills data - GenAI focused
  const skillCategories = [
    {
      name: 'GenAI & LLM Technologies',
      icon: <BrainCircuit className="w-5 h-5 text-cyber-primary-400" />,
      skills: [
        { name: 'LangChain Framework', proficiency: 92, experience: '1 year' },
        { name: 'LangGraph (Agents)', proficiency: 90, experience: '8 months' },
        { name: 'OpenAI & LLM APIs', proficiency: 88, experience: '1 year' },
        { name: 'RAG Pipelines', proficiency: 92, experience: '10 months' }
      ]
    },
    {
      name: 'AI/ML Fundamentals',
      icon: <Sparkles className="w-5 h-5 text-cyber-secondary-400" />,
      skills: [
        { name: 'Machine Learning', proficiency: 90, experience: '1.5 years' },
        { name: 'Deep Learning', proficiency: 85, experience: '1 year' },
        { name: 'NLP & Transformers', proficiency: 87, experience: '1 year' }
      ]
    },
    {
      name: 'Vector Databases & Cloud',
      icon: <Database className="w-5 h-5 text-cyber-accent-400" />,
      skills: [
        { name: 'FAISS', proficiency: 88, experience: '8 months' },
        { name: 'Pinecone', proficiency: 88, experience: '8 months' },
        { name: 'AWS Deployment', proficiency: 80, experience: '1 year' },
        { name: 'Docker', proficiency: 85, experience: '1 year' }
      ]
    },
    {
      name: 'Programming & Tools',
      icon: <Code className="w-5 h-5 text-cyber-primary-400" />,
      skills: [
        { name: 'Python', proficiency: 93, experience: '2 years' },
        { name: 'Git & GitHub', proficiency: 85, experience: '2 years' },
        { name: 'API Development', proficiency: 87, experience: '1.5 years' }
      ]
    }
  ];

  // Experience data - GenAI focused
  const experiences = [
    {
      role: 'GenAI Engineer',
      company: 'Freelance & Personal Projects',
      period: '2023 - Present',
      description: 'Developed production-ready RAG systems and LLM-powered applications using LangChain and LangGraph. Built intelligent agents for document Q&A, chatbots, and workflow automation with focus on accuracy and reliability.',
      technologies: ['Python', 'LangChain', 'LangGraph', 'OpenAI', 'FAISS', 'AWS'],
      icon: <BrainCircuit className="w-5 h-5 text-cyber-primary-400" />
    },
    {
      role: 'AI Research & Development',
      company: 'Academic Projects',
      period: '2022 - Present',
      description: 'Focused on Generative AI research, implementing RAG architectures, and exploring LLM agent frameworks. Experimented with vector databases and semantic search systems for knowledge retrieval.',
      technologies: ['Python', 'Transformers', 'Vector DBs', 'Prompt Engineering'],
      icon: <Sparkles className="w-5 h-5 text-cyber-secondary-400" />
    }
  ];

  // Education data
  const education = [
    {
      degree: 'BS in Computer Science',
      school: 'Bahauddin Zakariya University, Multan',
      year: '2022 - 2026',
      description: 'Strong foundation in computer science fundamentals including data structures, algorithms, and software engineering, with specialized focus on Artificial Intelligence and Generative AI systems. GPA: 3.19/4.0',
      icon: <GraduationCap className="w-5 h-5 text-cyber-primary-400" />
    },
    {
      degree: 'Specialized Coursework',
      school: 'AI & Machine Learning',
      year: '2023 - 2024',
      description: 'Deep learning, NLP, and advanced AI techniques. Hands-on experience with LangChain, LangGraph, and production-grade GenAI systems.',
      icon: <Award className="w-5 h-5 text-cyber-secondary-400" />
    }
  ];

  return (
    <div className="min-h-screen bg-cyber-bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* Hero Section with Image */}
        <section className="mb-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col lg:flex-row items-center gap-12"
          >
            {/* Left: Image Section */}
            <motion.div
              variants={fadeInUp}
              className="lg:w-2/5 relative"
            >
              <div className="relative">
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-cyber-primary-500/20 via-cyber-secondary-500/20 to-cyber-accent-500/20 rounded-2xl blur-3xl"></div>
                
                {/* Main image container */}
                <div className="relative glass p-1 rounded-2xl">
                  <div className="bg-cyber-bg-secondary rounded-2xl overflow-hidden shadow-glow-primary">
                    <img
                      src={profileImg}
                      alt="Talha Shahzad"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-4 -right-4 glass border-2 border-cyber-primary-500 rounded-xl p-4 shadow-glow-primary"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-cyber-text-primary">Available for hire</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right: Content Section */}
            <div className="lg:w-3/5">
              <motion.div variants={fadeInUp} className="mb-6">
                <span className="badge-primary">
                  About Me
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl font-bold text-cyber-text-primary mb-4"
              >
                Talha Shahzad
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-gradient mb-6 font-medium"
              >
                GenAI Engineer | RAG Specialist | LLM Agent Developer
              </motion.p>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-cyber-text-secondary mb-8 leading-relaxed"
              >
                I specialize in building production-ready AI systems with focus on Retrieval-Augmented Generation (RAG), 
                LLM agent architectures, and scalable GenAI applications. My work combines strong CS fundamentals 
                with cutting-edge AI technologies.
              </motion.p>

              {/* Quick Info */}
              <motion.div
                variants={staggerContainer}
                className="space-y-3 mb-8"
              >
                <motion.div variants={fadeInUp} className="flex items-center gap-3 text-cyber-text-secondary">
                  <MapPin className="w-5 h-5 text-cyber-primary-400" />
                  <span>Multan, Punjab, Pakistan</span>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex items-center gap-3 text-cyber-text-secondary">
                  <Calendar className="w-5 h-5 text-cyber-primary-400" />
                  <span>1+ Year GenAI Experience</span>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex items-center gap-3 text-cyber-text-secondary">
                  <Star className="w-5 h-5 text-cyber-primary-400" />
                  <span>GPA: 3.19/4.0 • AI Specialization</span>
                </motion.div>
              </motion.div>

              {/* Stats Grid */}
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {[
                  { label: 'AI Projects', value: '10+', icon: <BrainCircuit className="w-4 h-4" /> },
                  { label: 'RAG Systems', value: '5+', icon: <Network className="w-4 h-4" /> },
                  { label: 'LLM Agents', value: '8+', icon: <Sparkles className="w-4 h-4" /> },
                  { label: 'Experience', value: '1+ Yr', icon: <TrendingUp className="w-4 h-4" /> }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    className="card text-center hover:scale-105 transition-transform"
                  >
                    <div className="flex items-center justify-center mb-2 text-cyber-primary-400">
                      {stat.icon}
                    </div>
                    <div className="text-xl font-bold text-cyber-text-primary mb-1">{stat.value}</div>
                    <div className="text-xs text-cyber-text-tertiary">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section className="mb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-cyber-text-primary mb-3">
                Technical Skills
              </h2>
              <p className="text-cyber-text-secondary max-w-2xl mx-auto">
                GenAI technologies and AI engineering expertise
              </p>
              <div className="w-20 h-1 bg-gradient-to-r from-cyber-primary-500 via-cyber-secondary-500 to-cyber-accent-500 mx-auto mt-4 rounded-full shadow-glow-primary" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="card card-hover card-glow"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="icon-container">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-cyber-text-primary">{category.name}</h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-cyber-text-primary font-medium">{skill.name}</span>
                          <span className="text-xs text-cyber-text-tertiary">{skill.proficiency}%</span>
                        </div>
                        <div className="h-1.5 bg-cyber-bg-tertiary rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-full bg-gradient-to-r from-cyber-primary-500 to-cyber-secondary-500 rounded-full shadow-glow-primary"
                          />
                        </div>
                        <div className="text-xs text-cyber-text-tertiary mt-1">
                          {skill.experience}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="mb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-cyber-text-primary mb-3">
                Professional Experience
              </h2>
              <p className="text-cyber-text-secondary max-w-2xl mx-auto">
                My journey in GenAI engineering and AI development
              </p>
              <div className="w-20 h-1 bg-gradient-to-r from-cyber-primary-500 via-cyber-secondary-500 to-cyber-accent-500 mx-auto mt-4 rounded-full shadow-glow-primary" />
            </div>

            <div className="space-y-6">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="card card-hover card-glow"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="icon-container">
                      {exp.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-cyber-text-primary mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-cyber-primary-400 text-sm font-medium">
                        {exp.company} • {exp.period}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-cyber-text-secondary mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="badge-primary text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Education Section */}
        <section className="mb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-cyber-text-primary mb-3">
                Education
              </h2>
              <p className="text-cyber-text-secondary max-w-2xl mx-auto">
                Academic foundation in Computer Science and AI
              </p>
              <div className="w-20 h-1 bg-gradient-to-r from-cyber-primary-500 via-cyber-secondary-500 to-cyber-accent-500 mx-auto mt-4 rounded-full shadow-glow-primary" />
            </div>

            <div className="space-y-6">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="card card-hover card-glow"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className="icon-container">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-cyber-text-primary mb-1">
                        {item.degree}
                      </h3>
                      <p className="text-cyber-primary-400 text-sm mb-1 font-medium">
                        {item.school}
                      </p>
                      <p className="text-cyber-text-tertiary text-sm">
                        {item.year}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-cyber-text-secondary leading-relaxed ml-16">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* CTA Section */}
        

<section>
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
    className="card card-glow text-center p-8"
  >
    <h2 className="text-2xl md:text-3xl font-bold text-cyber-text-primary mb-4">
      Let's Build AI Solutions Together
    </h2>
    <p className="text-cyber-text-secondary mb-6 max-w-2xl mx-auto">
      I'm always interested in challenging GenAI projects and opportunities. 
      Let's discuss how I can help build your next intelligent system.
    </p>
    <div className="flex flex-wrap justify-center gap-4">
    <Link to="/contact">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="btn-primary"
  >
    Contact Me
  </motion.button>
</Link>

<Link to="/projects">
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="btn-outline"
  >
    View Projects
  </motion.button>
</Link>
    </div>
  </motion.div>
</section>      </div>
    </div>
  );
};

export default About;