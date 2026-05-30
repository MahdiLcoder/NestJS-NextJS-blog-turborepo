import { fetchPostById } from "@/lib/actions/postActions";
import Image from "next/image";
import SanitizedContent from "./_components/SanitizedContent";
import Comments from "./_components/comments";
import { getSession } from "@/lib/session";
import Like from "./_components/like";

type Props = {
  params: {
    id: string;
  };
};

const PostPage = async ({ params }: Props) => {
  const postId = (await params).id;
  const post = await fetchPostById(+postId);
  const session = await getSession();

  return (
    <main className="max-w-4xl mx-auto px-4 py-12 md:py-20 mt-16">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-slate-900 tracking-tight leading-tight">
        {post.title}
      </h1>

      {/* Modern Author Info Panel */}
      <div className="flex items-center gap-3.5 mb-10 pb-8 border-b border-slate-100">
        <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500 text-white flex items-center justify-center font-bold text-lg shadow-sm">
          {post.author.name[0].toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">By {post.author.name}</p>
          <p className="text-xs text-slate-400">
            Published on {new Date(post.createdAt).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Grand Full-Width Banner Image */}
      <div className="relative w-full aspect-[21/9] mb-12 overflow-hidden rounded-2xl shadow-xl border border-slate-100 group">
        <Image
          src={post.thumbnail ?? "/no-image.png"}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          priority
        />
      </div>

      {/* Main Post Content */}
      <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-lg mb-12">
        <SanitizedContent content={post.content} />
      </div>

      {/* Like and Engagement Area */}
      <div className="flex items-center justify-between border-y border-slate-100 py-6 mb-12">
        <div className="flex items-center gap-2">
          <Like postId={post.id} user={session?.user} />
        </div>
      </div>

      {/* Comments Section Container */}
      <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-6 md:p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          Discussion
        </h3>
        <Comments user={session?.user} postId={post.id} />
      </div>
    </main>
  );
};

export default PostPage;
