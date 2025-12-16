import HeaderIIP from "@/layouts/headers/HeaderIIP";
import FooterIIP from "@/layouts/footers/FooterIIP";

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HeaderIIP />
      {children}
      <FooterIIP />
    </>
  );
}
