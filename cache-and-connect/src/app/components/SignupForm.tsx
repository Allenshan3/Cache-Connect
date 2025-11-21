 "use client";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import Link from 'next/link';

const SignupForm = () => {
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    try {
      const formData = new FormData(event.currentTarget);

      const username = formData.get("username") as string | null;
      const email = formData.get("email") as string | null;
      const password = formData.get("password") as string | null;

      if (!username || !email || !password) {
        throw new Error("All fields are required.");
      }

      const response = await fetch(`/api/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      if (response.status === 201) {
        router.push("/Unauthenticated");
      } else {
        // const error = await response.text();
        // console.log(`Signup failed: Error:${error}`);
        console.log(`Failed to register: ${response.statusText}`);
      }
    } catch (e: any) {
      console.log(e.message || "An error occurred during registration.");
    }
  }

  return (
    <>
        <div className="min-h-screen flex items-center justify-center bg-gray-100 -translate-y-15"> 
            <div className="form_card">
                <h1 className="form_title">Signup</h1>
                <form
                  onSubmit={handleSubmit}
                  className="form_self"
                >
                <div className="flex flex-col">
                  <label htmlFor="username" className="label">
                  Username
                  </label>
                  <input
                    className="input"
                    type="text"
                    name="username"
                    id="username"
                    placeholder="name"
                    required
                  />
                </div>

                <div className="flex flex-col">
                <label htmlFor="email" className="label">
                  Email Address
                  </label>
                  <input
                    className="input"
                    type="email"
                    name="email"
                    id="email"
                    placeholder="yourname@mail.com"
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
                    placeholder="********"
                    required
                  />
                </div>

            <button
              type="submit"
              className="form_btn"
              >
              Signup
              </button>
            </form>
            <p className="my-3 text-center">
                  Already have an account?
                  <Link href="/" className="mx-2 underline">Login</Link>
                </p>
      </div>
     </div>
    </>
  );
};

export default SignupForm;