import { useUser } from "@web/shared/contexts/UserContext";
import StatusRoomsOverview from "@web/features/home/components/StatusRoomsOverview";
import QuickAccess from "@web/features/home/components/QuickAccess";
import { TypingAnimation } from "@web/shared/components/ui/typing-animation";

const HomePage = () => {
  const { user } = useUser();

  return (
    <div className="flex flex-col gap-10">
      <TypingAnimation className="ml-5 text-3xl text-emerald-950 font-medium">
        {user?.name ? `Olá! ${user.name}.` : "Olá!"}
      </TypingAnimation>

      <StatusRoomsOverview />

      <div className="w-full">
        <QuickAccess />
      </div>
    </div>
  );
};

export default HomePage;
