import React, { useState } from "react";
import { 
  ShieldCheck, 
  Clock, 
  Globe, 
  Mail, 
  Sparkles, 
  User, 
  Phone, 
  ChevronDown, 
  MessageSquare 
} from "lucide-react";

const inputStyle = `
  w-full pl-11 pr-4 py-4 rounded-xl 
  bg-white border border-[#CBD5E1] 
  focus:border-[#2563EB] focus:bg-white 
  focus:ring-2 focus:ring-[#DBEAFE] 
  outline-none transition-all 
  font-medium text-slate-900
  placeholder:text-slate-400
  placeholder:font-normal
`;

const ContactSection = () => {

  // FORM STATE
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
    subscribe: false
  });

  // ERROR STATE
  const [errors, setErrors] = useState({});

  // LOADING STATE
  const [loading, setLoading] = useState(false);

  // FEEDBACK STATE
  const [feedback, setFeedback] = useState(null);


  // HANDLE CHANGE
  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    // CLEAR ERROR WHEN USER TYPES
    setErrors(prev => ({
      ...prev,
      [name]: ""
    }));
  };


  // VALIDATE FUNCTION
  const validate = () => {

    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";

    if (!formData.email.trim())
      newErrors.email = "Email is required";
    else {
      const emailRe = /\S+@\S+\.\S+/;
      if (!emailRe.test(formData.email))
        newErrors.email = "Enter valid email";
    }

    if (formData.phone && formData.phone.length < 10)
      newErrors.phone = "Enter valid phone number";

    if (!formData.message.trim())
      newErrors.message = "Message is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    setFeedback(null);

    const isValid = validate();

    if (!isValid) {
      setFeedback({
        type: "error",
        text: "Please fix the errors above"
      });
      return;
    }

    setLoading(true);

    try {

     const res = await fetch("https://form.swapinfotech.com/contact.php", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(formData)
});

//  const res = await fetch("/contact-api/contact.php",  {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify(formData)
// });

      const data = await res.json();

      if (data.success) {

        setFeedback({
          type: "success",
          text: "Message sent successfully ✅"
        });

        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          service: "",
          message: "",
          subscribe: false
        });

        setErrors({});
      }
      else {

        setFeedback({
          type: "error",
          text: data?.error || "Failed to send"
        });

      }

    }
    catch {

      setFeedback({
        type: "error",
        text: "Network / server error"
      });

    }
    finally {

      setLoading(false);

    }
  };

const [isOpen, setIsOpen] = useState(false);

