import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = ["JavaScript", "React", "HTML", "TailwindCSS"];
  const backendSkills = ["Python", "SQL", "Streamlit"];
  const problemSolving = ["DSA", "C++", "Python","Numpy","Pandas"];
  const aiSkills = [
  "Large Language Models (LLMs)",
  "RAG (Retrieval-Augmented Generation)",
  "LangChain",
  "OpenAI API",
  "Embeddings",
];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
      <div className="max-w-3xl mx-auto px-4">
        
        
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
          About Me
        </h2>

        {/* About Card */}
        <div className="rounded-xl p-8 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
          <p className="text-gray-300 mb-6 text-left">
            I'm a curious and driven developer who loves building clean, user-friendly web apps.
            Always exploring new technologies, I focus on creating projects that are practical,
            impactful, and fun to use.
          </p>

          {/* Skills Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Frontend */}
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all text-left">
              <h3 className="text-xl font-bold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all text-left">
              <h3 className="text-xl font-bold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
             {/*AI /LLM SKILLS */}
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all text-left">
              <h3 className="text-xl font-bold mb-4">AI/LLM </h3>
              <div className="flex flex-wrap gap-2">
                {aiSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>


            {/* Problem Solving */}
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all text-left">
              <h3 className="text-xl font-bold mb-4">Problem-Solving</h3>
              <div className="flex flex-wrap gap-2">
                {problemSolving.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Education & Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          
          {/* Education */}
          <div className="rounded-xl p-8 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all text-left">
            <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong>BTech in Computer Science & Engineering</strong> - Mahatma Gandhi Institute of Management and Technology, Lucknow [2022–2026]
              </li>
              <li>Relevant Coursework: Data Structures, Web Development, AI/ML</li>
            </ul>
          </div>

          {/* Certificates */}
          <div className="rounded-xl p-8 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all text-left">
            <h3 className="text-xl font-bold mb-4">📜 Certificates & Training</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong>Tata Data Analytics (Generative AI):</strong> Analyzed business datasets to extract insights and create data-driven recommendations using Generative AI and effective prompt engineering.
              </li>
              <li>
                <strong>JP Morgan-Software Eng. Job Simulation :</strong> Simulated real J.P. Morgan workflows using Python, data analysis, and visualization tools.
              </li>
            </ul>
          </div>

        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
};
