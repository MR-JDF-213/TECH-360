import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe2, 
  Server, 
  ShieldCheck, 
  Zap, 
  Clock, 
  BarChart3, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin,
  CheckCircle2,
  Radio,
  MonitorPlay,
  Network
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <Globe2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight">TECH 360</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#why-us" className="hover:text-primary transition-colors">Why Us</a>
            <a href="#global" className="hover:text-primary transition-colors">Global Presence</a>
          </div>
          <Button data-testid="btn-contact-nav" className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
            Contact Us
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Global Tech Infrastructure" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase">Global Technology Services</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight mb-8">
              Precision <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Engineering.</span><br/>
              Global <span className="text-primary">Scale.</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
              We operate at the intersection of cutting-edge infrastructure and trusted partnerships. Delivering enterprise-grade IT, Telecom, and Media solutions across North America and Pakistan.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90" data-testid="hero-cta-solutions">
                Explore Solutions <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-medium border-white/10 hover:bg-white/5" data-testid="hero-cta-contact">
                Talk to an Expert
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative border-t border-white/5 bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">The Pakistan Chapter</motion.h2>
              <motion.h3 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold mb-6">Tech 360 Services (Pvt.) Ltd.</motion.h3>
              <motion.div variants={fadeInUp} className="prose prose-invert prose-lg text-muted-foreground">
                <p>
                  As the officially registered Pakistan chapter of Tech 360 USA, LLC (established October 7, 2024), we bring world-class technological infrastructure and operational excellence to a rapidly growing market.
                </p>
                <p>
                  We are a trusted partner for enterprises and startups of all sizes, committed to redefining industry standards. Our global experience allows us to deploy innovative, customized solutions with unparalleled technical support.
                </p>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 gap-8 mt-12">
                <div className="border-l-2 border-primary pl-6">
                  <h4 className="text-2xl font-bold mb-2 text-white">Mission</h4>
                  <p className="text-sm text-muted-foreground">Redefine industry standards and lead the global technology sector by providing innovative, customized solutions.</p>
                </div>
                <div className="border-l-2 border-white/20 pl-6">
                  <h4 className="text-2xl font-bold mb-2 text-white">Vision</h4>
                  <p className="text-sm text-muted-foreground">To be the undisputed global leader in innovative communication and technology solutions.</p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10" />
                <img src="/global-map.png" alt="Global Operations" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-card border border-white/10 p-8 rounded-xl shadow-2xl">
                <div className="text-5xl font-display font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Global Support Center</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">Core Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">Comprehensive Technology Solutions</h3>
            <p className="text-lg text-muted-foreground">We engineer and deploy scalable architecture tailored to the exacting demands of modern enterprise operations.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "IT Solutions",
                icon: Server,
                image: "/it-solutions.png",
                desc: "Customized solution architecture, rapid deployments, and enterprise-grade infrastructure implementation."
              },
              {
                title: "Telecom Solutions",
                icon: Radio,
                image: "/telecom.png",
                desc: "Advanced communication technologies and network engineering offering exceptional balance of price and performance."
              },
              {
                title: "Media Solutions",
                icon: MonitorPlay,
                image: "/media.png",
                desc: "Innovative digital media delivery systems and content distribution networks for modern broadcasters."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group relative rounded-2xl overflow-hidden border border-white/5 bg-card hover:border-primary/50 transition-colors duration-500"
              >
                <div className="aspect-video relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 relative z-20 -mt-10 bg-gradient-to-t from-card via-card to-transparent pt-12">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-32 relative bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">The Tech 360 Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">Why Industry Leaders Choose Us</h3>
              
              <div className="space-y-6">
                {[
                  { title: "Customer-Centric Approach", desc: "Meticulous analysis of your specific requirements to engineer the exact solution you need." },
                  { title: "Price-Performance Balance", desc: "Competitive pricing offering exceptional value, making advanced tech accessible without compromising quality." },
                  { title: "Global Expertise", desc: "Years of industry experience across the globe brought to your local operations." },
                  { title: "Uncompromising Quality", desc: "Run by technocrats deeply committed to the highest levels of operational excellence." }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-white/5 p-8 rounded-2xl flex flex-col justify-center"
              >
                <Network className="w-10 h-10 text-primary mb-6" />
                <div className="text-4xl font-display font-bold text-white mb-2">Global</div>
                <div className="text-sm text-muted-foreground">Infrastructure</div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-primary/10 border border-primary/20 p-8 rounded-2xl flex flex-col justify-center translate-y-8"
              >
                <ShieldCheck className="w-10 h-10 text-primary mb-6" />
                <div className="text-4xl font-display font-bold text-white mb-2">100%</div>
                <div className="text-sm text-primary">Secure Operations</div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-white/5 p-8 rounded-2xl flex flex-col justify-center"
              >
                <Zap className="w-10 h-10 text-primary mb-6" />
                <div className="text-4xl font-display font-bold text-white mb-2">Rapid</div>
                <div className="text-sm text-muted-foreground">Deployment</div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-card border border-white/5 p-8 rounded-2xl flex flex-col justify-center translate-y-8"
              >
                <Clock className="w-10 h-10 text-primary mb-6" />
                <div className="text-4xl font-display font-bold text-white mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Active Support</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section id="global" className="py-32 relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">Coverage</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">Operating Across Borders</h3>
            <p className="text-lg text-muted-foreground">From our headquarters in the USA to our strategic operations center in Pakistan, we deliver unified solutions across time zones.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 bg-card border border-white/5 rounded-2xl text-left"
            >
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-2xl font-bold mb-2">USA & North America</h4>
              <p className="text-muted-foreground">Tech 360 USA, LLC headquarters serving enterprise clients across the continent with cutting-edge infrastructure.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-10 bg-card border border-white/5 rounded-2xl text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/20">
                  Operations Center
                </span>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-2xl font-bold mb-2">Pakistan</h4>
              <p className="text-muted-foreground">Tech 360 Services (Pvt.) Ltd. providing rapid deployment, technical support, and regional expertise.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-32 relative bg-primary/5 border-t border-primary/10">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-card border border-white/10 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-400 to-primary" />
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-display font-bold mb-6">Ready to upgrade your infrastructure?</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Get in touch with our engineering team to discuss how Tech 360 can architect a solution tailored to your specific enterprise needs.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <span>24/7 Global Support Available</span>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <span>solutions@tech360services.com</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-background rounded-2xl p-8 border border-white/5">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Full Name</label>
                    <input type="text" className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white" placeholder="John Doe" data-testid="contact-name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Company Email</label>
                    <input type="email" className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white" placeholder="john@company.com" data-testid="contact-email" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Project Scope</label>
                    <textarea rows={4} className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-white resize-none" placeholder="Briefly describe your requirements..." data-testid="contact-message"></textarea>
                  </div>
                  <Button className="w-full h-12 text-lg font-medium bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="contact-submit">
                    Request Consultation
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                  <Globe2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-display font-bold tracking-tight">TECH 360</span>
              </div>
              <p className="text-muted-foreground max-w-sm mb-6">
                Global leader in innovative communication and technology solutions. Operating at the intersection of performance and reliability.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold text-white mb-4">Solutions</h5>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">IT Infrastructure</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Telecom Networks</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Media Systems</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Connectivity</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-white mb-4">Company</h5>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#global" className="hover:text-primary transition-colors">Global Presence</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Tech 360 Services (Pvt.) Ltd. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      
    </div>
  );
}