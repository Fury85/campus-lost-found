import { NavLink } from "react-router-dom";

const tabClass = ({ isActive }) =>
  `-mb-px border-b-2 pb-3 ${
    isActive ? "border-primary text-primary" : "border-transparent text-gray-600"
  }`;

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10">
    <div className="mx-auto flex max-w-4xl items-center justify-center gap-10">
      <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <div className="grid grid-cols-2 border-b border-gray-200 text-center text-sm font-semibold">
          <NavLink to="/login" className={tabClass}>Login</NavLink>
          <NavLink to="/register" className={tabClass}>Sign Up</NavLink>
        </div>
        <h1 className="mt-7 text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
        {children}
      </section>
        <section className="hidden w-80 md:block">
          <img src="/login-image.png" alt="" className="mx-auto w-64" />
          <h2 className="mt-6 text-2xl font-bold text-slate-900">
            A Safer &amp; More Connected Campus
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Report, find and return lost items. Together we make our campus better.
          </p>
        </section>
    </div>
  </div>
);

export default AuthLayout;
