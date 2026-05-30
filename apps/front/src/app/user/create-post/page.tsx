import CreatePostContainer from "./_components/CreatePostContainer";

const CreatePostPage = () => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white border border-slate-100 shadow-xl rounded-2xl p-6 md:p-10">
        <div className="flex flex-col items-center gap-1.5 mb-8 text-center pb-6 border-b border-slate-100">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Create a New Post
          </h2>
          <p className="text-sm text-slate-400">
            Share your latest technical insights and creative tutorials with the community
          </p>
        </div>
        <CreatePostContainer />
      </div>
    </div>
  );
};

export default CreatePostPage;
