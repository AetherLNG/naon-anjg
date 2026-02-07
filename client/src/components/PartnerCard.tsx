import { Partner } from "@shared/schema";
import { motion } from "framer-motion";
import { ExternalLink, Globe, Info } from "lucide-react";

interface PartnerCardProps {
  partner: Partner;
  index: number;
}

export function PartnerCard({ partner, index }: PartnerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-secondary/30 border border-white/5 rounded-2xl p-6 hover:bg-secondary/40 transition-all group"
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="w-16 h-16 rounded-xl bg-black/40 p-3 flex items-center justify-center border border-white/10 shrink-0 group-hover:border-primary/50 transition-colors">
            {partner.logoUrl ? (
              <img 
                src={partner.logoUrl} 
                alt={partner.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <Globe className="w-8 h-8 text-muted-foreground" />
            )}
          </div>
          {partner.websiteUrl && (
            <a 
              href={partner.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-display font-bold text-xl text-white mb-1">{partner.name}</h4>
            <div className="h-1 w-12 bg-primary rounded-full" />
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2 text-primary">
              <Info className="w-4 h-4 mt-1 shrink-0" />
              <span className="text-sm font-semibold uppercase tracking-wider">About Partnership</span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm">
              {partner.description || "Trusted partner contributing to the growth and excellence of our community ecosystem."}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
