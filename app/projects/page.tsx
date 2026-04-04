import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Profile Page UI",
    desc: "Profile Page",
    img: "/arjay1.jpg",
    link: "https://github.com/rjgithubers/Activity1",
  },
  {
    title: "Sample Marketplace",
    desc: "E-market",
    img: "/arjay2.jpg",
    link: "https://github.com/rjgithubers/APPSDEVRJ",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen py-20 sm:py-24 px-4 sm:px-6 lg:px-8 
                        bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-gray-200">
      
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-center mb-12 sm:mb-16 lg:mb-20 
                       text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-purple-500">
          My Works
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-8 sm:mt-12 lg:mt-16">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl 
                         bg-white dark:bg-zinc-900 
                         border border-zinc-200 dark:border-zinc-800
                         shadow-lg hover:shadow-2xl 
                         transition-all duration-500"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={project.img || "/placeholder.svg?height=600&width=800"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent 
                                opacity-0 group-hover:opacity-100 transition" />
              </div>

              <div className="p-5 sm:p-6 lg:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2 
                               text-zinc-900 dark:text-gray-100">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-500 dark:text-gray-400 mb-4 sm:mb-6">
                  {project.desc}
                </p>
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base text-teal-600 dark:text-teal-400 
                             font-semibold hover:text-teal-700 dark:hover:text-teal-300 
                             transition inline-block"
                >
                  View Project →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}