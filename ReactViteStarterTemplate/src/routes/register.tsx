import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AxiosError } from "axios";
import { registerUser, type RegistrationPayload } from "../api/apiClient";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationPayload>({
    defaultValues: {
      username: "",
      email: "",
      password: "",
      firstName: "",
      lastName: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);

    try {
      await registerUser(values);
      setIsRegistered(true);
    } catch (error) {
      if (error instanceof AxiosError) {
        setServerError(
          error.response?.data?.message ??
            "Registration failed. Check the Keycloak and Spring services.",
        );
        return;
      }

      setServerError(
        "Registration failed. Check the Keycloak and Spring services.",
      );
    }
  });

  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-2xl rounded-lg border border-gray-200 bg-white p-6">
        <h1 className="mb-3 text-2xl font-semibold text-gray-900">
          Create an account
        </h1>
        <p className="mb-6 max-w-xl text-gray-600">
          Registration is handled by the Spring API through Keycloak admin APIs.
          Once created, the new account can sign in through the gateway.
        </p>

        {isRegistered ? (
          <div className="rounded-md border border-green-200 bg-green-50 p-4 text-green-900">
            <div className="mb-2 text-lg font-semibold">Account created</div>
            <p className="mb-4 text-sm text-green-800">
              The user exists in Keycloak. You can continue with the login flow
              now.
            </p>
            <Link
              to="/login"
              className="inline-flex rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Go to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
            <Field
              label="Username"
              error={errors.username?.message}
              input={
                <input
                  {...register("username", {
                    required: "Username is required",
                  })}
                  className={inputClassName}
                />
              }
            />
            <Field
              label="Email"
              error={errors.email?.message}
              input={
                <input
                  {...register("email", { required: "Email is required" })}
                  type="email"
                  className={inputClassName}
                />
              }
            />
            <Field
              label="First name"
              error={errors.firstName?.message}
              input={
                <input {...register("firstName")} className={inputClassName} />
              }
            />
            <Field
              label="Last name"
              error={errors.lastName?.message}
              input={
                <input {...register("lastName")} className={inputClassName} />
              }
            />
            <div className="md:col-span-2">
              <Field
                label="Password"
                error={errors.password?.message}
                input={
                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must contain at least 8 characters",
                      },
                    })}
                    type="password"
                    className={inputClassName}
                  />
                }
              />
            </div>

            {serverError ? (
              <div className="md:col-span-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {serverError}
              </div>
            ) : null}

            <div className="md:col-span-2 flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md bg-gray-900 px-4 py-2 font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Creating account..." : "Create account"}
              </button>
              <Link
                to="/login"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Already have an account?
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  input,
}: {
  label: string;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </span>
      {input}
      {error ? (
        <span className="mt-2 block text-sm text-red-600">{error}</span>
      ) : null}
    </label>
  );
}

const inputClassName =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-gray-900";
