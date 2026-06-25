"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type TextFieldT = {
  id?: string;
  name: string;
  type?: "text" | "password";
};

const TextField: React.FC<TextFieldT> = (props) => {
  const { type = "text", id, name } = props;

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="h-12 border border-blue-500 rounded-lg px-2 py-1 flex items-center gap-1">
      <input
        id={id}
        name={name}
        type={!showPassword ? type : "text"}
        className="h-full w-full outline-none"
      />

      {type === "password" && (
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="flex items-center justify-center text-xl"
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      )}
    </div>
  );
};

export default TextField;
