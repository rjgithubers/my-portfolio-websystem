import { Download, Eye } from "lucide-react";

export default function About() {
  return (
    <section className="min-h-screen w-full py-24 px-6 
                        bg-zinc-50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-zinc-950 dark:to-black">
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold 
                         text-zinc-900 dark:text-white tracking-tight">
            Get to Know Me
          </h1>

          <p className="mt-6 text-xl text-zinc-600 dark:text-gray-300 max-w-3xl mx-auto">
            I am currently pursuing a{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">
              Bachelor of Science in Information Technology
            </span>{" "}
            at{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">
              Cordova Public College
            </span>
            . My mission is to build intuitive, meaningful, and scalable digital
            solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start relative">
          {/* Decorative Blurs - Visible only in dark mode for better aesthetics */}
          <div className="absolute -top-10 -left-10 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 blur-3xl opacity-30 dark:opacity-30 hidden dark:block" />
          <div className="absolute bottom-0 -right-10 w-64 h-64 rounded-full bg-gradient-to-tr from-pink-600 to-rose-700 blur-3xl opacity-30 dark:opacity-30 hidden dark:block" />

          {/* Who I Am Card */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl 
                          border border-zinc-200 dark:border-gray-700 
                          shadow-xl dark:shadow-2xl rounded-3xl p-10 md:p-14 relative z-10">
            
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
              Who I Am
            </h2>

            <p className="text-zinc-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              I am an IT student passionate about creating clean, modern, and
              efficient digital experiences. I specialize in designing user
              interfaces and building full-stack applications that feel
              intuitive and engaging.
            </p>

            <p className="text-zinc-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              My interests revolve around frontend and backend development,
              UI/UX principles, animations, system design, and crafting products
              that solve real problems.
            </p>

            <p className="text-zinc-600 dark:text-gray-300 text-lg leading-relaxed">
              Every day, I strive to improve my craft, learn new trends, and
              push myself to become a better developer with an eye for detail
              and functionality.
            </p>
          </div>

          {/* Resume Card */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl 
                          border border-zinc-200 dark:border-gray-700 
                          shadow-xl dark:shadow-2xl rounded-3xl p-10 md:p-14 
                          flex flex-col items-center text-center relative z-10">
            
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
              My Resume
            </h2>

            <p className="text-zinc-600 dark:text-gray-300 text-lg mb-8 max-w-sm">
              If you would like to explore my background, education, and
              professional profile, feel free to view or download my resume
              below.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-2xl border border-zinc-300 dark:border-gray-400 
                           text-zinc-600 dark:text-gray-400 font-semibold 
                           flex items-center gap-3 hover:bg-zinc-100 dark:hover:bg-gray-700 
                           hover:text-zinc-900 dark:hover:text-white transition-all 
                           shadow-md hover:shadow-lg"
              >
                <Eye size={22} />
                View Resume
              </a>

              <a
                href="resume.pdf"
                download="resume.pdf"
                className="px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 
                           text-white font-semibold flex items-center gap-3 
                           shadow-lg hover:shadow-xl transition-all"
              >
                <Download size={22} />
                Download Resume
              </a>
            </div>

            <p className="text-zinc-500 dark:text-gray-400 text-sm mt-6">
              Updated • November 2025 • PDF
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 bg-white dark:bg-zinc-900/80 backdrop-blur-xl 
                        border border-zinc-200 dark:border-gray-700 
                        shadow-xl rounded-3xl p-10 space-y-8">
          
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
            My Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "JavaScript",
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "Tailwind CSS",
            ].map((skill) => (
              <span
                key={skill}
                className="px-6 py-3.5 bg-zinc-100 dark:bg-zinc-800 
                           text-zinc-800 dark:text-zinc-200 
                           rounded-2xl font-medium border border-zinc-200 dark:border-zinc-700
                           hover:scale-105 hover:shadow-md transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}