import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFAB } from "./WhatsAppFAB";
import { PageTransition } from "./PageTransition";

export const Layout = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1 pt-20">
      <PageTransition>
        <Outlet />
      </PageTransition>
    </main>
    <Footer />
    <WhatsAppFAB />
  </div>
);
