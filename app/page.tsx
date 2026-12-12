import Link from "next/link";
import ArticleCard from "@/components/ArticleCards";
import { UserButton } from "@/components/auth/user/user-button";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 p-10 text-white">
      <nav className="ml-auto flex justify-between items-center">
         <Link href="/">Home</Link>
         <Link href="/explore">Explore</Link>
         <UserButton
           size="icon"
           className="h-9 w-9 rounded-full"/>
      </nav>

      <section>
        <div className="font-black mt-30 text-2xl flex justify-center">
          Discover the Future of Blogging
        </div>
        <p className="text-base text-blue-200 flex justify-center ">
           Create your own blog and start publishing...
        </p>

        <div className=" *:rounded-lg flex justify-evenly mt-20">
          <Link className="bg-blue-900 p-4" href="/">Get Started</Link>
          <Link className="border border-green-100 p-4" href="/create">Create Blog</Link>
        </div>
      </section>
       </main>
  );
}