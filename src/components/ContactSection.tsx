import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Check, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_ce591nt';
const EMAILJS_TEMPLATE_ID = 'template_u0nk8zd';
const EMAILJS_PUBLIC_KEY = 'Mm7tjzUvNBgOw5GxO';

export function ContactSection() {
  const { toast } = useToast();
  const sectionRef = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.from_name || !formData.from_email || !formData.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );

      if (result.status === 200) {
        setShowSuccess(true);
        setFormData({ from_name: '', from_email: '', subject: '', message: '' });
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast({
        title: "Failed to send",
        description: "Please try emailing directly at ritikraj.contact@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 lg:py-40 relative" ref={sectionRef}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
              Contact
            </span>
            <h2 className="font-heading text-display-sm lg:text-display leading-none">
              Let's work
              <br />
              <span className="text-muted-foreground">together.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left - Contact Info */}
            <motion.div
              className="space-y-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm currently seeking Associate Software Engineer positions and open to 
                interesting projects. Whether you have a question, an opportunity, or 
                just want to say hello — I'd love to hear from you.
              </p>

              <div className="space-y-6">
                <a
                  href="mailto:ritikraj.contact@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                    <p className="text-foreground font-medium group-hover:text-muted-foreground transition-colors">
                      ritikraj.contact@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Location</p>
                    <p className="text-foreground font-medium">Guwahati, India</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-8 border-t border-border">
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
                  Find me on
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/RitikRaj108"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors group"
                  >
                    GitHub
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                  <span className="text-border">•</span>
                  <a
                    href="https://linkedin.com/in/ritikraj108"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors group"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right - Contact Form */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Success Overlay */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    className="absolute inset-0 z-10 flex items-center justify-center bg-background/95 backdrop-blur-sm rounded-3xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="text-center space-y-4">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-foreground flex items-center justify-center mx-auto"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", duration: 0.5 }}
                      >
                        <Check className="w-8 h-8 text-background" />
                      </motion.div>
                      <h3 className="font-heading text-2xl font-bold">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        I'll get back to you within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowSuccess(false)}
                      >
                        Send Another
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6 p-8 lg:p-10 rounded-3xl border border-border bg-card/30"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="from_name" className="text-xs tracking-wider uppercase text-muted-foreground">
                      Name *
                    </label>
                    <Input
                      id="from_name"
                      name="from_name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                      className="bg-transparent border-border focus:border-foreground h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="from_email" className="text-xs tracking-wider uppercase text-muted-foreground">
                      Email *
                    </label>
                    <Input
                      id="from_email"
                      name="from_email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.from_email}
                      onChange={handleChange}
                      required
                      className="bg-transparent border-border focus:border-foreground h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs tracking-wider uppercase text-muted-foreground">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Job Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    className="bg-transparent border-border focus:border-foreground h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs tracking-wider uppercase text-muted-foreground">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-transparent border-border focus:border-foreground resize-none rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  variant="premium"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
