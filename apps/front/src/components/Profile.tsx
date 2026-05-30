import { SessionUser } from "@/lib/session";
import { Popover } from "@radix-ui/react-popover";
import { PopoverContent, PopoverTrigger } from "./ui/popover";
import { Avatar } from "@radix-ui/react-avatar";
import { AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  ArrowRightStartOnRectangleIcon,
  ListBulletIcon,
  PencilSquareIcon,
  UserIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";

type Props = {
  user: SessionUser;
};
const Profile = ({ user }: Props) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="focus:outline-none transition-transform duration-200 hover:scale-105 active:scale-95 block">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-sky-500/20 shadow-sm flex items-center justify-center bg-slate-100">
            {user.avatar ? (
              <img
                className="w-full h-full object-cover"
                src={user.avatar}
                alt={user.name}
              />
            ) : (
              <UserIcon className="w-5 h-5 text-slate-400" />
            )}
          </div>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-2 rounded-2xl border border-slate-100 shadow-2xl bg-white mt-2 z-50">
        {/* User Card Header */}
        <div className="px-3 py-2.5 mb-2 rounded-xl bg-slate-50 border border-slate-100/50 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
            {user.name[0].toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate">{user.name}</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Creator</p>
          </div>
        </div>
        
        {/* Navigation Items */}
        <div className="flex flex-col gap-0.5">
          <Link href="/user/posts" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50/50 transition-all duration-200">
            <ListBulletIcon className="w-4 h-4 text-slate-400" />
            <span>My Articles</span>
          </Link>
          <Link href="/user/create-post" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50/50 transition-all duration-200">
            <PencilSquareIcon className="w-4 h-4 text-slate-400" />
            <span>Create New Post</span>
          </Link>
          
          <div className="h-px bg-slate-100 my-1" />
          
          <a href="/api/auth/signout" className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50/50 transition-all duration-200">
            <ArrowRightStartOnRectangleIcon className="w-4 h-4 text-rose-400" />
            <span>Sign Out</span>
          </a>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default Profile;
