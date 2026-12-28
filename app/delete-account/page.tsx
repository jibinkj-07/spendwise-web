import type { Metadata } from "next";
import { Trash2 } from "lucide-react";
import { AppUtil } from "@/lib/app_util";
import PageShell from "@/components/legal/page-shell";
import PageHeader from "@/components/legal/page-header";
import LegalDocument, {
  List,
  P,
  SupportEmail,
  TextLink,
  type LegalSection,
} from "@/components/legal/legal-document";

const app = AppUtil.appName;

export const metadata: Metadata = {
  title: "Delete your account",
  description: `How to delete your ${app} account and the data linked to it.`,
  alternates: { canonical: "/delete-account" },
};

const subject = encodeURIComponent(`Delete my ${app} account`);

const sections: LegalSection[] = [
  {
    id: "in-the-app",
    title: "Delete it in the app",
    content: (
      <List>
        <li>Open {app} and go to your Account page.</li>
        <li>
          Under <strong>Danger Zone</strong>, choose to delete your account.
        </li>
        <li>Confirm. This can’t be undone.</li>
      </List>
    ),
  },
  {
    id: "by-email",
    title: "Request it without the app",
    content: (
      <>
        <P>
          Email{" "}
          <TextLink href={`mailto:${AppUtil.supportEmail}?subject=${subject}`}>
            {AppUtil.supportEmail}
          </TextLink>{" "}
          from the address linked to your account. You don’t need to reinstall
          the app.
        </P>
        <P>
          We may ask you to confirm it’s really you, and will complete the
          request within 30 days. If your account has no email address, delete
          it in the app, or contact us so we can work out how to verify it.
        </P>
      </>
    ),
  },
  {
    id: "what-happens",
    title: "What is deleted and what is kept",
    content: (
      <>
        <List>
          <li>
            <strong>Deleted:</strong> your profile, sign-in details,
            notification data and the workspaces you own, including entries
            other members added to them.
          </li>
          <li>
            <strong>Kept:</strong> entries you added to workspaces owned by
            someone else, without your profile details.
          </li>
          <li>
            <strong>Kept for a limited time:</strong> copies in backups and
            logs, and crash reports for 90 days.
          </li>
        </List>
        <P>
          Questions? Email <SupportEmail /> or read our{" "}
          <TextLink href="/privacy">Privacy Policy</TextLink>.
        </P>
      </>
    ),
  },
];

export default function DeleteAccountPage() {
  return (
    <PageShell>
      <PageHeader
        icon={Trash2}
        eyebrow="Your data"
        chipClassName="bg-red-200 text-red-950"
        title="Delete your account"
        description={`Remove your ${app} account and the data linked to it.`}
      />
      <LegalDocument sections={sections} />
    </PageShell>
  );
}
