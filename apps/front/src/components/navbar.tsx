import { getSession } from "@/lib/session";
import Link from "next/link";
import SignInPanel from "./signInPanel";
import Profile from "./Profile";

import { Code2 } from "lucide-react";

type Props = {};
const Navbar = async (props: Props) => {
  const session = await getSession();
  return (
    <>
      <Link href="/" className="flex items-center gap-2.5 group p-2">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-white shadow-md shadow-sky-500/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          <Code2 className="w-5 h-5" />
        </div>
        <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 bg-clip-text text-transparent group-hover:opacity-90">
          DevFlow <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 ml-1.5 uppercase tracking-wider hidden sm:inline-block">Blog</span>
        </span>
      </Link>
      <div className="md:ml-auto  px-2 flex flex-col md:flex-row gap-2 md:items-center md:justify-center [&>a:hover]:bg-sky-500 [&>a:hover]:text-sky-100 [&>a]:rounded-md [&>a]:transition [&>a]:duration-200 [&>a]:px-4 md:[&>a]:py-2 [&>a]:py-1 ">
        <Link href="/" className="">
          Blog
        </Link>
        <Link href="#about" className="">
          About
        </Link>
        <Link href="#contact" className="">
          Contact
        </Link>
        {session && session.user ? (
          <Profile user={session.user} />
        ) : (
          <SignInPanel />
        )}
      </div>
    </>
  );
};

export default Navbar;
