import { FloatingWhatsApp } from "@/components/motion/FloatingWhatsApp";
import { Navbar } from "@/components/motion/Navbar";
import { FooterSection } from "@/components/sections/FooterSection";

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="konten">{children}</main>
      <FooterSection />
      <FloatingWhatsApp />
    </>
  );
}
