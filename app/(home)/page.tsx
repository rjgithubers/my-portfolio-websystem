import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="flex justify-start items-center gap-20 h-screen px-40 mb-2">
        {/* Glassmorphic Card - Works in Light & Dark */}
        <div className="backdrop-blur-xl 
                        bg-white/70 dark:bg-zinc-900/70 
                        border border-white/50 dark:border-white/10 
                        p-10 rounded-3xl shadow-2xl px-10 mt-20 mb-20 
                        text-gray-900 dark:text-white">
          
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Hi, I am
          </h1>
          
          <span className="text-transparent text-5xl md:text-6xl font-extrabold bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            Arjay Decio
          </span>
          
          <br /><br />
          
          <span className="text-3xl md:text-5xl font-normal text-gray-700 dark:text-gray-300">
            Web Designer &amp; <br /> Developer
          </span>
          
          <br /><br />
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
            I build visually stunning and intuitive digital <br /> experiences —
            blending creativity, clean UI, <br /> and meaningful interaction.
          </p>

          <a
            className="mt-6 inline-block px-10 py-4 
                       bg-gradient-to-r from-indigo-500 to-purple-500 
                       hover:from-indigo-600 hover:to-purple-600
                       text-white font-semibold rounded-full 
                       shadow-lg hover:scale-105 hover:shadow-2xl 
                       transition-all duration-300"
            href="/contacts"
          >
            Contact Me
          </a>
        </div>

        {/* Profile Image */}
        <Image
          src="/Profile.jpg"
          alt="Profile"
          width={256}
          height={256}
          className="w-64 h-64 object-cover rounded-3xl 
                     border-4 border-white/80 dark:border-white/30 
                     shadow-2xl ml-10"
        />
      </div>

      <div></div>
    </div>
  );
}