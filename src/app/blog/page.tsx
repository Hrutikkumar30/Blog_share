import Link from "next/link";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// ✅ Tell Next.js this page is dynamic
export const dynamic = "force-dynamic";

// Helper to remove HTML tags from description
function stripHtml(html: string) {
  return (html || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Fetch posts from API
async function getPosts() {
  try {
    const res = await fetch(`${API_BASE}/blog/get`, {
      cache: "no-store", // always fetch fresh data
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return [];
  }
}

// Default export (dynamic page)
export default async function Blog() {
  const posts = await getPosts();

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "20px" }}>Blog Posts</h1>
      {posts.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>
          No posts available.
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {posts.map((post: any) => {
            const postUrl = `${SITE_URL}/blog/${post.id}`;
            const shareText = `${post.title} - Check out this blog post!`;

            return (
              <li
                key={post.id}
                style={{
                  marginBottom: "20px",
                  borderBottom: "1px solid #eee",
                  paddingBottom: "10px",
                }}
              >
                {post.blogImages && post.blogImages.length > 0 && (
                  <img
                    src={`${API_BASE}/${post.blogImages[0].image}`}
                    alt={post.title}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      marginBottom: "10px",
                      borderRadius: "8px",
                    }}
                  />
                )}

                <h2 style={{ margin: "0 0 5px 0", fontSize: "1.5rem" }}>
                  <Link
                    href={`/blog/${post.id}`}
                    style={{ textDecoration: "none", color: "#0070f3" }}
                  >
                    {post.title}
                  </Link>
                </h2>

                <p style={{ margin: "0 0 5px 0", color: "#666" }}>
                  By {post.postByName} on{" "}
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>

                <p style={{ margin: "0 0 10px 0", color: "#888" }}>
                  {stripHtml(post.description)}
                </p>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                      postUrl
                    )}&text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 12px",
                      background: "#1da1f2",
                      color: "white",
                      textDecoration: "none",
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                    }}
                  >
                    🐦 Twitter
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                      postUrl
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 12px",
                      background: "#1877f2",
                      color: "white",
                      textDecoration: "none",
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                    }}
                  >
                    📘 Facebook
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      postUrl
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: "8px 12px",
                      background: "#0077b5",
                      color: "white",
                      textDecoration: "none",
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                    }}
                  >
                    💼 LinkedIn
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
