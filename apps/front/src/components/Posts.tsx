import { Post } from "@/lib/types/modelTypes";
import PostCard from "./postCard";
import Pagination from "./pagination";

type Props = {
  posts: Post[];
  currentPage: number;
  totalPages: number;
};

const Posts = (props: Props) => {
  return (
    <section id="posts" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <span className="text-sky-500 text-xs font-bold uppercase tracking-widest block mb-2">
          Featured Publications
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
          Latest Publications
        </h2>
        <div className="h-1 mx-auto bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 w-24 rounded-full mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {props.posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Pagination
          currentPage={props.currentPage}
          totalPages={props.totalPages}
        />
      </div>
    </section>
  );
};

export default Posts;
