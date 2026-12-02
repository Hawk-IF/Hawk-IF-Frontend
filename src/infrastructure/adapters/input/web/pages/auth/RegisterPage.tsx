import BrandOrbitPanel from "@web/features/auth/components/BrandOrbitPanel";
import BrandOrbitBackground from "@web/features/auth/components/BrandOrbitBackground";
import RegisterForm from "@/src/infrastructure/adapters/input/web/features/auth/components/RegisterForm";

// Hooks
import { useBreakpoint } from "@web/shared/hooks/useBreakpoint";

const RegisterPage = () => {
  const { isXl, isMd } = useBreakpoint();
  return (
    <>
      <section
        className="
                flex flex-1
                xl:h-full h-fit md:w-fit
                items-center justify-center
                md:p-15
            "
      >
        <RegisterForm />
      </section>

      {isXl ? <BrandOrbitPanel reverse /> : isMd && <BrandOrbitBackground />}
    </>
  );
};

export default RegisterPage;
