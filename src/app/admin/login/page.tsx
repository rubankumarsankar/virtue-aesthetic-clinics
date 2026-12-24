import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

type LoginProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function SignIn({ searchParams }: LoginProps) {
  if (await getAdminSession()) redirect("/admin");
  const { next } = await searchParams;
  return <LoginForm next={typeof next === "string" ? next : ""} />;
}

export default function LoginPage({ searchParams }: LoginProps) {
  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <Image src="/images/brand/logo.png" alt="Virtue Aesthetic Clinic" width={140} height={81} style={{ height: 56, width: "auto" }} />
        <div>
          <h1>Admin sign in</h1>
          <p>Manage bookings, contact enquiries and services.</p>
        </div>
        <Suspense fallback={<div className="adm-skel" style={{ height: 220 }} />}>
          <SignIn searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
