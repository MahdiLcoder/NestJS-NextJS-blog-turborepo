import SubmitButton from "@/components/SubmitButton";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { saveComment } from "@/lib/actions/commentActions";
import { SessionUser } from "@/lib/session";
import { CommentEntity } from "@/lib/types/modelTypes";
import { cn } from "@/lib/utils";
import { Dialog } from "@radix-ui/react-dialog";
import { RefetchOptions, QueryObserverResult } from "@tanstack/react-query";
import { useActionState, useEffect } from "react";

type Props = {
  postId: number;
  user: SessionUser;
  className?: string;
  refetch: (options?: RefetchOptions) => Promise<
    QueryObserverResult<
      {
        comments: CommentEntity[];
        count: number;
      },
      Error
    >
  >;
};

const AddComment = (props: Props) => {
  const [state, action] = useActionState(saveComment, undefined);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message)
      toast({
        title: state?.ok ? "Success" : "Oops!",
        description: state?.message,
      });
    if (state?.ok) props.refetch();
  }, [state]);

  return (
    <Dialog open={state?.open}>
      <DialogTrigger asChild>
        <Button className="px-5 py-2.5 bg-sky-50 hover:bg-sky-100 text-sky-600 hover:text-sky-700 border border-sky-100 font-semibold rounded-xl text-sm transition-all duration-200 shadow-sm">
          Leave Your Comment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-2xl border border-slate-100 shadow-2xl p-6 bg-white">
        <DialogTitle className="text-xl font-black text-slate-900 tracking-tight mb-4">
          Write Your Comment
        </DialogTitle>
        <form action={action} className={cn("flex flex-col gap-4", props.className)}>
          <input hidden name="postId" defaultValue={props.postId} />
          
          <div>
            <Label htmlFor="content" className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-2 block">
              Your Comment
            </Label>
            <div className="border border-slate-200 rounded-2xl overflow-hidden focus-within:border-sky-500 focus-within:ring-4 focus-within:ring-sky-500/10 transition-all duration-200 bg-white">
              <Textarea
                className="border-none active:outline-none focus-visible:ring-0 shadow-none px-4 py-3 text-slate-700 placeholder-slate-400 resize-none min-h-[100px]"
                name="content"
                placeholder="Share your thoughts about this article..."
              />
              {!!state?.errors?.content && (
                <p className="text-red-500 text-xs px-4 pb-2 animate-shake">
                  {state.errors.content}
                </p>
              )}
              <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-400">
                  Writing as <span className="font-bold text-slate-700">{props.user.name}</span>
                </span>
                <SubmitButton className="bg-sky-600 hover:bg-sky-500 text-white rounded-xl shadow-md font-semibold text-xs py-1.5 px-3">
                  Publish
                </SubmitButton>
              </div>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddComment;
