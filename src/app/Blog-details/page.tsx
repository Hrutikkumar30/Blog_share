import Link from "next/link";

export default function BlogDetails() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Blog Details Page</h1>
      <p>
        This is a static details page. <Link href="/blog">Back to Blog</Link>
      </p>
    </div>
  );
}

// Optional: Add metadata if needed
export const metadata = {
  title: "Blog Details",
};
