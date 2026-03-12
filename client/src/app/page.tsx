import Link from "next/link";

export default function HomePage() {
  return (
    <div>

      <h1>Authentication System</h1>

      <p>Welcome to the app</p>

      <div>
        <Link href="/login">Login</Link>
      </div>

      <div>
        <Link href="/register">Register</Link>
      </div>

    </div>
  );
}