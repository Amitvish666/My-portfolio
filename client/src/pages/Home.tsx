import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link as ScrollLink } from "react-scroll";
import { 
  Github, Linkedin, Mail, ExternalLink, Code2, Database, 
  Layout, Server, Terminal, Cpu, GraduationCap, Award, Briefcase, Download
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useSubmitContact } from "@/hooks/use-contact";
import { insertContactMessageSchema } from "@shared/schema";

// --- ANIMATION VARIANTS ---
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// --- DATA ---
const skills = [
  { name: "Java", icon: <Code2 className="text-orange-500" /> },
  { name: "Spring MVC", icon: <Server className="text-green-500" /> },
  { name: "React", icon: <Layout className="text-blue-400" /> },
  { name: "JavaScript", icon: <Terminal className="text-yellow-400" /> },
  { name: "PostgreSQL", icon: <Database className="text-blue-500" /> },
  { name: "MongoDB", icon: <Database className="text-green-600" /> },
  { name: "Python", icon: <Code2 className="text-blue-300" /> },
  { name: "RESTful APIs", icon: <Server className="text-purple-500" /> },
  { name: "Git", icon: <Terminal className="text-red-500" /> },
  { name: "OOP", icon: <Cpu className="text-cyan-400" /> },
];

const projects = [
  {
    title: "Beyond Life AI",
    description: "A conversational AI platform designed to simulate intelligent, context-aware human interaction. Features conversational memory and dynamic responses.",
    tags: ["Python", "NLP", "React", "AI/ML"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80", // AI Abstract
    link: "#",
    github: "#",
  },
  {
    title: "Text-to-Image Gen AI",
    description: "Python-based AI system for generating images from text descriptions using diffusion models. Capable of creating realistic artwork from simple prompts.",
    tags: ["Python", "PyTorch", "Diffusion Models"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80", // Abstract Art
    link: "#",
    github: "#",
  },
  {
    title: "Surface AI",
    description: "Intelligent Surface-Aware Generative AI System using computer vision to detect surfaces and place objects realistically within a 3D space.",
    tags: ["Computer Vision", "3D Mapping", "Python"],
    image: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?w=800&q=80", // 3D Surface
    link: "#",
    github: "#",
  },
];

const certifications = [
  "Google Data Analytics Professional Certificate",
  "Python for Data Analysis (Coursera)",
  "MongoDB Essentials (Infosys Springboard)",
  "Operating Systems and You (Google)",
  "Technical Support Fundamentals (Google)",
  "Microsoft 365 Fundamentals",
  "Cyber job - Deloitte",
];

export default function Home() {
  const contactMutation = useSubmitContact();
  
  const form = useForm<z.infer<typeof insertContactMessageSchema>>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof insertContactMessageSchema>) => {
    contactMutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background Effects */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-white/10 text-primary text-sm font-medium mb-2">
              👋 Hello, I'm
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
              Amit <br />
              <span className="text-gradient">Vishwakarma</span>
            </h1>
            <div className="text-xl md:text-2xl text-slate-400 h-[60px]">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "Software Engineer",
                  2000,
                  "Java Expert",
                  2000,
                  "React Developer",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
            <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
              Versatile engineer with expertise in Java, Spring MVC, and modern web technologies. 
              Building scalable backend systems and seamless digital experiences.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
                <ScrollLink to="projects" smooth={true} offset={-100}>
                  View Projects
                </ScrollLink>
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white">
                <ScrollLink to="contact" smooth={true} offset={-100}>
                  Contact Me
                </ScrollLink>
              </Button>
            </div>
            
            <div className="flex gap-6 pt-8">
              <a href="https://github.com/Amitvish666" target="_blank" className="text-slate-400 hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/amit-vishwakarma-a90499262" target="_blank" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="mailto:amitvish2004@gmail.com" className="text-slate-400 hover:text-red-400 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            {/* Abstract Tech Representation */}
            <div className="relative z-10 w-full h-[500px] bg-gradient-to-tr from-slate-900 to-slate-800 rounded-2xl border border-white/5 p-6 shadow-2xl overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay" />
              <div className="relative z-20 text-center space-y-4">
                <div className="w-32 h-32 mx-auto bg-slate-950 rounded-full flex items-center justify-center border-4 border-primary shadow-xl shadow-primary/20">
                   <Code2 size={48} className="text-primary" />
                </div>
                <div className="p-4 rounded-xl bg-slate-950/80 backdrop-blur border border-white/10 max-w-xs mx-auto">
                  <p className="font-mono text-sm text-green-400">
                    &gt; git commit -m "Initial Commit"
                  </p>
                  <p className="font-mono text-sm text-blue-400 mt-2">
                    &gt; npm run dev
                  </p>
                  <p className="font-mono text-sm text-purple-400 mt-2">
                    &gt; Deploying to production... 🚀
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-xl" />
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={item} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">About Me</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>
            
            <motion.div variants={item} className="glass-card p-8 md:p-12 rounded-2xl">
              <p className="text-lg text-slate-300 leading-loose">
                I am a versatile <span className="text-primary font-semibold">Software Development Engineer</span> with hands-on experience in full-stack web development. 
                My technical foundation is built on <span className="text-white font-medium">Java, Spring MVC, PostgreSQL, and RESTful APIs</span>.
              </p>
              <p className="text-lg text-slate-300 leading-loose mt-4">
                I am proficient in building scalable backend systems, multithreaded applications, and real-time data crawlers. 
                With a strong understanding of object-oriented programming and database optimization, I strive to create efficient, 
                maintainable code that solves complex problems.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
                <div className="text-center p-4 rounded-xl bg-slate-950 border border-white/5">
                  <h3 className="text-3xl font-bold text-white mb-1">2+</h3>
                  <p className="text-sm text-slate-400">Years Coding</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-slate-950 border border-white/5">
                  <h3 className="text-3xl font-bold text-white mb-1">10+</h3>
                  <p className="text-sm text-slate-400">Projects</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-slate-950 border border-white/5">
                  <h3 className="text-3xl font-bold text-white mb-1">7+</h3>
                  <p className="text-sm text-slate-400">Certifications</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-slate-950 border border-white/5">
                  <h3 className="text-3xl font-bold text-white mb-1">24/7</h3>
                  <p className="text-sm text-slate-400">Dedication</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Technical Skills</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-slate-400">My technical toolkit and areas of expertise</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={item}
                className="group relative p-6 bg-slate-900 border border-white/5 rounded-xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="p-3 bg-slate-950 rounded-lg shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>
                  <h3 className="font-semibold text-slate-200 group-hover:text-white transition-colors">
                    {skill.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section id="experience" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Experience */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <Briefcase size={28} />
                </div>
                <h2 className="text-3xl font-bold text-white">Experience</h2>
              </div>
              
              <div className="space-y-8 pl-4 border-l-2 border-slate-800">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-slate-900" />
                  <div className="glass-card p-6 rounded-xl hover:border-primary/30 transition-colors">
                    <span className="text-sm font-mono text-primary mb-2 block">June 2025</span>
                    <h3 className="text-xl font-bold text-white">Technical & Event Coordination Member</h3>
                    <p className="text-slate-400 mb-4">RAC Nashik Airport Club</p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Supported event coordination and technical activities, developing teamwork and communication skills. 
                      Managed logistics and ensured smooth execution of club events.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                  <GraduationCap size={28} />
                </div>
                <h2 className="text-3xl font-bold text-white">Education</h2>
              </div>
              
              <div className="space-y-8 pl-4 border-l-2 border-slate-800">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-secondary border-4 border-slate-900" />
                  <div className="glass-card p-6 rounded-xl hover:border-secondary/30 transition-colors">
                    <span className="text-sm font-mono text-secondary mb-2 block">Expected June 2026</span>
                    <h3 className="text-xl font-bold text-white">B.Tech Computer Science</h3>
                    <p className="text-slate-400 mb-2">Sandip University, Nashik</p>
                    <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                      CGPA: 7.75
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Certifications Preview */}
              <div className="mt-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-orange-500/10 rounded-lg text-orange-500">
                    <Award size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Certifications</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {certifications.slice(0, 4).map((cert, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300">
                      {cert}
                    </span>
                  ))}
                  <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-500">
                    +3 more
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Featured Projects</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-slate-400">Showcasing my journey through code and innovation</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={item}>
                <Card className="bg-slate-900 border-white/10 overflow-hidden group hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                  {/* Image Container with Overlay */}
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors z-10" />
                    {/* HTML Comment for Image */}
                    {/* Project Image: {project.title} */}
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-6 flex-1">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 rounded-md bg-white/5 text-xs font-medium text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <Button variant="outline" size="sm" className="w-full border-white/10 hover:bg-white/5">
                        <Github size={16} className="mr-2" /> Code
                      </Button>
                      <Button size="sm" className="w-full bg-primary/20 text-primary hover:bg-primary hover:text-white border border-primary/20">
                        <ExternalLink size={16} className="mr-2" /> Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Get In Touch</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
              <p className="text-slate-400">Have a project in mind or just want to say hi?</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="glass-card p-6 rounded-xl flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary mt-1">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Email Me</h3>
                    <p className="text-slate-400 text-sm mb-2">I usually respond within 24 hours</p>
                    <a href="mailto:amitvish2004@gmail.com" className="text-primary hover:underline">
                      amitvish2004@gmail.com
                    </a>
                  </div>
                </div>

                <div className="glass-card p-6 rounded-xl flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-lg text-secondary mt-1">
                    <Linkedin size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">LinkedIn</h3>
                    <p className="text-slate-400 text-sm mb-2">Let's connect professionally</p>
                    <a href="https://linkedin.com/in/amit-vishwakarma-a90499262" target="_blank" className="text-primary hover:underline">
                      View Profile
                    </a>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
                  <h3 className="font-bold text-xl mb-2">Open to Opportunities</h3>
                  <p className="text-white/90 text-sm mb-4">
                    I'm currently looking for internships and junior developer roles. 
                    If you think I'd be a good fit, let's talk!
                  </p>
                  <Button variant="secondary" className="w-full bg-white text-primary hover:bg-slate-100 font-bold">
                    <Download size={18} className="mr-2" /> Download Resume
                  </Button>
                </div>
              </div>

              {/* Contact Form */}
              <div className="glass-card p-8 rounded-2xl">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-300">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} className="bg-slate-950 border-white/10 focus:border-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-300">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="your@email.com" {...field} className="bg-slate-950 border-white/10 focus:border-primary" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-300">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="How can I help you?" 
                              className="min-h-[120px] bg-slate-950 border-white/10 focus:border-primary" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg"
                      disabled={contactMutation.isPending}
                    >
                      {contactMutation.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
