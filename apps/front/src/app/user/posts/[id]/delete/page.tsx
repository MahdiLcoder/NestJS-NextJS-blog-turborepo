import SubmitButton from "@/components/SubmitButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { deletePost, fetchPostById } from "@/lib/actions/postActions";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { redirect } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const DeletePostPage = async (props: Props) => {
  const params = await props.params;
  const post = await fetchPostById(+params.id);

  const formAction = async (formData: FormData) => {
    "use server";
    await deletePost(+params.id);
    redirect("/user/posts");
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 py-12">
      <Card className="border border-slate-100 shadow-2xl rounded-2xl p-6 overflow-hidden bg-white">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="flex items-center gap-3 font-black text-2xl text-slate-900">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 text-rose-500">
              <ExclamationTriangleIcon className="w-5 h-5" />
            </div>
            Delete Article
          </CardTitle>
        </CardHeader>
        
        <CardDescription className="p-0 text-slate-500 leading-relaxed text-sm">
          This action is permanent and cannot be undone. It will remove your post and its associated metadata from the database forever.
          
          <div className="my-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-1">
              Article to Delete
            </p>
            <p className="font-bold text-slate-800 text-base leading-snug truncate">
              {post.title}
            </p>
          </div>
        </CardDescription>

        <CardContent className="p-0 mt-6 pt-4 border-t border-slate-100">
          <form action={formAction} className="flex justify-end gap-3">
            <Button variant={"outline"} className="rounded-xl border-slate-200 hover:bg-slate-50 transition font-medium" asChild>
              <Link href={"/user/posts"}>Cancel</Link>
            </Button>
            <SubmitButton variant={"destructive"} className="rounded-xl bg-rose-600 hover:bg-rose-500 font-semibold shadow-lg shadow-rose-600/10">
              Delete Forever
            </SubmitButton>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeletePostPage;
