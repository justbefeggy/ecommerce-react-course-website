import { useState } from "react"
import { useForm } from "react-hook-form"

const Auth = () => {
  const [mode, setMode] = useState("signup")

  const {register, handleSubmit, formState: {errors},} = useForm();

  function onSubmit (){
    alert("User has submitted")
  }


  


  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Auth Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              {mode === "signup" ? "Create an Account" : "Welcome Back"}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              {mode === "signup"
                ? "Sign up to start shopping with ShopHub"
                : "Log in to continue shopping"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email
              </label>

              <input
                type="email"
                id="email"
                {...register("email", {required: "Email is required"})}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
              {errors.email && <span className="text-red-600">{errors.email.message}</span>}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Password
              </label>

              <input
                type="password"
                id="password"
                {...register("password", {required: "Password is required",
                                          minLength: {
                                            value: 6,
                                            message: "Password must be more than 6 characters"
                                          },
                                          maxLength: {
                                            value: 12,
                                            message: "Password must be less than 12 characters"
                                          },
                })}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
              />
              {errors.password && <span className="text-red-600">{errors.password.message}</span>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-lg bg-gray-900 px-4 py-3 font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98]"
            >
              {mode === "signup" ? "Sign Up" : "Log In"}
            </button>

          </form>

          {/* Switch Mode */}
          <div className="mt-6 text-center text-sm text-gray-500">
            {mode === "signup" ? (
              <p>
                Already have an account?{" "}
                <span
                  onClick={() => setMode("login")}
                  className="cursor-pointer font-semibold text-gray-900 hover:underline"
                >
                  Log in
                </span>
              </p>
            ) : (
              <p>
                Don't have an account?{" "}
                <span
                  onClick={() => setMode("signup")}
                  className="cursor-pointer font-semibold text-gray-900 hover:underline"
                >
                  Sign Up
                </span>
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Auth