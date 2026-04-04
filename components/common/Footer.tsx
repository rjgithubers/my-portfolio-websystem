import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto py-8 text-center text-sm 
                       bg-zinc-100 dark:bg-zinc-950 
                       border-t border-zinc-200 dark:border-zinc-800">
      
      <div className="max-w-7xl mx-auto px-6">
        <p className="flex justify-center gap-6 mb-4 text-zinc-600 dark:text-zinc-400">
          <a 
            href="https://www.facebook.com/ohoysarjay" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            Facebook
          </a>
          <a 
            href="https://github.com/rjgithubers" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
        </p>

        {/* Decorative Line */}
        <div className="w-16 h-[1px] mx-auto bg-zinc-300 dark:bg-zinc-700 mb-4" />

        <p className="text-zinc-500 dark:text-zinc-500">
          &copy; {new Date().getFullYear()} Arjay Decio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}