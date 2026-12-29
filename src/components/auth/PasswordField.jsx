import { useState } from "react";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";
import InputField from "./InputField";

const PasswordField = ({
  id = "password",
  label = "Password",
  value,
  onChange,
}) => {
  const [show, setShow] = useState(false);

  return (
    <InputField
      id={id}
      label={label}
      value={value}
      onChange={onChange}
      icon={LockKeyhole}
      type={show ? "text" : "password"}
      placeholder="••••••••"
      rightElement={
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      }
    />
  );
};

export default PasswordField;
