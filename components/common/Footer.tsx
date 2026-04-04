import Link from "next/link";

export default function Footer (){
return(
<footer className="text-xs text-center text-gray-600 py-4 bottom-0 w-full text-white   ">
    <p className="flex justify-center gap-3 mb-3">
       <a href="https://www.facebook.com/ohoysarjay" target="_blank" rel="noopener noreferrer">Facebook</a>
       <a href="https://github.com/rjgithubers" target="_blank" rel="noopener noreferrer">GitHub</a>
    </p>
    <p className="w-20 h-[1px] mx-auto bg-emerald-200 mb-3"></p>
<p>
    &copy; {new Date().getFullYear()} Arjay Decio. All rights reserved.
    </p>
</footer>

)
}   