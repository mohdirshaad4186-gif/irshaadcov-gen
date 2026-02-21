import { UserButton } from "@clerk/nextjs";
import { Sidebar } from "./_components/sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-gray-50 dark:bg-black">
            {/* Sidebar */}
            <aside className="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hidden md:flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                    <span className="font-bold">History</span>
                    <UserButton afterSignOutUrl="/" />
                </div>
                <div className="flex-1 overflow-y-auto">
                    <Sidebar />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden flex flex-col">
                {/* Mobile Header (visible only on small screens) */}
                <div className="md:hidden border-b p-4 flex justify-between bg-white dark:bg-gray-900">
                    <span className="font-bold">CoverLetterGen</span>
                    <UserButton afterSignOutUrl="/" />
                </div>

                {children}
            </main>
        </div>
    );
}
