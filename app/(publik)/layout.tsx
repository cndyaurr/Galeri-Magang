import SiteFooter from "@/components/public/site-footer";
import { SiteNavbar } from "@/components/public/site-navbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="original-site" style={{ minHeight: 0, overflow: "visible" }}>
        <SiteNavbar />
      </div>
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </>
  );
}
