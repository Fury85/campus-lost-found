import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PasswordField from "../components/auth/PasswordField";
import SocialButtons from "../components/auth/SocialButtons";

const Login = () => {
  useState({ name: "", email: "", password: "", confirm: "" });

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your account">
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(e) => e.preventDefault()}
      >
        <InputField
          id="email"
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="your@email.com"
        />
        <PasswordField />
        <Link to="#" className="self-end text-sm text-primary hover:underline">
          Forgot password?
        </Link>
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-primary py-3 text-sm font-bold text-white hover:opacity-90"
        >
          Sign In
        </button>
      </form>
      <SocialButtons />
      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <Link to="/register" className="font-bold text-primary">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
