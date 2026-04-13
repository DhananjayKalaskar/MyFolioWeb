import { motion } from "framer-motion";

const Home = () => {
  return (
    <section id="home" className="section home">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hello, I'm Dhananjay 👋
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Software Developer with 4.5 years of experience.
        From .NET → Unity → now transitioning into AWS & DevOps.
      </motion.p>
    </section>
  );
};

export default Home;