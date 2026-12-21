import type { Metadata } from "next";
import { BookMeetingClient } from "@/components/booking/BookMeetingClient";
import { PageHeader } from "@/components/common/PageHeader";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a 1:1 Call",
  description:
    "Schedule a 15, 30, or 45 minute 1:1 call with Shubhadip Bhowmik for web projects, SaaS engineering, or collaboration.",
  path: "/book-meeting",
});

export default function BookMeetingPage() {
  return (
    <main>
      <PageHeader
        eyebrow="1:1 Consultation"
        title="Schedule a Meeting"
        description="Pick a session duration and time slot that works for you. Both of us will receive an instant email confirmation and Google Calendar invite."
      />
      <section className="bg-[#FAF9FE] py-8 md:py-10 lg:py-[56px] dark:bg-[#0D0A16]">
        <BookMeetingClient />
      </section>
    </main>
  );
}
