import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Studio",
  description: "Portfolio CMS, Contact Inbox, and Cloudflare R2 File Manager.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
