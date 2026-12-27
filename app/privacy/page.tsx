import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/data/siteConfig";
import { Brand, Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Website privacy | EDITH",
  description: "How Kaydaar Enterprises handles enquiries on the EDITH website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return <main className="policy wrap">
    <Brand />
    <p className="label">Kaydaar Enterprises</p>
    <h1>Website privacy</h1>
    <h2>Demo requests</h2>
    <p>When you ask for a demo, we collect your name, email address, company, area of interest and any optional industry, workforce size or message you provide. We use these details to respond to your enquiry and arrange a demonstration. Please leave confidential plant information out of the form.</p>
    <h2>How we handle your information</h2>
    <p>Our hosting provider processes website requests. We store demo enquiries in Supabase for follow-up by the EDITH team. If you choose to email us instead, your message goes to our company mailbox.</p>
    <h2>Questions or deletion requests</h2>
    <p>To ask about, correct or delete your enquiry, contact Kaydaar Enterprises at <a href={"mailto:" + site.email}>{site.email}</a>.</p>
    <p>The <a href={site.appPrivacy}>EDITH app privacy policy</a> covers plant workspaces and app data. For account removal, see <a href={site.deleteAccount}>account deletion</a>.</p>
    <Link className="text-link" href="/"><Icon name="arrow" className="back" /> Back to EDITH</Link>
  </main>;
}
