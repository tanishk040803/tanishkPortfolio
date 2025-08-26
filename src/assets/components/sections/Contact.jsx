import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from "emailjs-com";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, e.target, import.meta.env.VITE_PUBLIC_KEY)
      .then(() => {
        alert("Message Sent!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Oops! Something went wrong, please try again."));
  };

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4">
      <RevealOnScroll>
        {/* Container now has a larger max-width on large screens */}
        <div className="w-full max-w-md lg:max-w-4xl">
          {/* Grid layout for large screens, stacks on mobile */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            
            {/* Left Column: Text Content (visible on all screens) */}
            <div className="text-center lg:text-left mb-12 lg:mb-0">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Get In Touch
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Have a project in mind or just want to say hello? I'd love to hear from you. Fill out the form and I'll get back to you as soon as possible.
              </p>
            </div>

            {/* Right Column: Form */}
            <div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    placeholder="Name..."
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    placeholder="xyz@gmail.com"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
                  />
                </div>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    placeholder="Your message"
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
                  />
                </div>
                <button
  type="submit"
  className="relative w-full bg-blue-500 text-white py-3 px-6 rounded font-medium overflow-hidden group transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
>
 
  <span className="relative z-10 flex items-center justify-center gap-2 transition-all duration-300 group-hover:gap-4">
    Send Message
    <span className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">🛫</span>
  </span>

 
  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"></span>
</button>
              </form>
            </div>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};