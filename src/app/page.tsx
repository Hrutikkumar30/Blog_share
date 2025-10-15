import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to My Blog</h1>
      <p>Check out the latest posts.</p>
      <Link href="/blog" style={{ color: "#0070f3", textDecoration: "none" }}>
        Go to Blog →
      </Link>
    </div>
  );
}
