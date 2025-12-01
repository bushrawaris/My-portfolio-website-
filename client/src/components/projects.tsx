import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import ecomImg from '@assets/generated_images/dark_mode_e-commerce_dashboard_analytics_ui.png';
import taskImg from '@assets/generated_images/futuristic_ai_task_management_interface.png';
import socialImg from '@assets/generated_images/social_networking_app_mobile_interface.png';

const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    category: "Full-Stack",
    description: "A comprehensive analytics dashboard for online retailers featuring real-time data visualization, inventory management, and sales reporting.",
    tags: ["React", "TypeScript", "D3.js", "Node.js"],
    links: { demo: "#", github: "#" },
    image: ecomImg,
    color: "from-blue-600/20 to-purple-600/20",
    border: "group-hover:border-blue-500/30"
  },
  {
    id: 2,
    title: "Task Master AI",
    category: "AI",
    description: "Intelligent project management tool that uses AI to predict task duration and suggest optimal team allocation based on historical data.",
    tags: ["Next.js", "OpenAI API", "Tailwind", "Prisma"],
    links: { demo: "#", github: "#" },
    image: taskImg,
    color: "from-emerald-600/20 to-teal-600/20",
    border: "group-hover:border-emerald-500/30"
  },
  {
    id: 3,
    title: "Social Connect",
    category: "React",
    description: "A modern social networking platform focused on professional communities with real-time messaging and event organization features.",
    tags: ["React", "Socket.io", "PostgreSQL", "Redis"],
    links: { demo: "#", github: "#" },
    image: socialImg,
    color: "from-orange-600/20 to-red-600/20",
    border: "group-hover:border-orange-500/30"
  }
];

const categories = ["All", "React", "Full-Stack", "AI", "UI"];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory || p.tags.some(t => t.includes(activeCategory)));

  return (
    <section id="projects" className="py-32 relative">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-primary/5 blur-[200px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed mb-10">
            A selection of projects that showcase my passion for building robust, user-focused applications.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeCategory === category
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                    : 'bg-accent text-muted-foreground border-border hover:bg-accent/80 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 gap-16">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={`group relative rounded-[2rem] overflow-hidden border border-border bg-card/50 backdrop-blur-2xl shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 ${project.border}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
                
                <div className="relative z-10 flex flex-col lg:flex-row h-full">
                  {/* Project Image */}
                  <div className="lg:w-1/2 overflow-hidden">
                    <div className="h-64 lg:h-full w-full relative group-hover:scale-105 transition-transform duration-700">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent lg:bg-gradient-to-r" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="flex gap-3 flex-wrap">
                        {project.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="bg-accent text-foreground hover:bg-accent/80 backdrop-blur-md border border-border px-4 py-1.5 text-sm font-medium rounded-full transition-colors">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div>
                         <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 group-hover:text-primary transition-all">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-lg leading-relaxed group-hover:text-foreground transition-colors">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6 mt-8 pt-8 border-t border-border">
                      <a 
                        href={project.links.github}
                        className="p-3 rounded-full bg-accent hover:bg-accent/80 text-foreground transition-all border border-border hover:scale-110 hover:border-primary/30 backdrop-blur-md shadow-lg flex items-center gap-2 px-6"
                        aria-label="View Source Code"
                      >
                        <Github className="w-5 h-5" />
                        <span className="font-medium">Code</span>
                      </a>
                      <a 
                        href={project.links.demo}
                        className="flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-all hover:scale-105 font-bold shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
