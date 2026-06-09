import { useEffect } from "react";
import { useNavigate } from "react-router";
import { GraduationCap } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding-1");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="animate-bounce mb-8">
        <GraduationCap className="w-24 h-24" />
      </div>
      <h1 className="text-4xl font-bold mb-4">StudyGear</h1>
      <p className="text-center px-8 text-blue-100 max-w-md">
        Why buy new when you can earn from what you already have?
      </p>
    </div>
  );
}
