import Link from "next/link";
import SignUpForm from "./_components/signUpForm";

const SignUpPage = () => {
  return (
    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl shadow-2xl backdrop-blur-md w-full max-w-md flex flex-col items-center text-white relative overflow-hidden group">
      {/* Ambient gradient line at the top */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-500" />
      
      <div className="flex flex-col items-center gap-1 mb-6">
        <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
          Create Account
        </h2>
        <p className="text-sm text-gray-400">Join our modern community</p>
      </div>

      <div className="w-full mb-6">
        <SignUpForm />
      </div>

      <div className="text-sm text-gray-400">
        Already have an account?{" "}
        <Link className="text-sky-400 hover:text-sky-300 font-semibold hover:underline" href={"/auth/signin"}>
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default SignUpPage;
