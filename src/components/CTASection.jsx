// CTASection.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const CTASection = ({
  title = "Let's Build AI Solutions Together",
  description = "I'm always interested in challenging GenAI projects and opportunities.",
  primaryText = "Contact Me",
  primaryTo = "/contact",
  secondaryText = "View Projects",
  secondaryTo = "/projects",
  showSecondary = true,
  className = ""
}) => {
  return (
    <section className={`mt-16 ${className}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="card card-glow text-center p-8 relative z-20"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-cyber-text-primary mb-4">
          {title}
        </h2>
        <p className="text-cyber-text-secondary mb-6 max-w-2xl mx-auto">
          {description}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {/* Primary Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to={primaryTo}
              className="btn-primary inline-flex items-center justify-center px-6 py-3 rounded-lg cursor-pointer relative z-30"
            >
              {primaryText}
            </Link>
          </motion.div>

          {showSecondary && (
            /* Secondary Button */
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to={secondaryTo}
                className="btn-outline inline-flex items-center justify-center px-6 py-3 rounded-lg cursor-pointer relative z-30"
              >
                {secondaryText}
              </Link>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;