import { api } from "@/lib/axios";
import { useEffect, useState } from "react";

interface statistics {
  total: number;
  completed_tasks: number;
  today_tasks: number;
  week_tasks: number;
}

export default function Statistics() {
  const [stats, setStats] = useState<statistics>({
    total: 0,
    completed_tasks: 0,
    today_tasks: 0,
    week_tasks: 0,
  });

  useEffect(() => {
    api.get("/user/profile").then((data) =>
      setStats({
        total: data.data.statistics[0].value + 1,
        completed_tasks: data.data.statistics[1].value + 2,
        today_tasks: data.data.statistics[2].value + 3,
        week_tasks: data.data.statistics[3].value + 4,
      }),
    );
  }, []);

  return (
    <div className="relative left-10 ">
      <h1 className="text-4xl font-semibold"> Statitics </h1>

      <div className="grid grid-cols-2 grid-rows-2 gap-4 mt-6">
        <div className="text-2xl shadow-xl/10 rounded-2xl pl-8 p-4  flex flex-col pr-16">
          {" "}
          Total
          <span className="text-7xl"> {stats.total} </span>{" "}
        </div>

        <div className="text-2xl shadow-xl/10 rounded-2xl pl-8 p-4 bg-[#5F33E1] text-white flex flex-col pr-16">
          {" "}
          Completed tasks
          <span className="text-7xl"> {stats.completed_tasks} </span>{" "}
        </div>

        <div className="text-2xl shadow-xl/10 rounded-2xl pl-8 p-4 bg-[#5F33E1] text-white flex flex-col pr-16">
          {" "}
          Today tasks
          <span className="text-7xl"> {stats.today_tasks} </span>{" "}
        </div>

        <div className="text-2xl shadow-xl/10 rounded-2xl pl-8 p-4 flex flex-col pr-16">
          {" "}
          Week tasks
          <span className="text-7xl"> {stats.week_tasks} </span>{" "}
        </div>
      </div>
    </div>
  );
}
