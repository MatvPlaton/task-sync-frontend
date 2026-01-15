import { login } from "@/lib/auth";
import StartButton from "../components/startButton";
import Link from "next/link";

export default function Login() {
  return (
    <>
      <div className="font-lexent font-semibold mt-4 text-[3rem] text-[#24252C]">
        {" "}
        Login{" "}
      </div>

      <form action={login}>
        <div className="flex flex-col gap-4 pt-4 pb-2 w-fit">
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            autoComplete="email-login"
            className="auth-input"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            autoComplete="pass-login"
            className="auth-input"
          />
        </div>

        <StartButton />
      </form>

      <Link
        className="text-[#5F33E1] font-lexend text-[1.3rem] pt-2 cursor-pointer hover:font-semibold"
        href={"/auth/registration"}
      >
        {" "}
        Registration{" "}
      </Link>
    </>
  );
}
