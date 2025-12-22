import Image from "next/image"
import Link from "next/link"

export default function StartButton(props: {href: string}) {
    return <Link className="w-[calc(10vw+15rem)] h-[75px] flex items-center justify-center relative
              mt-8
             bg-[#5F33E1]
             rounded-3xl
             text-white text-[1.7rem] font-semibold
             shadow-md
             transition-all duration-200
             hover:brightness-110
             active:scale-[0.98]"
             style={{
              clipPath: "ellipse(95% 50% at 50% 50%)"
             }}
             href={`/auth/${props.href}`}
>
  <span className="absolute mx-auto"> Let’s Start </span>
  
  <Image src="/auth/arrow.png" 
  alt="arrow" 
  width={30} 
  height={30}
  className="ml-auto mr-4"
  />
</Link>
}