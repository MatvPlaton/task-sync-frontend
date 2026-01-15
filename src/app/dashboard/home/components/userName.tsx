import { ProfileCircle } from "iconsax-reactjs";
import { api } from "@/lib/axios";
import { useEffect, useState } from "react";

export default function UserName() {
  const [name, setName] = useState("");

  const parseName = (user: any) =>
    setName(user.name === "" ? user.email.split("@")[0] : user.name);

  useEffect(() => {
    api.get("/user/profile").then((data) => parseName(data.data.user));
  }, []);

  return (
    <div className="flex flex-row w-fit relative -top-15 left-10">
      <ProfileCircle variant="Bulk" size={64} color="#c6c6c6" />
      <div className="flex flex-col justify-center ml-4">
        <span className="text-sm"> Hello! </span>
        <span className="font-semibold text-"> {name} </span>
      </div>
    </div>
  );
}
