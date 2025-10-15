import Link from "next/link";
import { Metadata } from "next";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// ✅ Define correct type (params is async now)
interface BlogPageProps {
  params: Promise<{ id: string }>;
}

// ✅ Helper to strip HTML safely
function stripHtml(html: string) {
  return (html || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// ✅ generateMetadata (await params first)
export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { id } = await params; // ✅ Must await

  try {
    const res = await fetch(`${API_BASE}/blog/${id}/get`, {
      cache: "force-cache",
    });

    if (!res.ok) throw new Error("Not found");
    const post = await res.json();

    console.log(`Metadata loaded for ${id}: ${post.title}`);

    const postUrl = `${SITE_URL}/blog/${id}`;
    let strippedDesc = stripHtml(post.description || "")
      .substring(0, 160)
      .trim();
    if (!strippedDesc) strippedDesc = `Read about ${post.title}`;

    const heroImage = post.blogImages?.[0]?.image
      ? `${API_BASE}/${post.blogImages[0].image}`
      : `${SITE_URL}/default-og.jpg`;

    return {
      title: post.title || "Post Not Found",
      description: strippedDesc,
      openGraph: {
        title: post.title,
        description: strippedDesc,
        url: postUrl,
        siteName: "Your Blog",
        images: [{ url: heroImage, width: 1200, height: 630, alt: post.title }],
        locale: "en_US",
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description: strippedDesc,
        images: [heroImage],
      },
    };
  } catch (error) {
    console.error("Metadata error:", error);
    return {
      title: "Post Not Found",
      description: "Blog post not available.",
      openGraph: { title: "Post Not Found" },
      twitter: { card: "summary", title: "Post Not Found" },
    };
  }
}

// ✅ Helper to fetch post data
async function getPost(id: string) {
  try {
    const res = await fetch(`${API_BASE}/blog/${id}/get`, {
      cache: "no-store", // Always fresh
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

// ✅ Main Page Component (await params first)
export default async function BlogPost({ params }: BlogPageProps) {
  const { id } = await params; // ✅ Must await
  const post = await getPost(id);

  if (!post) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem", color: "#666" }}>Post Not Found!</h1>
        <Link href="/blog" style={{ color: "#0070f3" }}>
          ← Back to Blog
        </Link>
      </div>
    );
  }

  const postUrl = `${SITE_URL}/blog/${id}`;
  const shareText = `${post.title} - Check out this insightful blog post!`;

  return (
    <article style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {post.blogImages?.[0] && (
        <img
          src={`${API_BASE}/${post.blogImages[0].image}`}
          alt={post.title}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "10px",
          }}
        />
      )}

      {/* ✅ Social Share Buttons */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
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
          🐦 Share on Twitter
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
          📘 Share on Facebook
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
          💼 Share on LinkedIn
        </a>
      </div>

      <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>{post.title}</h1>
      <p style={{ color: "#666", margin: "0 0 20px 0" }}>
        By {post.postByName} on {new Date(post.createdAt).toLocaleDateString()}{" "}
        • {post.like} likes
      </p>

      <div
        style={{ lineHeight: "1.6" }}
        dangerouslySetInnerHTML={{ __html: post.description }}
      />

      {post.blogImages?.length > 1 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Gallery</h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "10px",
            }}
          >
            {post.blogImages.slice(1).map((img: any) => (
              <img
                key={img.id}
                src={`${API_BASE}/${img.image}`}
                alt="Blog image"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            ))}
          </div>
        </div>
      )}

      <footer
        style={{
          marginTop: "30px",
          paddingTop: "20px",
          borderTop: "1px solid #eee",
          textAlign: "center",
        }}
      >
        <Link
          href="/blog"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "#0070f3",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
          }}
        >
          ← Back to Blog
        </Link>
      </footer>
    </article>
  );
}
