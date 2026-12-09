import type { Metadata } from "next";
import Link from "next/link";
import { Play, ShoppingBag, Smartphone, UsersRound } from "lucide-react";
import { AppUtil } from "@/lib/app_util";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import PageShell from "@/components/legal/page-shell";
import PageHeader from "@/components/legal/page-header";
import LinkButton from "@/components/invite/link-button";

export const metadata: Metadata = {
  title: "You're invited",
  description: `Join a shared workspace on ${AppUtil.appName}.`,
  robots: { index: false, follow: false },
};

export default async function InvitePage({
  searchParams,
}: {
  searchParams: Promise<{
    token?: string;
  }>;
}) {
  const params = await searchParams;
  const token = params.token;
  const shownCode = decodeURIComponent(token || "").slice(0, 32);

  return (
    <PageShell>
      {token ? (
        <PageHeader
          icon={UsersRound}
          eyebrow="Workspace invite"
          chipClassName="bg-violet-200 text-violet-950"
          title={
            <>
              You’ve been invited to
              <br />
              <span className="text-primary">join a workspace</span>
            </>
          }
          description={`Open this link on your phone with ${AppUtil.appName} installed and you’ll join automatically with the role you were given.`}
        >
          <LinkButton code={shownCode} />
        </PageHeader>
      ) : (
        <Error />
      )}

      <section className="px-4">
        <div className="grid gap-2 md:grid-cols-2">
          <div className="rounded-t-4xl rounded-b-sm md:rounded-l-4xl md:rounded-r-sm bg-muted p-6 sm:p-8 flex flex-col gap-3">
            <Smartphone className="size-6" aria-hidden="true" />
            <h2 className="text-2xl font-medium">Already have the app?</h2>
            <p className="text-gray-700 leading-7">
              Tap the{" "}
              <span className={"font-medium"}>Open in {AppUtil.appName}</span>{" "}
              button again from your phone. It should open {AppUtil.appName}{" "}
              straight to this workspace.
            </p>
          </div>

          <div className="rounded-b-4xl rounded-t-sm md:rounded-r-4xl md:rounded-l-sm bg-[#a5f5cc] text-[#012d20] p-6 sm:p-8 flex flex-col gap-4">
            <h2 className="text-2xl font-medium">New to {AppUtil.appName}?</h2>
            <p className="leading-7">
              Install the app, sign in with email, Google or Apple, then open
              the invite link again to join.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={AppUtil.androidPlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "lg" })}
              >
                <Play />
                Google Play
              </a>
              {AppUtil.appleStoreUrl ? (
                <Link
                  href={AppUtil.appleStoreUrl}
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                  )}
                >
                  <ShoppingBag />
                  App Store
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "opacity-60 pointer-events-none",
                  )}
                >
                  <ShoppingBag />
                  App Store · Coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Error() {
    return (
        <PageHeader
            icon={UsersRound}
            eyebrow="Invalid invite"
            chipClassName="bg-red-200 text-red-950"
            title={
                <>
                    Invite link
                    <br />
                    <span className="text-destructive">is incomplete</span>
                </>
            }
            description="We couldn't find an invitation code in this link. Please check the invitation URL or ask the workspace administrator to send you a new invite."
        />
    );
}
