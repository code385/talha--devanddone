import { motion } from 'framer-motion';
import { Code, Server, Cloud, Wrench, Award, Zap, BrainCircuit, Network, Sparkles, Database } from 'lucide-react';
import CTASection from "../components/CTASection";
const Skills = () => {
  const skillCategories = [
    {
      title: 'GenAI & LLM Technologies',
      icon: <BrainCircuit className="w-6 h-6 text-cyber-primary-400" />,
      color: 'from-cyber-primary-500/20 to-cyber-primary-500/5',
      skills: [
        { name: 'LangChain Framework', level: 92 },
        { name: 'LangGraph (Agent Workflows)', level: 90 },
        { name: 'OpenAI & LLM APIs', level: 88 },
        { name: 'Prompt Engineering', level: 91 },
        { name: 'RAG Pipelines', level: 92 }
      ]
    },
    {
      title: 'AI/ML Fundamentals',
      icon: <Sparkles className="w-6 h-6 text-cyber-secondary-400" />,
      color: 'from-cyber-secondary-500/20 to-cyber-secondary-500/5',
      skills: [
        { name: 'Machine Learning', level: 90 },
        { name: 'Deep Learning', level: 85 },
        { name: 'NLP & Transformers', level: 87 },
        { name: 'PyTorch', level: 83 },
        { name: 'Hugging Face', level: 85 }
      ]
    },
    {
      title: 'Vector Databases & Search',
      icon: <Database className="w-6 h-6 text-cyber-accent-400" />,
      color: 'from-cyber-accent-500/20 to-cyber-accent-500/5',
      skills: [
        { name: 'FAISS', level: 88 },
        { name: 'Pinecone', level: 88 },
        { name: 'Semantic Search', level: 90 },
        { name: 'Embeddings', level: 89 },
        { name: 'ChromaDB', level: 82 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud className="w-6 h-6 text-cyber-primary-400" />,
      color: 'from-cyber-primary-500/20 to-cyber-primary-500/5',
      skills: [
        { name: 'AWS Deployment', level: 80 },
        { name: 'Docker', level: 85 },
        { name: 'CI/CD Pipelines', level: 78 },
        { name: 'Git & GitHub', level: 85 },
        { name: 'Linux', level: 80 }
      ]
    },
    {
      title: 'Programming & APIs',
      icon: <Code className="w-6 h-6 text-cyber-secondary-400" />,
      color: 'from-cyber-secondary-500/20 to-cyber-secondary-500/5',
      skills: [
        { name: 'Python', level: 93 },
        { name: 'FastAPI', level: 85 },
        { name: 'REST APIs', level: 87 },
        { name: 'Async Programming', level: 82 },
        { name: 'Data Structures & Algorithms', level: 88 }
      ]
    },
    {
      title: 'Tools & Frameworks',
      icon: <Wrench className="w-6 h-6 text-cyber-accent-400" />,
      color: 'from-cyber-accent-500/20 to-cyber-accent-500/5',
      skills: [
        { name: 'Streamlit', level: 88 },
        { name: 'Jupyter Notebooks', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 85 },
        { name: 'WandB (Experiment Tracking)', level: 80 }
      ]
    }
  ];

  const highlights = [
    {
      icon: <Award className="w-6 h-6 text-cyber-primary-400" />,
      title: '1+ Year',
      subtitle: 'GenAI Experience'
    },
    {
      icon: <Zap className="w-6 h-6 text-cyber-secondary-400" />,
      title: '10+ Projects',
      subtitle: 'AI Systems Built'
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-cyber-accent-400" />,
      title: '15+ Technologies',
      subtitle: 'AI/ML Stack'
    }
  ];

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
    <div className="min-h-screen bg-cyber-bg-primary py-20 px-4 cyber-grid">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-8">
            Technical Expertise
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-cyber-text-primary mb-4">
            GenAI Skills & Technologies
          </h1>
          <p className="text-xl text-cyber-text-secondary max-w-2xl mx-auto">
            Comprehensive expertise in Generative AI, RAG systems, LLM agents, and production-grade AI application development
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-primary-500 via-cyber-secondary-500 to-cyber-accent-500 mx-auto mt-6 rounded-full shadow-glow-primary" />
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
              className="card card-hover text-center"
            >
              <div className="icon-container mb-4 mx-auto">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-cyber-text-primary mb-1">{item.title}</h3>
              <p className="text-cyber-text-tertiary text-sm">{item.subtitle}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="card card-hover card-glow"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 bg-gradient-to-br ${category.color} rounded-xl border border-cyber-border-default`}>
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold text-cyber-text-primary">{category.title}</h2>
              </div>
              
              {/* Skills List */}
              <div className="space-y-5">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-cyber-text-primary font-medium">{skill.name}</span>
                      <span className="text-sm text-cyber-text-tertiary font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-cyber-bg-tertiary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-cyber-primary-500 to-cyber-secondary-500 rounded-full shadow-glow-primary"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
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

export default Skills;