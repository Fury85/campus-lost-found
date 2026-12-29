import { Link } from "react-router-dom";
import { Mail, User } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PasswordField from "../components/auth/PasswordField";
import SocialButtons from "../components/auth/SocialButtons";
import { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm) {
      console.error("Both Password are not same");
      return;
    }
    console.log(formData);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to report and find lost items"
    >
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(e) => e.preventDefault()}
      >
        <InputField
          id="name"
          label="Name"
          icon={User}
          type="text"
          placeholder="John Doe"
          value={formData.name}
        />

        <InputField
          id="email"
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="your@email.com"
          value={formData.email}
        />

        <PasswordField
          id="password"
          label="Password"
          value={formData.password}
        />
        <PasswordField
          id="confirm"
          label="Confirm Password"
          value={formData.confirm}
        />
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-primary py-3 text-sm font-bold text-white hover:opacity-90"
        >
          Sign Up
        </button>
      </form>

      <SocialButtons />
      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-primary">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
