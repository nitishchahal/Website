import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import bgImage from "../Assets/Images/hero4.png";
import { useNavigate } from "react-router-dom";

const BlogContactCard = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full">
      {/* 1. Removed 'hover:-translate-y-2' from the container.
          2. Kept 'isolate', 'transform-gpu', and 'backface-hidden' to ensure 
             corners remain perfectly rounded without flickering.
      */}
      <div className="relative rounded-[2rem] overflow-hidden isolate transform-gpu backface-hidden shadow-2xl transition-all duration-500">
        
        {/* THE GLOW - Removed 'group-hover' opacity change; stays static and clean */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 blur opacity-40 transition duration-500 -z-10" />

        {/* Background Image - Removed 'group-hover:scale-110' */}
        {/* ✅ CLS PREVENTION: Explicit dimensions + async decoding */}
        <img
          src={bgImage}
          alt="blog contact background"
          width="500"
          height="500"
          decoding="async"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover rounded-[2rem] transition-transform duration-1000 ease-out"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90 rounded-[2rem]" />

        {/* Content */}
        <div className="relative z-10 p-10 text-white text-center backdrop-blur-sm">
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
             <MessageCircle size={28} />
          </div>

          <h2 className="text-2xl font-black mb-3">Need Any Help?</h2>

          <p className="text-sm text-gray-300 mb-8 leading-relaxed">
            Our experts are ready to help you with any digital solution.
          </p>

          <div className="space-y-4 text-sm mb-8">
            <p className="font-black text-lg tracking-wider text-white">
              +91 93406 06911
            </p>
            <p className="text-gray-300 font-medium text-base">info@swapinfotech.com</p>
            <p className="text-gray-400 text-xs leading-relaxed max-w-[200px] mx-auto">
              601, Atulya IT Park, Indore, MP 452014
            </p>
          </div>

          {/* BUTTON - Kept the hover effect only for the button itself 
              as it provides a necessary call-to-action trigger.
          */}
         <button
  onClick={() => navigate("/contact")}
  className="group/btn mt-2 mx-auto flex items-center gap-3 bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] px-8 py-4 rounded-xl text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300 shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-1 active:scale-95"
>
  <span>Contact Us Now</span>
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-3.5 h-3.5 -rotate-45 group-hover/btn:rotate-0 transition-transform duration-300"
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
    </div>
  );
};

export default BlogContactCard;