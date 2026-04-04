export default function Home() {
  return (
    <div>
      <div className="flex justify-start items-center gap-20  h-screen px-40 mb-2">
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 p-10 rounded-3xl shadow-2xl px-10 mt-20 mb-20 ">
          <h1 className="text-5xl md:text-5x1 font-extrabold text-white leading-tight">
            Hi, I am
          </h1>
          <span className="text-transparent text-5xl md:text-5x1 font-extrabold bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Arjay Decio
          </span>
          <br /> <br />
          <span className="text-3xl md:text-5xl font-normal text-gray-300">
            Web Designer &amp; <br /> Developer
          </span>
          <br /> <br />
          <p className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
            I build visually stunning and intuitive digital <br /> experiences —
            blending creativity, clean UI, <br /> and meaningful interaction.
          </p>
          <a
            className="mt-4 inline-block px-10 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300"
            href="/contacts"
          >
            Contact Me
          </a>
        </div>
        <img
          src="Profile.jpg"
          alt="Profile"
          className="w-64 h-64 object-cover rounded-3xl border-4 border-transparent ml-10"
        />
      </div>

      <div></div>
    </div>
  );
}
