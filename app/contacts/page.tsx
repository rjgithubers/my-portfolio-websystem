export default function Contact() {
  return (
    <section className="min-h-screen py-32 px-8 
                        bg-zinc-50 dark:bg-gradient-to-br dark:from-gray-950 dark:via-zinc-950 dark:to-black 
                        flex items-center">
      
      <div className="max-w-3xl mx-auto text-center 
                      bg-white/80 dark:bg-gray-800/80 
                      backdrop-blur-xl 
                      border border-zinc-200 dark:border-gray-700 
                      shadow-2xl rounded-3xl p-16">
        
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 
                       bg-gradient-to-r from-teal-500 to-purple-500 
                       bg-clip-text text-transparent">
          Let’s Collaborate
        </h1>

        <p className="text-lg md:text-xl text-zinc-600 dark:text-gray-300 mb-12 leading-relaxed">
          I’m open for freelance work, collaborations, or anything creative.
        </p>

        <div className="mb-16">
          <a
            href="mailto:arjaydecio2004@gmail.com"
            className="inline-block px-14 py-5 rounded-2xl text-lg font-semibold
                       bg-gradient-to-r from-teal-500 to-purple-500 
                       hover:from-teal-600 hover:to-purple-600
                       text-white shadow-lg hover:shadow-xl 
                       hover:-translate-y-1 transition-all duration-300"
          >
            arjaydecio2004@gmail.com
          </a>
        </div>

        {/* Optional: Add social links or more contact options here later */}
      </div>
    </section>
  );
}