const services = [
  "Custom Web & Enterprise Platforms",
  "Native & Cross-Platform Mobile Apps",
  "UI/UX Strategy & Product Design",
  "Artificial Intelligence & Machine Learning",
  "Cloud Architecture & DevOps Automation",
  "SaaS Product Engineering",
  "E-Commerce & Digital Commerce Solutions",
  "Dedicated Software Engineering Teams"
];
  return (

<section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      {/* Background Aura Accent */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-50/50 blur-[80px] md:blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          
          {/* LEFT SIDE: Brand Pillar Copy */}
          <div className="space-y-8 lg:space-y-12 pt-4">
            <div>
              <p className="text-[10px] md:text-xs font-black tracking-[0.2em] text-indigo-600 uppercase mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-indigo-600" />
                Let’s Build Something Great
              </p>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.2] lg:leading-[1.1] mb-6 tracking-tight">
                Pitch your concept,
                <span className="text-indigo-600"> we'll engineer the </span>
                perfect solution.
              </h2>
            </div>

            {/* Core Trust Factors */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8 max-w-lg">
              {[
                { icon: ShieldCheck, title: "Enterprise Grade", desc: "Rigorous NDAs & security" },
                { icon: Clock, title: "Rapid Response", desc: "Consultation in under 24 hours" },
                { icon: Globe, title: "Global Delivery", desc: "Seamless remote collaboration" },
              ].map((item, i) => (
                <div key={i} className="group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
                    <item.icon size={18} className="text-indigo-600" />
                  </div>
                  <p className="font-bold text-xs md:text-sm text-slate-900 mb-1">
                    {item.title}
                  </p>
                  <p className="text-[9px] md:text-[11px] text-gray-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* General Enquiries Routing info */}
            <div className="space-y-6 pt-6 border-t border-slate-300 max-w-lg">
              <div className="flex items-center gap-4">
                <Mail className="text-indigo-600" size={18} />
                <a href="mailto:info@swapinfotech.com" className="block">
                  <div>
                    <p className="text-[9px] uppercase font-bold text-slate-400">
                      Direct Strategy Desk
                    </p>
                    <p className="font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                      info@swapinfotech.com
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Intake Payload Container */}
          <div className="bg-indigo-50 rounded-[2rem] md:rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-200 p-6 sm:p-12">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              Start Your Project
              <Sparkles className="text-indigo-500" size={24} />
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* FIRST + LAST NAME INPUT GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group">
                  <div className="relative">
                    <User
                      size={16}
                      className={`
                        absolute left-4 top-1/2 -translate-y-1/2
                        pointer-events-none transition-colors duration-300 z-10
                        ${formData.firstName ? "text-indigo-600" : "text-slate-300"}
                        group-focus-within:text-indigo-600
                      `}
                    />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`${inputStyle} ${errors.firstName ? "!border-red-500" : ""}`}
                      placeholder="First Name*"
                    />
                  </div>
                  {errors.firstName && (
                    <p className="text-red-500 text-xs mt-1 pl-1">{errors.firstName}</p>
                  )}
                </div>

                <div className="group">
                  <div className="relative">
                    <User
                      size={16}
                      className={`
                        absolute left-4 top-1/2 -translate-y-1/2
                        pointer-events-none transition-colors duration-300 z-10
                        ${formData.lastName ? "text-indigo-600" : "text-slate-300"}
                        group-focus-within:text-indigo-600
                      `}
                    />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={(e) => {
                        const noDigits = e.target.value.replace(/[0-9]/g, "");
                        const limited = noDigits.slice(0, 50);
                        setFormData((prev) => ({ ...prev, lastName: limited }));
                        setErrors((prev) => ({ ...prev, lastName: "" }));
                      }}
                      maxLength={50}
                      className={`${inputStyle} ${errors.lastName ? "!border-red-500" : ""}`}
                      placeholder="Last Name"
                    />
                  </div>
                  {errors.lastName && (
                    <p className="text-red-500 text-xs mt-1 pl-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              {/* PHONE + EMAIL INPUT GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="group">
                  <div className="relative">
                    <Phone
                      size={16}
                      className={`
                        absolute left-4 top-1/2 -translate-y-1/2
                        pointer-events-none transition-colors duration-300 z-10
                        ${formData.phone ? "text-indigo-600" : "text-slate-300"}
                        group-focus-within:text-indigo-600
                      `}
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        const onlyNums = e.target.value.replace(/\D/g, "");
                        if (onlyNums.length <= 10) {
                          setFormData((prev) => ({ ...prev, phone: onlyNums }));
                        }
                        setErrors((prev) => ({ ...prev, phone: "" }));
                      }}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      className={`${inputStyle} ${errors.phone ? "!border-red-500" : ""}`}
                      placeholder="Phone Number"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1 pl-1">{errors.phone}</p>
                  )}
                </div>

                <div className="group">
                  <div className="relative">
                    <Mail
                      size={16}
                      className={`
                        absolute left-4 top-1/2 -translate-y-1/2
                        pointer-events-none transition-colors duration-300 z-10
                        ${formData.email ? "text-indigo-600" : "text-slate-300"}
                        group-focus-within:text-indigo-600
                      `}
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`${inputStyle} ${errors.email ? "!border-red-500" : ""}`}
                      placeholder="Your Email Address*"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 pl-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* SERVICE DROP-DOWN CORE ACCORDION */}
              <div className="group relative">
                <div className="relative">
                  <div
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
                      w-full pl-5 pr-12 py-4
                      rounded-2xl bg-slate-50
                      border border-indigo-300
                      font-medium text-slate-900
                      cursor-pointer transition-all duration-300
                      hover:border-indigo-500 hover:bg-white
                      ${isOpen ? "border-indigo-600 bg-white shadow-sm" : ""}
                    `}
                  >
                    {formData.service || "What core expertise do you require? -"}
                  </div>

                  <ChevronDown
                    size={18}
                    className={`
                      absolute right-5 top-1/2 -translate-y-1/2
                      text-slate-400 pointer-events-none
                      transition-transform duration-300
                      ${isOpen ? "rotate-180 text-indigo-600" : ""}
                    `}
                  />

                  {isOpen && (
  <div className="absolute mt-2 w-full bg-white rounded-2xl shadow-xl border border-indigo-200 z-30 animate-fadeIn max-h-64 overflow-y-auto">
    {services.map((service, index) => (
      <div
        key={index}
        onClick={() => {
          setFormData(prev => ({ ...prev, service }));
          setIsOpen(false);
        }}
        className={`
          px-5 py-4 cursor-pointer font-medium text-sm
          transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-600
          ${formData.service === service ? "bg-indigo-100 text-indigo-700" : "text-slate-700"}
        `}
      >
        {service}
      </div>
    ))}
  </div>
)}
                
                </div>
              </div>

              {/* MESSAGE AREA MODULE */}
              <div className="group">
                <div className="relative">
                  <MessageSquare
                    size={16}
                    className={`
                      absolute left-4 top-5
                      pointer-events-none transition-colors duration-300 z-10
                      ${formData.message ? "text-indigo-600" : "text-slate-300"}
                      group-focus-within:text-indigo-600
                    `}
                  />
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputStyle} resize-none ${errors.message ? "!border-red-500" : ""}`}
                    placeholder="Tell us about your technical goals or feature requirements."
                  />
                </div>
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1 pl-1">{errors.message}</p>
                )}
              </div>

              {/* CORE FORM SUBMIT CONTROL BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#6b31ef] to-[#3a7af5] text-white font-black text-[11px] sm:text-[12px] uppercase tracking-widest px-8 py-5 rounded-2xl flex items-center justify-center gap-3 hover:shadow-xl active:scale-95 transition-all duration-300 disabled:opacity-60"
              >
                <span>{loading ? "Initializing..." : "Request Business Proposal"}</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>

  );
};

export default ContactSection;
