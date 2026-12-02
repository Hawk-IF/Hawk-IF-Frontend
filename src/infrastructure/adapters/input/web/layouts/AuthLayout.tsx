import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <main className="h-screen w-full flex justify-center md:items-center xl:overflow-hidden">
      <Outlet />
    </main>
  );
};

export default AuthLayout;
