import { getPostLikeData, likePost, unLikePost } from "@/lib/actions/like";
import { SessionUser } from "@/lib/session";
import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as SolidHeartIcon } from "@heroicons/react/20/solid";
import { useMutation, useQuery } from "@tanstack/react-query";

type Props = {
  postId: number;
  user?: SessionUser;
};

const Like = (props: Props) => {
  const { data, refetch: refetchPostLikeData } = useQuery({
    queryKey: ["GET_POST_LIKE_DATA", props.postId],
    queryFn: async () => await getPostLikeData(props.postId),
  });

  const likeMutation = useMutation({
    mutationFn: () => likePost(props.postId),
    onSuccess: () => refetchPostLikeData(),
  });

  const unlikeMutation = useMutation({
    mutationFn: () => unLikePost(props.postId),
    onSuccess: () => refetchPostLikeData(),
  });

  return (
    <div className="flex items-center gap-2">
      {data?.userLikedPost ? (
        <button 
          onClick={() => unlikeMutation.mutate()}
          className="group flex items-center justify-center w-10 h-10 rounded-full bg-rose-50 text-rose-600 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <SolidHeartIcon className="w-5 h-5 text-rose-600 fill-rose-600 animate-pulse" />
        </button>
      ) : (
        <button 
          onClick={() => likeMutation.mutate()}
          className="group flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 text-slate-400 hover:text-rose-500 hover:bg-rose-50/50 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <HeartIcon className="w-5 h-5 transition-colors" />
        </button>
      )}
      <span className="text-slate-600 font-bold text-sm">{data?.likeCount} likes</span>
    </div>
  );
};

export default Like;
