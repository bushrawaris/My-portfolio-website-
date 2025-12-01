import { motion } from 'framer-motion';
import { Code, Database, Server, Layout } from 'lucide-react';

const skills = {
  Frontend: {
    icon: <Layout className="w-5 h-5" />,
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion", "Redux"]
  },
  Backend: {
    icon: <Server className="w-5 h-5" />,
    items: ["Node.js", "Express", "Python", "GraphQL", "REST APIs"]
  },
  Databases: {
    icon: <Database className="w-5 h-5" />,
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"]
  },
  Tools: {
    icon: <Code className="w-5 h-5" />,
    items: ["Git", "Docker", "AWS", "Figma", "Jest", "CI/CD"]
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-black/20">
       <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
       <div className="absolute right-0 bottom-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Technical Arsenal</h2>
          <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
            A curated stack of technologies I use to build robust, scalable, and beautiful applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, { icon, items }], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="flex flex-col h-full p-8 rounded-3xl bg-card/50 backdrop-blur-xl border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  {icon}
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {category}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3 content-start flex-1">
                {items.map((skill, i) => (
                  <motion.span 
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + (i * 0.05) }}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 rounded-full bg-accent border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-accent/80 transition-all cursor-default shadow-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
