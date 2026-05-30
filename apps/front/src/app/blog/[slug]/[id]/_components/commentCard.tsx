import { CommentEntity } from "@/lib/types/modelTypes";
import { UserIcon } from "@heroicons/react/20/solid";

type Props = {
  comment: CommentEntity;
};

const CommentCard = ({ comment }: Props) => {
  return (
    <div className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm flex flex-col gap-3.5">
      <div className="flex gap-2.5 text-slate-500 items-center">
        <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-100 flex items-center justify-center bg-slate-50">
          {comment.author.avatar ? (
            <img 
              src={comment.author.avatar} 
              alt={comment.author.name} 
              className="w-full h-full object-cover" 
            />
          ) : (
            <UserIcon className="w-4 h-4 text-slate-400" />
          )}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-800 leading-none">{comment.author.name}</p>
          <p className="text-[10px] text-slate-400 mt-1 font-medium">
            {new Date(comment.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
      <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">{comment.content}</p>
    </div>
  );
};

export default CommentCard;
