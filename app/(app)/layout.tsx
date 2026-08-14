import { Sidebar } from "@/components/layout/Sidebar";
import { AppTopBar } from "@/components/layout/AppTopBar";
import { Footer } from "@/components/layout/Footer";
import { MobileNavProvider } from "@/components/layout/MobileNavContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <MobileNavProvider>
      <div className="flex min-h-screen bg-[#F8FAFC]">
        <Sidebar />
        <div className="flex-1 min-w-0 flex flex-col min-h-screen">
          <AppTopBar />
          <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8">{children}</main>
          <Footer />
        </div>
      </div>
    </MobileNavProvider>
  );
}
