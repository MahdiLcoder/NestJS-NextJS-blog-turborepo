import { PropsWithChildren } from "react";

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden px-4">
      {/* Background decoration blur blobs */}
      <div className="absolute top-1/4 left-1/4 w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-sky-500/5 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      {children}
    </div>
  );
};

export default AuthLayout;
