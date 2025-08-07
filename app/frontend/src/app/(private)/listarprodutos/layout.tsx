import Header from "@/components/shared/Header";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />
      {children}
    </main>
  );
}

