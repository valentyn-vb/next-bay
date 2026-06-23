"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerUser } from "@/lib/auth/registerAction";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type FormValues = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<FormValues>();

  const router = useRouter();

  async function onSubmit(data: FormValues) {
    try {
      await registerUser({
        username: data.email,
        password: data.password,
      });

      router.push("/sign-in");
    } catch (error) {
      toast.error((error as Error).message);
    }
  }
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create new account</CardTitle>
        <CardDescription>
          Enter your email and password below to register
        </CardDescription>
        <CardAction>
          <Button
            nativeButton={false}
            variant="link"
            render={<Link href={"/sign-in"}></Link>}
          >
            Sign up
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form id="sign-up-form" onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                aria-invalid={!!errors.email}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
              />
              <FieldError errors={[errors.email]} />
            </Field>
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                type="password"
                aria-invalid={!!errors.password}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password should be at least 8 character",
                  },
                })}
              />
              <FieldError errors={[errors.password]} />
            </Field>
            <Field data-invalid={!!errors.confirmPassword}>
              <FieldLabel htmlFor="repeat-password">Repeat Password</FieldLabel>
              <Input
                id="repeat-password"
                type="password"
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword", {
                  required: "Password is required",
                  validate: (value) => {
                    if (getValues("password") != value) {
                      return "Your passwords do no match";
                    }
                  },
                })}
              />
              <FieldError errors={[errors.confirmPassword]} />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" form="sign-up-form" className="w-full">
          Create account
        </Button>
      </CardFooter>
    </Card>
  );
}
