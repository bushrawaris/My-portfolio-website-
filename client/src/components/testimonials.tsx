import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CTO at TechFlow",
    content: "Bushra is an exceptional developer who brings both technical expertise and creative flair to every project. She transformed our outdated dashboard into a masterpiece.",
    initials: "SJ"
  },
  {
    name: "David Chen",
    role: "Product Manager",
    content: "Working with Bushra was seamless. Her ability to understand complex requirements and translate them into intuitive user interfaces is unmatched.",
    initials: "DC"
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, Artify",
    content: "Not only did she deliver on time, but she also suggested improvements that significantly boosted our user engagement. Highly recommended!",
    initials: "ER"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 bg-background relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
            Client Testimonials
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Don't just take my word for it. Here's what people say about working with me.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-card/50 backdrop-blur-xl border border-border shadow-lg relative group"
            >
              <Quote className="absolute top-8 right-8 w-8 h-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
              
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-lg mb-6 shadow-lg shadow-primary/20">
                {testimonial.initials}
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              <div>
                <h4 className="text-foreground font-bold text-lg">{testimonial.name}</h4>
                <p className="text-sm text-primary font-medium">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
