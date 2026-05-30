import { Post } from "@/lib/types/modelTypes";
import PostListItem from "./PostListItem";
import Pagination from "@/components/pagination";

type Props = {
  posts: Post[];
  currentPage: number;
  totalPages: number;
};

const PostList = ({ posts, currentPage, totalPages }: Props) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      {/* Sleek dashboard table header */}
      <div className="grid grid-cols-8 rounded-xl bg-slate-50/80 border border-slate-100/80 m-3 p-4 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        <div className="col-span-3 text-left px-4">Article</div>
        <div>Created At</div>
        <div>Status</div>
        <div>Likes</div>
        <div>Comments</div>
        <div className="text-right px-4">Actions</div>
      </div>

      <div className="space-y-1">
        {posts.map((post) => (
          <PostListItem post={post} key={post.id} />
        ))}
      </div>
      
      <div className="mt-8 flex justify-center">
        <Pagination {...{ currentPage, totalPages }} className="my-4" />
      </div>
    </div>
  );
};

export default PostList;
