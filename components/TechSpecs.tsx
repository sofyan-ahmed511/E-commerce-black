
import React from 'react';
import { Cpu, Wifi, Battery, Shield, Zap, Layers } from 'lucide-react';
import { Language } from '../types';

interface TechSpecsProps {
  lang: Language;
}

const TechSpecs: React.FC<TechSpecsProps> = ({ lang }) => {
  const specs = [
    {
      icon: Cpu,
      title: "Neural Engine",
      desc: "Dual-core processor dedicated to real-time audio upscaling."
    },
    {
      icon: Wifi,
      title: "Ultra-Low Latency",
      desc: "Less than 20ms wireless latency for gaming and pro audio."
    },
    {
      icon: Battery,
      title: "7-Day Power",
      desc: "High density graphene cells provide week-long standby."
    },
    {
      icon: Shield,
      title: "Military Grade",
      desc: "Titanium alloy chassis tested for extreme durability."
    },
    {
      icon: Zap,
      title: "Flash Charge",
      desc: "5 minutes of charging gives 4 hours of listening time."
    },
    {
      icon: Layers,
      title: "Multi-Point",
      desc: "Seamlessly switch between 3 active devices instantly."
    }
  ];

  return (
    <section className="py-32 bg-surface dark:bg-[#080808] border-t border-border dark:border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        <div className="mb-20 text-center">
           <span className="font-mono text-accent text-xs font-bold uppercase tracking-widest block mb-4">Engineering</span>
           <h2 className="text-4xl md:text-5xl font-light text-primary dark:text-white">Technical Superiority</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {specs.map((spec, idx) => (
             <div 
               key={idx} 
               className="group p-8 rounded-[2rem] bg-background dark:bg-black border border-border dark:border-white/5 hover:border-accent/50 transition-all duration-300 hover:shadow-2xl"
             >
                <div className="w-14 h-14 rounded-2xl bg-surface dark:bg-white/5 flex items-center justify-center text-primary dark:text-white mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                   <spec.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-primary dark:text-white mb-3">{spec.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">
                   {spec.desc}
                </p>
             </div>
           ))}
        </div>

      </div>
    </section>
  );
};

export default TechSpecs;
