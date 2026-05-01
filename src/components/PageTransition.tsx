import { ReactNode, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const PageTransition = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const [wipe, setWipe] = useState(false);

  useEffect(() => {
    setWipe(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const t = setTimeout(() => setWipe(false), 900);
    return () => clearTimeout(t);
  }, [location.pathname]);

  return (
    <>
      {wipe && (
        <div className="fixed inset-0 z-[60] pointer-events-none">
          <div className="absolute inset-0 bg-primary animate-curtain-wipe" />
        </div>
      )}
      <div key={location.pathname} className="animate-fade-in">
        {children}
      </div>
    </>
  );
};
