import { motion } from "framer-motion";
import { 
  IoLogoInstagram, 
  IoLogoLinkedin, 
  IoLogoWhatsapp, 
  IoLocationOutline, 
  IoCallOutline 
} from "react-icons/io5";

const Footer = () => {
  const instagramFeed = Array(6).fill(null).map((_, i) => ({ id: i + 1 }));

  return (
    <footer className="bg-[#0A0A0A] pt-20">
      {/* 1. INSTAGRAM FEED */}
      <div className="mb-20">
        <div className="max-w-7xl mx-auto px-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-accent-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
              Follow Our Journey
            </span>
            <h3 className="text-white text-2xl font-semibold tracking-tight">Live from Tangier</h3>
          </div>
          <a href="https://www.instagram.com/b.s.i_properties/" className="flex items-center justify-center md:justify-start gap-2 text-white/40 hover:text-accent-500 transition-colors text-[13px] font-medium">
            <IoLogoInstagram className="text-lg" />
            @bsiproperties
          </a>
        </div>

        <div className="flex gap-4 overflow-hidden group">
          <motion.div 
            animate={{ x: [0, -1200] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="flex gap-4 shrink-0"
          >
            {[...instagramFeed, ...instagramFeed].map((img, i) => (
              <div key={i} className="w-[240px] md:w-[280px] h-[300px] md:h-[350px] rounded-[24px] bg-white/5 overflow-hidden relative group/item border border-white/5">
                <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/10 text-[10px] uppercase tracking-widest">
                   BSI Lifestyle
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-12 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 border-t border-white/5 pt-16">
          
          {/* BRAND & CONTACT - Centered on mobile */}
          <div className="lg:col-span-5 space-y-8 text-center md:text-left flex flex-col items-center md:items-start">
            <h2 className="text-white text-2xl font-bold tracking-tighter uppercase">
              BSI <span className="text-accent-500 italic font-serif">Properties</span>
            </h2>
            <p className="text-white/40 text-[15px] leading-relaxed max-w-[340px]">
              Tangier’s leading agency for premium real estate and private off-market acquisitions.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-4 text-white/60 text-[14px]">
                <IoLocationOutline className="text-accent-500 text-xl shrink-0" />
                <span>Tangier, Morocco</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 text-white/60 text-[14px]">
                <IoCallOutline className="text-accent-500 text-xl shrink-0" />
                <span>+212 (0) 645 23 41 75</span>
              </div>
            </div>
          </div>

          {/* QUICK LINKS - Hidden/Simplified on smallest screens or stacked */}
          <div className="lg:col-span-3 space-y-6 text-center md:text-left">
            <h4 className="text-white text-[13px] font-bold uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-[14px] text-white/40">
              <li><a href="#" className="hover:text-accent-500 transition-colors cursor-pointer">Featured Properties</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors cursor-pointer">Private Collection</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors cursor-pointer">Our Districts</a></li>
              <li><a href="/contact" className="hover:text-accent-500 transition-colors cursor-pointer">Contact Us</a></li>
            </ul>
          </div>

          {/* SOCIALS - Balanced spacing */}
          <div className="lg:col-span-4 space-y-8 text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="text-white text-[13px] font-bold uppercase tracking-widest">Connect With Us</h4>
            <div className="flex gap-5">
              {[
                { icon: <IoLogoInstagram />, link: "https://instagram.com/bsiproperties" },
                { icon: <IoLogoLinkedin />, link: "#" },
                { icon: <IoLogoWhatsapp />, link: "https://wa.me/212645234175" }
              ].map((social, i) => (
                <a key={i} href={social.link} className="w-13 h-13 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent-500 hover:border-accent-500 transition-all text-xl shadow-lg">
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="text-white/20 text-[12px] leading-relaxed max-w-[280px]">
              Discretion is our priority. Available for private consultations 24/7.
            </p>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT - Proper alignment */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <span className="text-white/20 text-[10px] uppercase tracking-[0.2em]">
            © 2026 BSI Properties. All Rights Reserved.
          </span>
          <div className="flex gap-8">
            <span className="text-white/20 text-[10px] uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Legal</span>
            <span className="text-white/20 text-[10px] uppercase tracking-widest cursor-pointer hover:text-white transition-colors">Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;