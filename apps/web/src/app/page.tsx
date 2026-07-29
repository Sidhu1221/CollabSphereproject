import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>🚀 CollabSphere</h1>
      <p>Volunteer Collaboration Platform</p>

      <br />

      <Link href="/auth/login">
        Login
      </Link>

      <br />
      <br />

      <Link href="/auth/register">
        Register
      </Link>
    </main>
  );
}