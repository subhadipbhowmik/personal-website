import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Meeting Confirmed",
  description:
    "Your 1:1 meeting with Shubhadip Bhowmik is confirmed. Add it to your calendar or view booking details.",
  path: "/booking-success",
  robots: {
    index: false,
    follow: true,
  },
});

export default function BookingSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
