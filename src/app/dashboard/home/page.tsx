"use client";
import Statistics from "./components/statistics";
import TodayTasks from "./components/todayTasks";
import UserName from "./components/userName";
export default function Home() {
  return (
    <div>
      <UserName />
      <div className="flex flex-row -mt-7 gap-44">
        <Statistics />
        <TodayTasks />
      </div>
    </div>
  );
}
