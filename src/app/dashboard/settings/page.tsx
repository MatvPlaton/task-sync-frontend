export default function Settings() {
  return (
    <div className="flex flex-col">
      <div className="w-fit mx-auto mt-16 font-lexend">
        <span className="text-[2.5rem] font-semibold"> Profile </span>

        <div className="grid grid-cols-2 grid-rows-2 gap-4 gap-x-8 mt-4 text-[1.4rem]">
          <input
            placeholder="Email"
            className="rounded-2xl pl-5 pr-14 py-2 pb-3
            transition-shadow duration-300 ease-in-out focus:shadow-indigo-500/20 focus:shadow-xl 
            border-2 border-[#5F33E1] focus:outline-none "
          />

          <input
            placeholder="Password"
            className="rounded-2xl pl-5 py-2 pb-3
            transition-shadow duration-300 ease-in-out focus:shadow-indigo-500/20 focus:shadow-xl  
            border-2 border-[#5F33E1] focus:outline-none"
          />

          <input
            placeholder="Name"
            className="rounded-2xl pl-5 py-2 pb-3
            transition-shadow duration-300 ease-in-out focus:shadow-indigo-500/20 focus:shadow-xl   
            border-2 border-[#5F33E1] focus:outline-none"
          />
        </div>
      </div>

      <div className="w-fit mx-auto mt-16 font-lexend">
        <span className="text-[2.5rem] font-semibold"> Pomodoro </span>

        <div className="grid grid-cols-2 grid-rows-2 gap-4 gap-x-8 mt-4 text-[1.4rem]">
          <input
            placeholder="Work Interval"
            className="rounded-2xl pl-5 pr-14 py-2 pb-3
            transition-shadow duration-300 ease-in-out focus:shadow-indigo-500/20 focus:shadow-xl 
            border-2 border-[#5F33E1] focus:outline-none "
          />

          <input
            placeholder="Interval Count"
            className="rounded-2xl pl-5 py-2 pb-3
            transition-shadow duration-300 ease-in-out focus:shadow-indigo-500/20 focus:shadow-xl  
            border-2 border-[#5F33E1] focus:outline-none"
          />

          <input
            placeholder="Break Interval"
            className="rounded-2xl pl-5 py-2 pb-3
            transition-shadow duration-300 ease-in-out focus:shadow-indigo-500/20 focus:shadow-xl   
            border-2 border-[#5F33E1] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
