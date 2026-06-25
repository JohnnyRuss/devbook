"use client";

import { login } from "@/lib/actions/auth.actions";
import { InputWrapper, TextField } from "./ui";
import Link from "next/link";

const Login: React.FC = () => {
  const onSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    await login(formData);
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <form onSubmit={onSubmit} className="flex flex-col gap-6 w-[500px]">
        <InputWrapper label="ელ.ფოსტა" htmlFor="email">
          <TextField name="email" id="email" />
        </InputWrapper>

        <InputWrapper label="პაროლი" htmlFor="password">
          <TextField name="password" type="password" id="password" />
        </InputWrapper>

        <button
          type="submit"
          className="bg-blue-500 text-white py-3 mt-4 rounded-lg"
        >
          შესვლა
        </button>

        <Link href={"/"} className="w-full text-center underline">
          მთავარი
        </Link>
      </form>
    </div>
  );
};

export default Login;
