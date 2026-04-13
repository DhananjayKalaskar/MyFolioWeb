import { motion } from "framer-motion";

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      className="project-card"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3>{project.name}</h3>
      <p>{project.description}</p>

      <p><strong>Technologies:</strong> {project.technologies.join(", ")}</p>
      <p><strong>Platform:</strong> {project.platform}</p>
      <p><strong>Role:</strong> {project.role}</p>

      {project.link && <a href={project.link}>View Project</a>}
    </motion.div>
  );
};

export default ProjectCard;