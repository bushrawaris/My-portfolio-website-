import { motion } from 'framer-motion';
import heroBg from '@assets/generated_images/abstract_dark_tech_background_with_subtle_gradients.png';
import profileImg from '@assets/generated_images/professional_portrait_of_a_female_developer_with_soft_purple_lighting.png';
import { Button } from '@/components/ui/button';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Parallax-like overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        
        {/* Soft Mesh Gradients */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 dark:bg-white/5 border border-primary/30 dark:border-white/10 text-sm font-medium text-primary mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(124,58,237,0.1)]">
                Available for freelance & full-time
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-[80px] font-extrabold font-display tracking-tighter leading-[1.1] mb-8 text-foreground"
            >
              I craft digital
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-400 drop-shadow-sm">
                experiences with purpose.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed mx-auto md:mx-0"
            >
              Hi, I'm <strong className="text-foreground">Bushra Waris</strong>. A Full-Stack Developer blending technical expertise with creative design to build scalable, user-centric web applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6"
            >
              <Button size="lg" className="h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-white text-lg font-medium shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all hover:scale-105 group">
                View My Work 
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-border bg-accent hover:bg-accent/80 text-foreground text-lg font-medium backdrop-blur-sm transition-all hover:scale-105">
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-16 flex items-center justify-center md:justify-start gap-8 text-muted-foreground"
            >
              <a 
                href="https://github.com/bushrawaris" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-foreground transition-colors transform hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]"
              >
                <Github className="w-7 h-7" />
              </a>
              <a href="#" className="hover:text-foreground transition-colors transform hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]"><Linkedin className="w-7 h-7" /></a>
              <a href="#" className="hover:text-foreground transition-colors transform hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]"><Twitter className="w-7 h-7" /></a>
            </motion.div>
          </div>

          {/* Profile Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex-1 flex justify-center md:justify-end relative order-1 md:order-2 mb-8 md:mb-0"
          >
            <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] group">
              {/* Soft Gradient Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/40 to-purple-600/40 rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition duration-700 animate-pulse-slow"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-500 rounded-full blur-md opacity-40 group-hover:opacity-70 transition duration-500"></div>
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-primary/20 dark:border-white/20 bg-muted/50 dark:bg-black/50 shadow-2xl ring-4 ring-primary/5 dark:ring-white/5 backdrop-blur-sm">
                <img 
                  src={profileImg} 
                  alt="Bushra Waris" 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
