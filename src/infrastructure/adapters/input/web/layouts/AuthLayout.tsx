import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <main className="h-screen w-full flex justify-center md:items-center overflow-clip">
      <Outlet />
    </main>
  );
};

export default AuthLayout;
