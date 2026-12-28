import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";

const inputClass =
  "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const socialClass =
  "flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-gray-200 py-2.5 text-sm font-semibold text-slate-800 hover:bg-gray-50";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10">
      <div className="mx-auto flex max-w-4xl items-center justify-center gap-10">
        <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
          <div className="grid grid-cols-2 border-b border-gray-200 text-center text-sm font-semibold">
            <Link
              to="/login"
              className="-mb-px border-b-2 border-primary pb-3 text-primary"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="pb-3 text-gray-600 hover:text-primary"
            >
              Sign Up
            </Link>
          </div>

          <h1 className="mt-7 text-2xl font-bold text-slate-900">
            Welcome Back
          </h1>
          <p className="mt-1 text-sm text-gray-500">Sign in to your account</p>

          <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex gap-4">
              <Mail size={20} className="mt-9 text-slate-700" />
              <div className="flex-1">
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className={inputClass}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-4 flex gap-4">
              <LockKeyhole size={20} className="mt-9 text-slate-700" />
              <div className="flex-1">
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-medium"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`${inputClass} pr-10`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/3 right-3 cursor-pointer text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-3 text-right">
              <Link to="#" className="text-sm text-primary hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="mt-5 w-full cursor-pointer rounded-lg bg-primary py-3 text-sm font-bold text-white hover:opacity-90"
            >
              Sign In
            </button>

            <div className="my-5 flex items-center gap-4 text-xs text-gray-500">
              <span className="h-px flex-1 bg-gray-200" />
              or continue with
              <span className="h-px flex-1 bg-gray-200" />
            </div>

            <div className="flex flex-col gap-3">
              <button type="button" className={socialClass}>
                Continue with Google
              </button>
              <button type="button" className={socialClass}>
                <Mail size={18} />
                Continue with University Email
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-primary">
              Sign up
            </Link>
          </p>
        </section>

        <section className="hidden w-80 md:block">
          <img src="/login-image.png" alt="" className="mx-auto w-64" />
          <h2 className="mt-6 text-2xl font-bold text-slate-900">
            A Safer &amp; More Connected Campus
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Report, find and return lost items. Together we make our campus
            better.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Login;
