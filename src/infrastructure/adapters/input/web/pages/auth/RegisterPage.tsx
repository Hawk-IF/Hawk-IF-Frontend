import BrandOrbitPanel from "@web/features/auth/components/BrandOrbitPanel";
import BrandOrbitBackground from "@web/features/auth/components/BrandOrbitBackground";
import RegisterForm from "@/src/infrastructure/adapters/input/web/features/auth/components/RegisterForm";

// Hooks
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

const RegisterPage = () => {
  const { isXl, isMd } = useBreakpoint();

  return (
    <>
      <div
        className="
          flex flex-1 justify-center
          min-h-0
          xl:h-full xl:max-h-full
          md:h-full md:max-h-9/10
          xl:max-w-full md:max-w-fit
          2xl:px-35 xl:px-20 md:px-0 px-15
          md:py-0 py-10
          xl:my-auto
          [direction:rtl] *:[direction:ltr]
          rounded-3xl
          scrollbar-none
          overflow-y-auto
      "
      >
        <RegisterForm />
      </div>

      {isXl ? <BrandOrbitPanel reverse /> : isMd && <BrandOrbitBackground />}
    </>
  );
};

export default RegisterPage;
