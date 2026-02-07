import { Navigation } from "@/components/Navigation";
import { StaffCard } from "@/components/StaffCard";
import { PartnerCard } from "@/components/PartnerCard";
import { useStaff } from "@/hooks/use-staff";
import { usePartners } from "@/hooks/use-partners";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  MessageCircle, 
  Users, 
  MessageSquare, 
  Gamepad2, 
  Sparkles 
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Placeholder data in case DB is empty initially
const PLACEHOLDER_STAFF = [
  { id: 1, name: "Alex Chen", role: "Lead Developer", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop", bio: "Building scalable systems and leading technical strategy." },
  { id: 2, name: "Sarah Miller", role: "Community Manager", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop", bio: "Creating engaging experiences for our growing community." },
  { id: 3, name: "Jordan Smith", role: "UI/UX Designer", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop", bio: "Crafting beautiful and intuitive interfaces." },
  { id: 4, name: "Mike Ross", role: "Esports Director", avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop", bio: "Managing competitive teams and tournaments." },
];

const PLACEHOLDER_PARTNERS = [
  { id: 1, name: "TechGear", logoUrl: "", description: "Premium gaming peripherals and accessories.", websiteUrl: "#" },
  { id: 2, name: "CloudHost", logoUrl: "", description: "High-performance server infrastructure.", websiteUrl: "#" },
  { id: 3, name: "StreamLabs", logoUrl: "", description: "Broadcasting tools for creators.", websiteUrl: "#" },
  { id: 4, name: "GameFuel", logoUrl: "", description: "Energy drinks for peak performance.", websiteUrl: "#" },
];

export default function Home() {
  const { data: staff, isLoading: isLoadingStaff } = useStaff();
  const { data: partners, isLoading: isLoadingPartners } = usePartners();

  const displayStaff = staff?.length ? staff : PLACEHOLDER_STAFF;
  const displayPartners = partners?.length ? partners : PLACEHOLDER_PARTNERS;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        </div>

        <div className="container mx-auto px-4 z-10 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary-foreground mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Welcome to the future of community</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tight">
              We Are <span className="text-gradient">Nexus</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              A collective of creators, gamers, and innovators building the next generation digital experience.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-lg h-14 rounded-full px-8 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
                onClick={() => document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Join Community
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-lg h-14 rounded-full px-8 border-white/10 hover:bg-white/5 text-white bg-transparent backdrop-blur-sm"
                onClick={() => document.getElementById('staff')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Meet the Team
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* --- STAFF SECTION --- */}
      <section id="staff" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Meet Our Staff</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              The talented individuals working behind the scenes to make everything possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {displayStaff.map((member, index) => (
              // @ts-ignore - mismatch between placeholder types and DB types is handled visually
              <StaffCard key={member.id} staff={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* --- PARTNERS & COMMUNITY SECTION --- */}
      <section id="partners" className="py-32 bg-secondary/10 border-t border-white/5 relative overflow-hidden">
        {/* Abstract Background for Section */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary uppercase tracking-widest mb-6">
                Collaboration
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Ecosystem</h2>
              <p className="text-muted-foreground text-lg">
                We take pride in our collaborations. Each partnership is carefully selected to ensure we deliver 
                maximum value to our community and push the boundaries of what's possible.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
            {displayPartners.map((partner, index) => (
              // @ts-ignore
              <PartnerCard key={partner.id} partner={partner} index={index} />
            ))}
          </div>

          <div id="community" className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-[2.5rem] blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass-card p-10 md:p-16 rounded-[2.5rem] border-white/10 overflow-hidden">
                <div className="absolute top-0 right-0 p-40 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20" />
                
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-4xl font-display font-bold mb-8 relative z-10">Join Our Nexus</h2>
                    <div className="space-y-6 text-muted-foreground relative z-10 text-lg leading-relaxed">
                      <p>
                        Nexus was founded with a singular vision: to create a digital sanctuary where gaming, creativity, and technology converge.
                      </p>
                      <p>
                        We believe in the power of community. Whether you're a competitive gamer, a digital artist, or a developer, there is a place for you here.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xl font-display font-bold text-white mb-2">Connect with us</h3>
                    
                    <a 
                      href="https://discord.gg" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between p-6 rounded-2xl bg-[#5865F2] hover:bg-[#4752C4] text-white transition-all group/btn hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-white/10 rounded-xl">
                          <Gamepad2 className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="font-bold text-xl">Discord Server</div>
                          <div className="text-blue-100 opacity-80">Join 15,000+ members</div>
                        </div>
                      </div>
                      <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                    </a>

                    <a 
                      href="https://whatsapp.com" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between p-6 rounded-2xl bg-[#25D366] hover:bg-[#1dbf57] text-white transition-all group/btn hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-white/10 rounded-xl">
                          <MessageSquare className="w-8 h-8" />
                        </div>
                        <div>
                          <div className="font-bold text-xl">WhatsApp Group</div>
                          <div className="text-green-50 opacity-80">Official announcements</div>
                        </div>
                      </div>
                      <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-8 border-t border-white/5 text-center text-muted-foreground text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Nexus Community. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
