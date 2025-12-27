import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, MapPin, Phone, Send, Check, X,
  Linkedin, Github, MessageSquare, Clock,
  Globe, Briefcase, ExternalLink, BrainCircuit
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.'
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: 'shahzadtalha843@gmail.com',
      href: 'mailto:shahzadtalha843@gmail.com'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Phone',
      value: '+92 303 6037675',
      href: 'tel:+923036037675'
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: 'Multan, Punjab, Pakistan',
      href: null
    }
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      href: 'https://github.com/TalhaShahzad-321',
      color: 'hover:border-cyber-primary-500/50 hover:bg-cyber-primary-500/10'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      href: '#',
      color: 'hover:border-cyber-secondary-500/50 hover:bg-cyber-secondary-500/10'
    },
    {
      name: 'WhatsApp',
      icon: <MessageSquare className="w-5 h-5" />,
      href: 'https://wa.me/923036037675',
      color: 'hover:border-cyber-accent-500/50 hover:bg-cyber-accent-500/10'
    }
  ];

  const availability = [
    {
      icon: <Clock className="w-5 h-5 text-cyber-primary-400" />,
      label: 'Response Time',
      value: 'Within 24 hours'
    },
    {
      icon: <Briefcase className="w-5 h-5 text-cyber-secondary-400" />,
      label: 'Current Status',
      value: 'Available for GenAI roles'
    },
    {
      icon: <Globe className="w-5 h-5 text-cyber-accent-400" />,
      label: 'Work Preference',
      value: 'Remote or Hybrid'
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-cyber-bg-primary py-20 px-4 cyber-grid">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-8">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-cyber-text-primary mb-4">
            Let's Build AI Solutions
          </h1>
          <p className="text-xl text-cyber-text-secondary max-w-2xl mx-auto">
            Have a GenAI project in mind or want to discuss RAG systems? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column - Contact Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="card card-glow">
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-container">
                  <Send className="w-5 h-5 text-cyber-primary-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-cyber-text-primary">Send a Message</h2>
                  <p className="text-sm text-cyber-text-tertiary">Fill out the form below</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-cyber-text-primary mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass border-cyber-border-default text-cyber-text-primary rounded-lg focus:ring-2 focus:ring-cyber-primary-500 focus:border-transparent transition-all placeholder-cyber-text-tertiary"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-cyber-text-primary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 glass border-cyber-border-default text-cyber-text-primary rounded-lg focus:ring-2 focus:ring-cyber-primary-500 focus:border-transparent transition-all placeholder-cyber-text-tertiary"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-cyber-text-primary mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 glass border-cyber-border-default text-cyber-text-primary rounded-lg focus:ring-2 focus:ring-cyber-primary-500 focus:border-transparent transition-all placeholder-cyber-text-tertiary resize-none"
                    placeholder="Tell me about your GenAI project..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                <AnimatePresence>
                  {status && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`rounded-lg p-4 ${
                        status.type === 'success' 
                          ? 'bg-cyber-primary-500/10 text-cyber-primary-400 border border-cyber-primary-500/30' 
                          : 'bg-red-500/10 text-red-400 border border-red-500/30'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {status.type === 'success' ? (
                          <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        )}
                        <p className="text-sm">{status.message}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>

          {/* Right Column - Contact Info */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Information */}
            <div className="card card-hover">
              <h3 className="text-lg font-semibold text-cyber-text-primary mb-4">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="flex items-start gap-3 p-3 glass border-cyber-border-default rounded-lg hover:border-cyber-primary-500/50 transition-all group"
                      >
                        <div className="p-2 bg-cyber-primary-500/10 rounded-lg text-cyber-primary-400 group-hover:bg-cyber-primary-500/20 transition-colors">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm text-cyber-text-tertiary">{item.label}</p>
                          <p className="text-sm text-cyber-text-primary break-words">{item.value}</p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-3 p-3 glass border-cyber-border-default rounded-lg">
                        <div className="p-2 bg-cyber-accent-500/10 rounded-lg text-cyber-accent-400">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-sm text-cyber-text-tertiary">{item.label}</p>
                          <p className="text-sm text-cyber-text-primary">{item.value}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="card card-hover">
              <h3 className="text-lg font-semibold text-cyber-text-primary mb-4">Connect With Me</h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 glass border-cyber-border-default rounded-lg transition-all ${social.color}`}
                  >
                    {social.icon}
                    <span className="text-sm text-cyber-text-primary">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="card card-hover">
              <h3 className="text-lg font-semibold text-cyber-text-primary mb-4">Availability</h3>
              <div className="space-y-3">
                {availability.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="p-2 bg-cyber-bg-tertiary rounded-lg">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cyber-text-primary">{item.label}</p>
                      <p className="text-sm text-cyber-text-tertiary">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="card card-glow">
              <h3 className="text-lg font-semibold text-cyber-text-primary mb-4 flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-cyber-primary-400" />
                Quick Links
              </h3>
              <div className="space-y-2">
                <a
                  href="/resume"
                  className="flex items-center justify-between p-3 glass border-cyber-border-default rounded-lg hover:border-cyber-primary-500/50 transition-all group"
                >
                  <span className="text-sm text-cyber-text-primary">View Resume</span>
                  <ExternalLink className="w-4 h-4 text-cyber-text-tertiary group-hover:text-cyber-primary-400 transition-colors" />
                </a>
                <a
                  href="/projects"
                  className="flex items-center justify-between p-3 glass border-cyber-border-default rounded-lg hover:border-cyber-primary-500/50 transition-all group"
                >
                  <span className="text-sm text-cyber-text-primary">Browse AI Projects</span>
                  <ExternalLink className="w-4 h-4 text-cyber-text-tertiary group-hover:text-cyber-primary-400 transition-colors" />
                </a>
                <a
                  href="https://github.com/TalhaShahzad-321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 glass border-cyber-border-default rounded-lg hover:border-cyber-primary-500/50 transition-all group"
                >
                  <span className="text-sm text-cyber-text-primary">GitHub Profile</span>
                  <ExternalLink className="w-4 h-4 text-cyber-text-tertiary group-hover:text-cyber-primary-400 transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
{/* Bottom CTA */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.6 }}
  className="mt-12 card card-glow text-center p-8 relative z-10"
>
  <h3 className="text-2xl font-bold text-cyber-text-primary mb-3">
    Prefer Direct Contact?
  </h3>
  <p className="text-cyber-text-secondary mb-6">
    Feel free to reach out via email or phone for immediate assistance.
  </p>
  <div className="flex flex-wrap justify-center gap-4">
    {/* Email Button */}
    <motion.a
      href="mailto:shahzadtalha843@gmail.com"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyber-primary-500 to-cyber-primary-600 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyber-primary-500/30 transition-all duration-300 cursor-pointer z-20"
    >
      <Mail className="w-5 h-5" />
      <span>Email Me</span>
    </motion.a>
    
    {/* WhatsApp Button */}
    <motion.a
      href="https://wa.me/923036037675"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent border border-cyber-primary-500 text-cyber-primary-400 font-medium rounded-lg hover:bg-cyber-primary-500/10 transition-all duration-300 cursor-pointer z-20"
    >
      <MessageSquare className="w-5 h-5" />
      <span>WhatsApp</span>
    </motion.a>
  </div>
</motion.div>
      </div>
    </div>
  );
};

export default Contact;