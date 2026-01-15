import { ReactNode } from "react";
import Image from "next/image";
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div
        className="absolute left-3/5 w-[70px] -top-[30px] h-[70px] rounded-full
           bg-gradient-to-br from-[#EDF046] to-[#F0E946]
           blur-[50px]"
      ></div>

      <div
        className="absolute left-11/20 w-[70px] bottom-[30px] h-[70px] rounded-full
           bg-gradient-to-br from-[#EDF046] to-[#F0E946]
           blur-[50px]"
      ></div>

      <div
        className="absolute top-1/4 right-0
         w-[60px] h-[60px]
         rounded-full
         bg-gradient-to-br from-[#2555FF] to-[#2555FF]
         blur-[40px]"
      ></div>

      <div className="mt-28 flex flex-col items-center justify-center overflow-x-hidden">
        <div className="relative">
          <Image
            src="/auth/stopwatch.png"
            alt="stopwatch"
            width={40}
            height={0}
            className="ml-14 mb-8"
          />
          <div className="flex flex-row">
            <div className="flex flex-col">
              <Image
                src="/auth/chart.png"
                alt="chart"
                width={24}
                height={16}
                className="relative self-start ml-7 pt-14"
              />
              <div className="flex flex-row mt-auto mr-3">
                <Image
                  src="/auth/coffee.png"
                  alt="coffee"
                  width={24}
                  height={0}
                  className="relative mt-auto right-1 self-start"
                />

                <Image
                  src="/auth/vase.png"
                  alt="vase"
                  width={48}
                  height={0}
                  className="relative right-4 self-start"
                />
              </div>
            </div>
            <Image
              src="/auth/person.png"
              alt="person"
              width={200}
              height={0}
              className=""
            />
            <div className="flex flex-col">
              <Image
                src="/auth/calendar.png"
                alt="calendar"
                width={48}
                height={0}
                className="relative self-start bottom-6 left-0"
              />
              <Image
                src="/auth/notifications.png"
                alt="notifications"
                width={70}
                height={0}
                className="relative self-start right-14 mt-auto pb-20"
              />
            </div>
          </div>
          <div className="flex flex-row pt-4 pl-30 ">
            <div className="w-4 h-4 bg-[#FFD7E4] mt-14 rounded-full"></div>
            <div className="w-2 h-2 bg-[#A4E7F9] mt-18 ml-8 rounded-full"></div>
            <div className="w-4 h-4 bg-[#EAED2A] mt-10 ml-16 rounded-full"></div>
            <div className="w-2 h-2 bg-[#7FFCAA] ml-8 rounded-full"></div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
