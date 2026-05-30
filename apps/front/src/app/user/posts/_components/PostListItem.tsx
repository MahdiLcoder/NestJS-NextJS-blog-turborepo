import { Post } from "@/lib/types/modelTypes";
import { CheckIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import PostActions from "./postActions";
import { Calendar, Heart, MessageSquare } from "lucide-react";

type Props = {
  post: Post;
};

const PostListItem = ({ post }: Props) => {
  return (
    <div className="grid grid-cols-8 items-center m-3 p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200/80 transition-all duration-300 text-center bg-white">
      {/* Article Image + Description Column */}
      <div className="flex items-center gap-4 col-span-3 text-left px-2">
        <div className="relative w-24 h-16 rounded-lg overflow-hidden border border-slate-100 flex-shrink-0 shadow-inner">
          <Image 
            src={post.thumbnail || "/no-image.png"} 
            alt={post.title} 
            fill 
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-1 min-w-0">
          <p className="text-sm font-bold text-slate-800 truncate hover:text-sky-600 transition-colors cursor-pointer">
            {post.title}
          </p>
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {post.content}
          </p>
        </div>
      </div>

      {/* Date Created Column */}
      <div className="flex justify-center items-center gap-1.5 text-xs text-slate-500 font-medium">
        <Calendar className="w-3.5 h-3.5 text-slate-400" />
        {new Date(post.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </div>

      {/* Status Column */}
      <div className="flex justify-center items-center">
        {post.published ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Published
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Draft
          </span>
        )}
      </div>

      {/* Likes Stats */}
      <div className="flex justify-center items-center gap-1 text-slate-600 text-sm font-semibold">
        <Heart className="w-4 h-4 text-rose-500 fill-rose-50/20" />
        {post._count.likes}
      </div>

      {/* Comments Stats */}
      <div className="flex justify-center items-center gap-1 text-slate-600 text-sm font-semibold">
        <MessageSquare className="w-4 h-4 text-sky-500 fill-sky-50/20" />
        {post._count.comments}
      </div>

      {/* Actions */}
      <div className="flex justify-end items-center px-2">
        <PostActions postId={post.id} />
      </div>
    </div>
  );
};

export default PostListItem;
