import { Staff } from "@shared/schema";
import { motion } from "framer-motion";
import { User, Briefcase } from "lucide-react";

interface StaffCardProps {
  staff: Staff;
  index: number;
}

export function StaffCard({ staff, index }: StaffCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500" />
      <div className="relative h-full glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
        <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-colors">
          {staff.avatarUrl ? (
            <img 
              src={staff.avatarUrl} 
              alt={staff.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-secondary flex items-center justify-center">
              <User className="w-10 h-10 text-muted-foreground" />
            </div>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
          {staff.name}
        </h3>
        
        <div className="flex items-center gap-1.5 text-sm text-primary/80 font-medium mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          {staff.role}
        </div>
        
        {staff.bio && (
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {staff.bio}
          </p>
        )}
      </div>
    </motion.div>
  );
}
