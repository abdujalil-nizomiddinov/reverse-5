import React, { useEffect, useState } from "react";
import { Form, Link, useActionData } from "react-router-dom";
import FormInput from "../components/FormInput";
import Alert from "../components/Alert";
import { IoLogIn } from "react-icons/io5";
import Loading from "../components/Loading";
import { useLogin } from "../hooks/useLogin";
import { useResetPassword } from "../hooks/useResetPassword";

// eslint-disable-next-line react-refresh/only-export-components
export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  if (data.emailRecovery) {
    return { emailRecovery: data.emailRecovery };
  }

  if (!data.email?.trim()) {
    return { error: "Email maydonini to‘ldiring !!!" };
  }

  if (!data.password?.trim()) {
    return { error: "Password maydonini to‘ldiring !!!" };
  }

  console.log(data);
  return data;
}

export default function Login() {
  const [alert, setAlert] = useState(null);
  const [forgotPassword, setForgotPassword] = useState(false);
  const data = useActionData();
  const { _login, isPending, error } = useLogin();
  const { resetPassword } = useResetPassword();

  useEffect(() => {
    if (data) {
      if (data.error) {
        setAlert({ message: data.error, type: "error" });
      } else if (data.emailRecovery) {
        resetPassword(data.emailRecovery);
        setForgotPassword(false);
        setAlert({ message: "Check your email !!!", type: "success" });
      } else {
        _login(data.email, data.password);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md bg-black border border-[lime] rounded-2xl p-8 shadow-lg drop-shadow-[0_0_15px_#00ff00]">
        <h1 className="text-2xl animate-pulse font-mono text-[lime] mb-6 text-center relative flex items-center justify-center gap-2 mr-2">
          <IoLogIn /> Login
        </h1>

        {!forgotPassword ? (
          <Form method="post" className="space-y-5">
            <FormInput
              label="Enter email:"
              name="email"
              type="email"
              placeholder="email@example.com"
            />
            <FormInput
              label="Enter password:"
              name="password"
              type="password"
              placeholder="••••••••"
            />

            <button
              type="submit"
              className="w-full py-2 bg-black border-[lime] text-[lime] cursor-pointer font-mono
            border-2 border-t-transparent border-l-transparent border-r-transparent px-4 p-1  hover:border-b-transparent hover:border-l-[lime] hover:border-r-[lime] hover:animate-pulse active:scale-x-95 tracking-[10px] transition-all duration-300
            "
            >
              Submit
            </button>
          </Form>
        ) : (
          <Form method="post" className="space-y-5">
            <FormInput
              label="Enter email:"
              name="emailRecovery"
              type="email"
              placeholder="email@example.com"
            />
            <button
              type="submit"
              className="w-full py-2 bg-black border-[lime] text-[lime] cursor-pointer font-mono
            border-2 border-t-transparent border-l-transparent border-r-transparent px-4 p-1  hover:border-b-transparent hover:border-l-[lime] hover:border-r-[lime] hover:animate-pulse active:scale-x-95 tracking-[10px] transition-all duration-300
            "
            >
              Submit
            </button>
          </Form>
        )}

        {!forgotPassword ? (
          <div className="flex flex-col gap-1 items-center justify-center text-xs cursor-pointer text-green-400 font-mono mt-6">
            <p className="text-center flex gap-2 items-center justify-center mt-6">
              Hali hisob yo‘qmi ?
              <Link
                to="/register"
                className="underline !text-yellow-500 animate-pulse"
              >
                Register
              </Link>
            </p>
            <button
              onClick={() => setForgotPassword(!forgotPassword)}
              className="underline !text-yellow-500 animate-pulse cursor-pointer"
            >
              Parol tiklash ?
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1 items-center justify-center text-xs cursor-pointer text-green-400 font-mono mt-6">
            <button
              onClick={() => setForgotPassword(!forgotPassword)}
              className="underline !text-yellow-500 animate-pulse cursor-pointer"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
      {isPending && <Loading />}

      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}
      {error && <Alert message={error} type="error" onClose={() => {}} />}
    </div>
  );
}
