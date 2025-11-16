import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Link, useActionData, useNavigation, useSearchParams } from "@remix-run/react";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { register as registerUser } from "~/utils/auth.server";
import { getUserId } from "~/utils/session.server";

export async function loader({ request }: LoaderFunctionArgs) {
  const userId = await getUserId(request);
  if (userId) {
    return redirect("/");
  }
  return json({});
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");
  const redirectTo = (formData.get("redirectTo") as string | null) ?? "/";

  if (typeof email !== "string" || typeof password !== "string") {
    return json({ error: "Invalid form submission" }, { status: 400 });
  }

  if (password.length < 8) {
    return json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  try {
    return await registerUser(email, password, request);
  } catch (error) {
    if (error instanceof Response) return error;
    console.error(error);
    return json({ error: "Unable to create account" }, { status: 500 });
  }
}

type RegisterValues = {
  email: string;
  password: string;
};

export default function RegisterRoute() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/";
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterValues>({
    defaultValues: { email: "", password: "" }
  });

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-10">
      <div className="rounded-2xl bg-white p-8 shadow-md border border-gray-200 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase text-brand-700">Join the list</p>
          <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
          <p className="text-sm text-gray-600">Save your favorites and sync them across devices.</p>
        </div>

        {actionData?.error ? (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{actionData.error}</p>
        ) : null}

        <Form
          ref={formRef}
          method="post"
          className="space-y-4"
          onSubmit={handleSubmit((_, event) => {
            event?.preventDefault();
            formRef.current?.submit();
          })}
          replace
        >
          <input type="hidden" name="redirectTo" value={redirectTo} />
          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500"
              {...register("email", { required: "Email is required" })}
              name="email"
            />
            {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-brand-500"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Min length is 8 characters" }
              })}
              name="password"
            />
            {errors.password ? <p className="text-xs text-red-600">{errors.password.message}</p> : null}
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:opacity-60"
            disabled={navigation.state === "submitting"}
          >
            {navigation.state === "submitting" ? "Creating account…" : "Create account"}
          </button>
        </Form>

        <p className="text-sm text-gray-600">
          Already have an account? {" "}
          <Link to={`/login?redirectTo=${encodeURIComponent(redirectTo)}`} className="text-brand-700 font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
