import StartButtonLink from "./components/startButtonLink";
export default function Auth() {
  return (
    <>
      <h1 className="mt-4 text-[3rem] text-[#24252C] font-semibold">
        {" "}
        Task Sync{" "}
      </h1>
      <h2 className="text-center text-[#6E6A7C] text-[1.2rem]">
        {" "}
        This productive tool is designed to help <br />
        you better manage your task <br />
        project-wise conveniently!{" "}
      </h2>
      <StartButtonLink />
    </>
  );
}
