"use client";
import Link from "next/link";
import { doCredentialLogin } from "../action";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState<string>("");

  async function onSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const formData = new FormData(event.currentTarget);
      const response = await doCredentialLogin(formData);

      if (response?.error) {
        const message = response.error.message || "An error occurred";
        setError(message);
      } else {
        /*router.replace("/Unauthenticated");
        router.refresh(); */
        window.location.href = "/Unauthenticated";
      }
    } catch (e: any) {
      console.error(e);
      setError("Check your Credentials");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 -translate-y-15"> 
      <div className="form_card">
       <h1 className="form_title">Login</h1>
      {error && <div className="text-lg text-red-500">{error}</div>}
      <form onSubmit={onSubmit} className="form_self">
        <div className="flex flex-col">
          <label htmlFor="email" className="label">
            Email Address
          </label>
          <input
            className="input"
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="label">
            Password
          </label>
          <input
            className="input"
            type="password"
            name="password"
            id="password"
            placeholder="Password"
            required
          />
        </div>



  <button
    type="submit"
    className="form_btn"
  >
    Login
  </button>
</form>

      <p className="my-3 text-center">
        Don't you have an account?
        <Link href="/signup" className="mx-2 underline">Signup</Link>
      </p>
    </div>
    </div>
  );
};

export default LoginForm;
