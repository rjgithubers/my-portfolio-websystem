import Link from "next/link";

export default function Header (){
return(
    <header className="flex justify-between px-5 bg-gray-400 h-10 py-2">
        <Link href="/">My Portfolio</Link>
        <nav>
            <ul className="flex gap-6 px-2">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/projects">Projects</Link></li>
                <li><Link href="/contacts">Contact</Link></li>
            </ul>
        </nav>

    </header>
)

}