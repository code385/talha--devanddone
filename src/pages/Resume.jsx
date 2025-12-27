import { motion } from 'framer-motion';
import { 
  Download, ExternalLink, Award, BookOpen,
  Code, Server, Database, Briefcase, Mail,
  BrainCircuit, Network, Sparkles, Cloud
} from 'lucide-react';

import CTASection from "../components/CTASection";
const Resume = () => {
  // Professional Experience - GenAI Focused
  const experiences = [
    {
      title: 'GenAI Engineer',
      company: 'Freelance & Research Projects',
      period: '2023 - Present',
      description: 'Developed production-ready RAG systems and LLM-powered applications using LangChain and LangGraph. Focus on building accurate, reliable, and scalable GenAI solutions.',
      achievements: [
        'Built 5+ RAG pipelines with advanced retrieval strategies and re-ranking',
        'Implemented multi-agent LLM systems using LangGraph for complex workflows',
        'Deployed AI applications on AWS with Docker containerization',
        'Optimized vector search performance reducing query latency by 60%'
      ],
      technologies: ['Python', 'LangChain', 'LangGraph', 'OpenAI', 'FAISS', 'AWS', 'Docker']
    },
    {
      title: 'AI Research & Development',
      company: 'Academic & Personal Projects',
      period: '2022 - 2023',
      description: 'Focused on machine learning fundamentals, deep learning, and NLP. Experimented with transformer models and semantic search systems.',
      achievements: [
        'Implemented transformer-based models for NLP tasks',
        'Built semantic search engine using embeddings and vector databases',
        'Created data preprocessing pipelines for ML model training',
        'Published technical articles on RAG architectures and LLM agents'
      ],
      technologies: ['Python', 'PyTorch', 'Transformers', 'Pinecone', 'FastAPI']
    }
  ];

  // Education
  const education = [
    {
      degree: 'BS in Computer Science',
      institution: 'Bahauddin Zakariya University, Multan',
      period: '2022 - 2026',
      gpa: '3.19/4.0',
      description: 'Strong foundation in CS fundamentals with specialized focus on AI and Generative AI. Coursework includes data structures, algorithms, machine learning, and deep learning.',
      icon: <BookOpen className="w-5 h-5 text-cyber-primary-400" />
    }
  ];

  // Certifications
  const certifications = [
    {
      title: 'LangChain & LangGraph Mastery',
      issuer: 'Self-Study & Projects',
      date: '2024',
      description: 'Advanced knowledge of LangChain framework and LangGraph for building LLM agents and RAG systems.',
      icon: <Award className="w-5 h-5 text-cyber-primary-400" />,
      link: '#'
    },
    {
      title: 'AWS Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2023',
      description: 'Cloud deployment, containerization with Docker, and CI/CD pipelines for AI applications.',
      icon: <Award className="w-5 h-5 text-cyber-secondary-400" />,
      link: '#'
    },
    {
      title: 'Deep Learning Specialization',
      issuer: 'Online Coursework',
      date: '2023',
      description: 'Neural networks, CNNs, RNNs, and transformer architectures for AI applications.',
      icon: <Award className="w-5 h-5 text-cyber-accent-400" />,
      link: '#'
    }
  ];

  // Projects
  const projects = [
    { name: 'RAG Document QA System', description: 'Intelligent Q&A with semantic search' },
    { name: 'Multi-Agent LLM System', description: 'LangGraph-based agent workflows' },
    { name: 'AI Chatbot Platform', description: 'Production chatbot with AWS deployment' },
    { name: 'Semantic Search Engine', description: 'Vector-based search with Pinecone' }
  ];

  // Languages
  const languages = [
    { name: 'English', level: 90, proficiency: 'Professional' },
    { name: 'Urdu', level: 100, proficiency: 'Native' },
    { name: 'Punjabi', level: 100, proficiency: 'Native' }
  ];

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

  return (
    <div className="min-h-screen bg-cyber-bg-primary">
      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="badge-primary mb-8">
              Professional Resume
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-4 text-cyber-text-primary"
          >
            Talha Shahzad
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl text-cyber-text-secondary max-w-2xl mx-auto mb-8"
          >
            GenAI Engineer specializing in RAG systems, LangGraph & LangChain agents, building reliable, scalable AI applications with AWS and Docker.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-4"
          >
            <a href="/Talha_Resume.pdf" download>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
              >
                <Download className="w-5 h-5" />
                Download Resume
              </motion.button>
            </a>
            <a href="/contact">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline"
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </motion.button>
            </a>
          </motion.div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Education & Certifications */}
          <div className="lg:col-span-1 space-y-6">
            {/* Education */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="card card-glow"
            >
              <h2 className="text-2xl font-bold mb-6 text-cyber-text-primary">Education</h2>
              
              {education.map((edu, index) => (
                <div key={index} className="mb-6 last:mb-0">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="icon-container">
                      {edu.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-cyber-text-primary">{edu.degree}</h3>
                      <p className="text-sm text-cyber-text-secondary">{edu.institution}</p>
                      <p className="text-sm text-cyber-primary-400">{edu.period}</p>
                      {edu.gpa && (
                        <p className="text-sm text-cyber-text-tertiary mt-1">GPA: {edu.gpa}</p>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-cyber-text-secondary leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="card card-glow"
            >
              <h2 className="text-2xl font-bold mb-6 text-cyber-text-primary">Certifications</h2>
              
              {certifications.map((cert, index) => (
                <div key={index} className="mb-6 last:mb-0">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="p-2 bg-cyber-bg-tertiary rounded-lg">
                      {cert.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-cyber-text-primary text-sm">{cert.title}</h3>
                      <p className="text-xs text-cyber-text-secondary">{cert.issuer}</p>
                      <p className="text-xs text-cyber-primary-400">{cert.date}</p>
                    </div>
                  </div>
                  <p className="text-xs text-cyber-text-secondary leading-relaxed mb-2">{cert.description}</p>
                  <a
                    href={cert.link}
                    className="text-xs text-cyber-primary-400 hover:text-cyber-primary-300 flex items-center gap-1 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    View Credential
                  </a>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Experience */}
          <div className="lg:col-span-2 space-y-6">
            {/* Experience */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="card card-glow"
            >
              <h2 className="text-2xl font-bold mb-6 text-cyber-text-primary">Professional Experience</h2>
              
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="relative pl-6 pb-6 last:pb-0 border-l-2 border-cyber-primary-500/30 last:border-l-0"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-[-9px] top-0 w-4 h-4 bg-cyber-primary-500 rounded-full border-4 border-cyber-bg-primary shadow-glow-primary"></div>
                    
                    {/* Content */}
                    <div className="p-6 glass border-cyber-border-default rounded-xl hover:border-cyber-primary-500/50 transition-all">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-cyber-text-primary">{exp.title}</h3>
                          <p className="text-sm text-cyber-text-secondary">{exp.company}</p>
                        </div>
                        <span className="text-sm text-cyber-primary-400 font-medium">{exp.period}</span>
                      </div>
                      
                      <p className="text-sm text-cyber-text-secondary mb-4 leading-relaxed">{exp.description}</p>
                      
                      {/* Achievements */}
                      <div className="mb-4">
                        <h4 className="text-xs font-semibold text-cyber-text-tertiary mb-2 uppercase tracking-wider">
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, aIndex) => (
                            <li key={aIndex} className="flex text-sm">
                              <span className="text-cyber-primary-400 mr-2">•</span>
                              <span className="text-cyber-text-secondary">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Technologies */}
                      <div>
                        <h4 className="text-xs font-semibold text-cyber-text-tertiary mb-2 uppercase tracking-wider">
                          Technologies Used
                        </h4>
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
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Additional Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Projects */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="card card-hover"
              >
                <h3 className="text-xl font-bold mb-4 text-cyber-text-primary flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-cyber-primary-400" />
                  Featured Projects
                </h3>
                <ul className="space-y-3">
                  {projects.map((project, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-cyber-primary-400 mr-2 mt-1">•</span>
                      <div>
                        <h4 className="font-medium text-cyber-text-primary text-sm">{project.name}</h4>
                        <p className="text-xs text-cyber-text-tertiary">{project.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  href="/projects"
                  className="inline-flex items-center text-sm text-cyber-primary-400 hover:text-cyber-primary-300 mt-4 transition-colors"
                >
                  View all projects
                  <ExternalLink className="ml-1 w-4 h-4" />
                </a>
              </motion.div>

              {/* Languages */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="card card-hover"
              >
                <h3 className="text-xl font-bold mb-4 text-cyber-text-primary">Languages</h3>
                <div className="space-y-4">
                  {languages.map((lang, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-cyber-text-primary">{lang.name}</span>
                        <span className="text-cyber-text-tertiary">{lang.proficiency}</span>
                      </div>
                      <div className="w-full bg-cyber-bg-tertiary rounded-full h-1.5">
                        <motion.div
                          className="bg-gradient-to-r from-cyber-primary-500 to-cyber-secondary-500 h-1.5 rounded-full shadow-glow-primary"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
       

<CTASection
  title="Ready to Build AI Solutions?"
  description="I'm always open to discussing GenAI projects, RAG implementations, and LLM agent architectures. Let's create something intelligent together."
  primaryText="Get in Touch"
  primaryTo="/contact"
  secondaryText="View Projects"
  secondaryTo="/projects"
/>

      </div>
    </div>
  );
};

export default Resume;