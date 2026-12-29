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

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm) {
      setErrorMessage("Both Passwords are not same");
      return;
    }

    setErrorMessage("");
    console.log(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to report and find lost items"
    >
      <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <InputField
          id="name"
          label="Name"
          icon={User}
          type="text"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
        />

        <InputField
          id="email"
          label="Email address"
          icon={Mail}
          type="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
        />

        <PasswordField
          id="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <PasswordField
          id="confirm"
          label="Confirm Password"
          value={formData.confirm}
          onChange={handleChange}
        />

        {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}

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
