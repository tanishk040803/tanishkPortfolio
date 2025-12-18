import { RevealOnScroll } from "../RevealOnScroll"

export const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <RevealOnScroll>
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl px-4 gap-8">

          {/* Left side image with glow & hover effect */}
          <div className="flex-1 flex flex-col items-center justify-center relative">
            {/* Glow background */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-2xl opacity-30"></div>

            {/* Profile Image */}
            <img 
              src="/tanishkPortfolio/profile.jpeg"
              alt="Tanishk Katiyar"
              className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-2xl relative z-10 hover:scale-105 transition-transform duration-300 ease-in-out"
            />

            {/* Social Links */}
            <div className="flex space-x-8 mt-6 z-10">
              {/* GitHub */}
              <a
                href="https://github.com/tanishk040803"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-lg hover:scale-110 transition-transform"
              >
                <span className="text-3xl">🐙</span>
                <span className="mt-1 text-gray-300">GitHub</span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/tanishk-katiyar-97ab83308/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-lg hover:scale-110 transition-transform"
              >
                <span className="text-3xl">💼</span>
                <span className="mt-1 text-gray-300">LinkedIn</span>
              </a>

              {/* LeetCode */}
              <a
                href="https://leetcode.com/u/ishan0408/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-lg hover:scale-110 transition-transform"
              >
                <span className="text-3xl">💻</span>
                <span className="mt-1 text-gray-300">LeetCode</span>
              </a>
            </div>
          </div>

          {/* Right side text */}
          <div className="flex-1 text-center md:text-left z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text leading-tight text-transparent">
              Hi, I'm Tanishk Katiyar
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0">
              Motivated Computer Science student skilled in C++, Python, Data Structures & Algorithms, and Full Stack Development. Strengthened problem-solving abilities through consistent coding practice and real-world project building. Expanding expertise in Generative AI, LLMs, RAG systems, LangChain, and API integration, with hands-on experience developing intelligent applications. Passionate about building impactful software, exploring cutting-edge AI technologies, and contributing to scalable, real-world solutions. Seeking opportunities to learn, grow, and make meaningful contributions to innovative tech projects.
            </p>

            <div className="flex justify-center md:justify-start space-x-4">
              <a 
                href="#projects" 
                className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
              >
                View my projects
              </a>

              <a 
                href="#contact" 
                className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:bg-blue-500/10"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
