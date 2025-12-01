import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Terminal, Database, CheckCircle2, Clock, Code, Briefcase } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Clock className="w-5 h-5 text-primary" />, label: "Experience", value: "2+ Years" },
    { icon: <Code className="w-5 h-5 text-blue-400" />, label: "Projects", value: "20+ Built" },
    { icon: <Briefcase className="w-5 h-5 text-purple-400" />, label: "Clients", value: "10+ Happy" },
  ];

  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
       {/* Subtle Background Mesh */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-16"
        >
          {/* Content */}
          <div className="relative max-w-4xl mx-auto text-center">
             {/* Subtle background card for text */}
            <div className="relative p-8 md:p-10 rounded-3xl bg-card/50 backdrop-blur-md border border-border shadow-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
                Beyond the code.
              </h2>
              <div className="space-y-6 text-muted-foreground leading-loose text-lg text-left">
                <p className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <span>
                    My journey started with a curiosity about how things work on the web, which quickly evolved into a passion for building them. I don't just write code; I solve problems.
                  </span>
                </p>
                <p className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <span>
                    As a Full-Stack Developer, I bridge the gap between functional backend logic and beautiful frontend design. I thrive in environments that challenge me to learn continuously, whether it's mastering a new framework or optimizing database queries.
                  </span>
                </p>
                
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className="flex justify-center mb-2">{stat.icon}</div>
                      <div className="font-bold text-foreground text-lg">{stat.value}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid - All 4 in one row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full beyond-the-code-container">
            <Card 
              icon={<Terminal className="w-8 h-8 text-primary" />}
              title="Backend"
              desc="Scalable architectures & APIs"
              delay={0.1}
            />
            <Card 
              icon={<Database className="w-8 h-8 text-purple-400" />}
              title="Database"
              desc="Optimized schemas & queries"
              delay={0.2}
            />
            <Card 
              icon={<Code2 className="w-8 h-8 text-blue-400" />}
              title="Frontend"
              desc="Pixel-perfect, responsive UIs"
              delay={0.3}
            />
            <Card 
              icon={<Palette className="w-8 h-8 text-pink-400" />}
              title="Design"
              desc="User-centric interaction flow"
              delay={0.4}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Card = ({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(124, 58, 237, 0.2)", borderColor: "rgba(124, 58, 237, 0.3)" }}
    className="p-8 rounded-3xl bg-card/50 backdrop-blur-xl border border-border transition-all duration-300 group h-full flex flex-col justify-center"
  >
    <div className="mb-6 p-4 rounded-2xl bg-accent w-fit group-hover:bg-accent/80 transition-colors shadow-inner border border-border">{icon}</div>
    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
  </motion.div>
);

export default About;
