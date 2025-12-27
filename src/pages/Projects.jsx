import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, Github, Code, 
  Smartphone, Sparkles, BrainCircuit
} from 'lucide-react';
import CTASection from "../components/CTASection";

const ProjectCard = ({ project }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-96 w-full cursor-pointer group"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of card */}
        <div 
          className="absolute w-full h-full card card-hover overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                e.target.src = `https://placehold.co/600x400/1E293B/3B82F6?text=${project.title.replace(/\s+/g, '+')}`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg-primary via-cyber-bg-primary/50 to-transparent" />
            <div className="absolute top-4 right-4">
              <span className="badge-primary shadow-glow-primary">
                {project.category}
              </span>
            </div>
          </div>
          
          <div className="p-6 flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-cyber-text-primary">{project.title}</h3>
            <p className="text-cyber-text-secondary text-sm mb-4 line-clamp-3">{project.description}</p>
            
            <div className="mt-auto pt-4 border-t border-cyber-border-default">
              <div className="flex items-center gap-2">
                {project.technologies.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-cyber-bg-tertiary text-cyber-text-secondary text-xs rounded-md font-medium"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="text-xs text-cyber-text-tertiary font-medium">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div 
          className="absolute w-full h-full card p-6 flex flex-col"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <h3 className="text-xl font-bold mb-3 text-cyber-text-primary">{project.title}</h3>
          <p className="text-cyber-text-secondary text-sm mb-6 flex-grow overflow-y-auto">{project.description}</p>
          
          <div className="mb-6">
            <h4 className="text-xs font-semibold text-cyber-text-tertiary mb-3 uppercase tracking-wider">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="badge-primary text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex gap-3">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1"
            >
              <ExternalLink className="w-4 h-4" />
              View Project Detail
            </a>

            {project.githubLink && project.githubLink !== '#' && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1"
              >
                <Github className="w-4 h-4" />
                Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'RAG-Powered Document QA System',
      description: 'Built an intelligent document question-answering system using LangChain and FAISS. Implements advanced retrieval strategies with semantic chunking and re-ranking for accurate responses.',
      image: '/todoapp.png',
      technologies: ['Python', 'LangChain', 'FAISS', 'OpenAI', 'Streamlit'],
      category: 'GenAI',
      liveLink: 'https://github.com/TalhaShahzad-321',
      githubLink: 'https://github.com/TalhaShahzad-321',
    },
    {
      id: 2,
      title: 'Multi-Agent LLM System',
      description: 'Developed a LangGraph-based multi-agent system with specialized agents for research, analysis, and content generation. Features dynamic routing and state management.',
      image: '/d.jpeg',
      technologies: ['LangGraph', 'Python', 'OpenAI', 'Agent Workflows'],
      category: 'GenAI',
      liveLink: 'https://github.com/TalhaShahzad-321',
      githubLink: 'https://github.com/TalhaShahzad-321',
    },
    {
      id: 3,
      title: 'AI-Powered Chatbot Platform',
      description: 'Production-ready chatbot with contextual memory, personality customization, and conversation history. Deployed on AWS with Docker containerization.',
      image: '/str.png',
      technologies: ['Python', 'LangChain', 'Docker', 'AWS', 'Redis'],
      category: 'GenAI',
      liveLink: 'https://github.com/TalhaShahzad-321',
      githubLink: 'https://github.com/TalhaShahzad-321',
    },
    {
      id: 4,
      title: 'Semantic Search Engine',
      description: 'Built a vector-based search system using embeddings and Pinecone. Implements hybrid search combining keyword and semantic matching for optimal results.',
      image: '/pro.png',
      technologies: ['Python', 'Pinecone', 'OpenAI Embeddings', 'FastAPI'],
      category: 'GenAI',
      liveLink: 'https://github.com/TalhaShahzad-321',
      githubLink: 'https://github.com/TalhaShahzad-321',
    },
    {
      id: 5,
      title: 'LLM Fine-tuning Pipeline',
      description: 'Created an end-to-end pipeline for fine-tuning LLMs on custom datasets. Includes data preprocessing, training monitoring, and model evaluation.',
      image: '/smart.jpg',
      technologies: ['Python', 'Hugging Face', 'PyTorch', 'WandB'],
      category: 'ML',
      liveLink: 'https://github.com/TalhaShahzad-321',
      githubLink: 'https://github.com/TalhaShahzad-321',
    },
    {
      id: 6,
      title: 'AI Content Generator',
      description: 'Web application for generating blog posts, social media content, and marketing copy using LLMs. Features template customization and tone adjustment.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
      technologies: ['React', 'Python', 'LangChain', 'MongoDB'],
      category: 'Web App',
      liveLink: 'https://github.com/TalhaShahzad-321',
      githubLink: 'https://github.com/TalhaShahzad-321',
    }
  ];

  const filters = [
    { name: 'All', icon: <Code className="w-4 h-4" /> },
    { name: 'GenAI', icon: <BrainCircuit className="w-4 h-4" /> },
    { name: 'ML', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'Web App', icon: <Smartphone className="w-4 h-4" /> }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="min-h-screen bg-cyber-bg-primary py-20 px-4 cyber-grid">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-8">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cyber-text-primary">
            GenAI Projects
          </h2>
          <p className="text-cyber-text-secondary max-w-2xl mx-auto text-lg">
            Production-ready AI systems showcasing RAG pipelines, LLM agents, and intelligent applications
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-primary-500 via-cyber-secondary-500 to-cyber-accent-500 mx-auto mt-6 rounded-full shadow-glow-primary" />
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filters.map(filter => (
            <button
              key={filter.name}
              onClick={() => setActiveFilter(filter.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === filter.name
                  ? 'btn-primary'
                  : 'glass border-cyber-border-default text-cyber-text-secondary hover:border-cyber-primary-500/50'
              }`}
            >
              {filter.icon}
              {filter.name}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.id}
                variants={cardItem}
                layout
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-cyber-text-secondary mb-4">No projects found in this category</div>
            <button 
              onClick={() => setActiveFilter('All')}
              className="btn-primary"
            >
              View All Projects
            </button>
          </motion.div>
        )}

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
    </section>
  );
};

export default Projects;
