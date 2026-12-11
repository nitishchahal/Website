import { Mail, MapPin, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import bgImage from "../Assets/Images/hero4.png";

const ContactCard = () => {
  const navigate = useNavigate();

  return (
    <div className="group w-full max-w-full md:max-w-[340px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden relative shadow-[0_25px_60px_rgba(0,0,0,0.45)] border border-white/10 mx-auto">
      
      {/* Background */}
      {/* ✅ CLS PREVENTION: Explicit dimensions + async decoding + scale on transform only */}
      <img
        src={bgImage}
        alt="contact background"
        width="340"
        height="400"
        decoding="async"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f17]/95 via-[#0e1118]/85 to-[#1e3a8a]/40" />

      {/* Content */}
      <div className="relative z-10 p-7 md:p-8 flex flex-col items-center">
        
        {/* Icon */}
        <div className="w-14 h-14 bg-gradient-to-br from-[#6b31ef] to-[#3a7af5] rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-500/20 transition-transform duration-500 group-hover:rotate-0">
          <MessageSquare className="text-white w-6 h-6" />
        </div>

        {/* Heading */}
        <h2 className="text-xl md:text-2xl font-black mb-3 text-white uppercase text-center">
          Need <span className="text-blue-400">Help?</span>
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-300 mb-8 leading-relaxed text-center max-w-[260px]">
          Our team is available 24/7 to assist with your technical needs.
        </p>

        {/* Contact Details */}
        <div className="w-full space-y-5 text-sm">
          
          {/* Email */}
          <a
            href="mailto:info@swapinfotech.com"
            className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
              <Mail size={18} className="text-blue-400" />
            </div>

            <span className="flex-1 text-left leading-tight">
              info@swapinfotech.com
            </span>
          </a>

          {/* Address */}
          <div className="flex items-center gap-4 text-gray-300">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-blue-400" />
            </div>

            <span className="flex-1 text-left leading-tight">
              601, Atulya IT Park, Indore, MP 452014
            </span>
          </div>

        </div>

        {/* Button */}
        <button
          onClick={() => navigate("/contact")}
          className="mt-10 w-full flex items-center justify-center gap-3 
          bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] 
          py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] 
          text-white shadow-xl shadow-blue-500/20 
          hover:shadow-blue-500/40 hover:brightness-110 
          hover:scale-[1.02] active:scale-95 
          transition-all duration-300 group/btn"
        >
          <span>Get in Touch</span>

          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-4 h-4 -rotate-45 group-hover/btn:rotate-0 group-hover/btn:translate-x-1 transition-all duration-300"
          >
            <path
              fillRule="evenodd"
              d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </button>

      </div>
    </div>
  );
};

export default ContactCard;
