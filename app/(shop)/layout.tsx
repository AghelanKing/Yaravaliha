import "../globals.css";
import Nav from "@/components/MYUI/Nav";
import Footer from "@/components/MYUI/Footer";
import { Suspense } from "react";
import LoginButton from "@/components/MYUI/LoginButton";
import LoadingSpinner from "@/components/MYUI/LoadingSpinner";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <div className={`flex min-h-dvh flex-col`}>
      <Nav>
        <Suspense fallback={<LoadingSpinner size="sm" />}>
          <LoginButton />
        </Suspense>
      </Nav>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
