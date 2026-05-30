import { fetchPostById } from "@/lib/actions/postActions";
import UpdatePostContainer from "./_components/UpdatePostContainer";

type Props = {
  params: {
    id: string;
  };
};

const UpdatePostPage = async (props: Props) => {
  const params = await props.params;
  const post = await fetchPostById(parseInt(params.id));
  
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white border border-slate-100 shadow-xl rounded-2xl p-6 md:p-10">
        <div className="flex flex-col items-center gap-1.5 mb-8 text-center pb-6 border-b border-slate-100">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Update Your Post
          </h2>
          <p className="text-sm text-slate-400">
            Refine your post's content, keywords, and publication status to keep your audience up to date
          </p>
        </div>
        <UpdatePostContainer post={post} />
      </div>
    </div>
  );
};

export default UpdatePostPage;
