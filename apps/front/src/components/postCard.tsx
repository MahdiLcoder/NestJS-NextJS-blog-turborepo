import { Post } from "@/lib/types/modelTypes";
import Image from "next/image";
import Link from "next/link";

type Props = Partial<Post>;

const PostCard = ({
  id,
  title,
  slug,
  thumbnail,
  content,
  createdAt,
}: Props) => {
  return (
    <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Aspect Ratio Image Frame */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-50 shadow-inner">
        <Image 
          src={thumbnail ?? "/no-image.png"} 
          alt={title ?? ""} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Subtle hover gradient filter */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800 group-hover:text-sky-600 transition-colors line-clamp-2 leading-snug break-words">
            {title}
          </h3>
          <p className="mt-3 text-slate-500 text-sm leading-relaxed break-words line-clamp-3">
            {content}
          </p>
        </div>

        {/* Footer Info Line */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-50">
          <span className="text-xs text-slate-400 font-medium">
            {new Date(createdAt ?? "").toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <Link
            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 hover:text-sky-500 transition-colors"
            href={`/blog/${slug}/${id}`}
          >
            Read Article
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
