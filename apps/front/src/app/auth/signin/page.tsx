import Link from "next/link";
import SignInForm from "./_components/signInForm";
import { BACKEND_URL } from "@/lib/constants";

const SignInPage = () => {
  return (
    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl shadow-2xl backdrop-blur-md w-full max-w-md flex flex-col items-center text-white relative overflow-hidden group">
      {/* Ambient gradient line at the top */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-500" />
      
      <div className="flex flex-col items-center gap-1 mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p className="text-sm text-gray-400">Sign in to manage your blog</p>
      </div>

      <div className="w-full mb-4">
        <SignInForm />
      </div>

      <div className="flex flex-col items-center gap-4 w-full mt-2">
        <Link href={"/auth/forgot"} className="text-xs text-sky-400 hover:text-sky-300 hover:underline transition duration-200">
          Forgot Your Password?
        </Link>
        
        {/* Divider */}
        <div className="flex items-center w-full gap-3 text-xs text-gray-500 uppercase tracking-widest my-2">
          <div className="h-px bg-white/10 flex-grow" />
          <span>Or</span>
          <div className="h-px bg-white/10 flex-grow" />
        </div>

        {/* Beautiful Custom Google Button */}
        <a
          href={`${BACKEND_URL}/auth/google/login`}
          className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm font-semibold rounded-xl text-gray-200 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.478 0-6.3-2.823-6.3-6.3 0-3.478 2.822-6.3 6.3-6.3 1.637 0 3.129.63 4.26 1.644l3.078-3.078C19.112 2.502 15.897 1 12.24 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.898 0 10.428-4.148 10.428-10.536 0-.62-.058-1.22-.168-1.659H12.24z"
            />
          </svg>
          Sign In With Google
        </a>

        <div className="text-sm text-gray-400 mt-2">
          New here?{" "}
          <Link className="text-sky-400 hover:text-sky-300 font-semibold hover:underline" href={"/auth/signup"}>
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
