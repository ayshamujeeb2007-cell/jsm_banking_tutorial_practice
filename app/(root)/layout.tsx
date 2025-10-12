import MobileNav from "@/components/MobileNav";
import Sidebar from "@/components/Sidebar";
import Image from "next/image";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const loggedIn = { firstName:"Aysha", lastName:"JSM" };

  return (
    <main className="flex h-screen w-full font-inter">
        <Sidebar user={loggedIn}/>
        <div className="flex size-full flex-col">
            <div className="root-layout flex items-center gap-2">
            <Image src="/icons/logo.svg" width={30} height={30} alt="logo" />
            <span className="font-ibm-plex-serif font-bold text-black-1 text-xl">Horizon</span>
            <div>
              <MobileNav user={loggedIn} />
            </div>
            </div>
          {children}
        </div>
    </main>
  );
}
