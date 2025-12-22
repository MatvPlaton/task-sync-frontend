import Link from "next/link";
import StartButton from "../components/startButton";
import InputField from "../components/inputField";

export default function Login() {
    return <> 
    <div className="font-lexent font-semibold mt-4 text-[3rem] text-[#24252C]"> Login </div>
    <div className="flex flex-col gap-4 pt-4 pb-2 w-3/10"> 
    <InputField placeholder="Email" />
    <InputField placeholder="Password" />
    </div>
    <StartButton href="/"/>
    <Link className="text-[#5F33E1] font-lexend text-[1.3rem] pt-2 cursor-pointer hover:font-semibold" 
          href={"/auth/registration"} > Registration </Link>
    </>
}