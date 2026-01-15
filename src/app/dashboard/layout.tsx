import { ReactNode } from "react";
import { Notification } from "iconsax-reactjs";
import DashboardNav from "./components/dashboardNav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <DashboardNav />
      <Notification
        size="40"
        variant="Bold"
        color="black"
        className="absolute right-0 top-0 sm:mr-4 mt-10 "
      />
      {children}
    </div>
  );
}
