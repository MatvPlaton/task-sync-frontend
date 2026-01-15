"use client";
import { Home } from "iconsax-reactjs";
import { Calendar } from "iconsax-reactjs";
import { DocumentText } from "iconsax-reactjs";
import { Profile2User } from "iconsax-reactjs";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

export default function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="flex justify-center w-full mt-8">
      <div className="flex w-fit rounded-2xl bg-[#EEE9FF]">
        <Home
          size="40"
          onClick={() => router.push("/dashboard/home")}
          variant={isActive("/dashboard/home") ? "Bold" : "Bulk"}
          color="#5F33E1"
          className={`mx-4 my-2 cursor-pointer ${
            isActive("/dashboard/home")
              ? "filter drop-shadow-[0_4px_10px_rgba(95,51,225,0.6)]"
              : ""
          }`}
        />

        <Calendar
          size="40"
          onClick={() => router.push("/dashboard/tasks")}
          variant={isActive("/dashboard/tasks") ? "Bold" : "Bulk"}
          color="#5F33E1"
          className={`mx-4 my-2 cursor-pointer ${
            isActive("/dashboard/tasks")
              ? "filter drop-shadow-[0_4px_10px_rgba(95,51,225,0.6)]"
              : ""
          }`}
        />

        <DocumentText
          size="40"
          onClick={() => router.push("/dashboard/timeBlocking")}
          variant={isActive("/dashboard/timeBlocking") ? "Bold" : "Bulk"}
          color="#5F33E1"
          className={`mx-4 my-2 cursor-pointer ${
            isActive("/dashboard/timeBlocking")
              ? "filter drop-shadow-[0_4px_10px_rgba(95,51,225,0.6)]"
              : ""
          }`}
        />

        <Profile2User
          size="40"
          onClick={() => router.push("/dashboard/menu")}
          variant={
            isActive("/dashboard/menu") || isActive("/dashboard/settings")
              ? "Bold"
              : "Bulk"
          }
          color="#5F33E1"
          className={`mx-4 my-2 cursor-pointer ${
            isActive("/dashboard/menu") || isActive("/dashboard/settings")
              ? "filter drop-shadow-[0_4px_10px_rgba(95,51,225,0.6)]"
              : ""
          }`}
        />
      </div>
    </div>
  );
}
