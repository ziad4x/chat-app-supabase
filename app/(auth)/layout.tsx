import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AuthShell from "@/features/auth/components/AuthShell";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <div className="flex flex-col w-full  min-h-screen ">
        <Navbar />
        <AuthShell>
            {children}
        </AuthShell>
        <Footer />
    </div>;
}