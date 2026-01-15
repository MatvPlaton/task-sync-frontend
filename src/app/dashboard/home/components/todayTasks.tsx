import { Clock } from "iconsax-reactjs";

export default function TodayTasks() {
  const tasks = ["Hello", "World", "Pepper", "Chocolate", "Task"];

  return (
    <div>
      <h1 className="text-4xl font-semibold"> Today's tasks </h1>
      <div className="flex flex-col gap-4 pl-4 pt-4">
        {tasks.map((task, i) => (
          <div
            className="rounded-xl flex flex-row w-120 h-40 shadow-xl p-4"
            key={i}
          >
            <div className="flex flex-col">
              <span className="m-2 text-xl"> {task} </span>
              <div className="flex flex-row mt-auto mb-2">
                <Clock color="#AB94FF" variant="Bold" />
                <span className="text-[#AB94FF] ml-2"> 10:00 PM </span>
              </div>
            </div>
            <div className="flex flex-col ml-auto">
              <div className="bg-[#EDE8FF] w-8 h-8 m-2 rounded-lg ml-auto">
                {" "}
              </div>
              <div className="bg-[#EDE8FF] text-[#5F33E1] mt-auto w-20 h-6 m-2 rounded-xl flex justify-center items-center">
                {" "}
                medium{" "}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
