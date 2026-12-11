import type { Metadata } from "next";
import Card from "@/components/Card";
import BlurText from "@/components/BlurText";

export const dynamic = "force-dynamic";

type BlogItem = {
  _id: number;
  title: string;
  slug: string;
  description: string;
  image: string[];
  createdAt?: string;
  updatedAt?: string;
  author?: string;
  type?: "course" | "blog";
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.sarooshislamicinstitute.com";

export const metadata: Metadata = {
  title: "Islamic & Quran Learning Blog | Guides, Tajweed Tips & Articles",
  description:
    "Read insightful articles on Quran learning, Tajweed rules, Hifz memorization tips, Islamic parenting, and Arabic language guidance from Saroosh Islamic Institute.",
  keywords: [
    "Quran Learning Blog",
    "Tajweed Rules Guide",
    "How to Memorize Quran",
    "Islamic Articles Online",
    "Online Quran Tips for Kids",
    "Saroosh Islamic Institute Blog",
  ],
  alternates: {
    canonical: `${siteUrl}/blogs`,
  },
  openGraph: {
    title: "Islamic & Quran Learning Blog | Saroosh Islamic Institute",
    description:
      "Practical Tajweed guides, Hifz tips, and Islamic educational articles for students and parents worldwide.",
    url: `${siteUrl}/blogs`,
    siteName: "Saroosh Islamic Institute",
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-blogs.png`,
        width: 1200,
        height: 630,
        alt: "Saroosh Islamic Institute Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Islamic & Quran Learning Blog | Saroosh Islamic Institute",
    description:
      "Explore practical guides on Tajweed, Quran memorization, and Islamic studies.",
    images: [`${siteUrl}/og-blogs.png`],
  },
};

export default async function BlogsPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/blogs`, {
    cache: "no-store",
  });

  const blogs: BlogItem[] = res.ok ? await res.json() : [];

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Saroosh Islamic Institute Blog",
    description:
      "Educational articles, Tajweed guides, and Quran memorization tips published by Saroosh Islamic Institute.",
    url: `${siteUrl}/blogs`,
    publisher: {
      "@type": "EducationalOrganization",
      name: "Saroosh Islamic Institute",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/favicon-bg.png`,
      },
    },
    blogPost: blogs.map((blog) => ({
      "@type": "BlogPosting",
      headline: blog.title,
      description: blog.description,
      url: `${siteUrl}/blogs/${blog.slug}`,
      image: blog.image?.[0] || `${siteUrl}/favicon-bg.png`,
      ...(blog.createdAt && { datePublished: blog.createdAt }),
      ...(blog.updatedAt && { dateModified: blog.updatedAt }),
      author: {
        "@type": "Organization",
        name: blog.author || "Saroosh Islamic Institute",
      },
      publisher: {
        "@type": "EducationalOrganization",
        name: "Saroosh Islamic Institute",
        url: siteUrl,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogListSchema),
        }}
      />

      <div className="w-full h-max lg:p-20 p-5">
        <header className="lg:p-10 md:p-5 p-2 w-full flex lg:items-center lg:flex-row flex-col justify-between">
          <h1 className="font-semibold lg:text-6xl text-3xl">Blogs.</h1>

  <BlurText
          text={`Quran Learning Guides, Tajweed Tips & Islamic Articles`}
          delay={20}
          animateBy="words"
          direction="top"
          className="  secondary max-w-md text-sm lg:text-2xl font-medium justify-center lg:justify-start"
        />

          
        </header>

        <section
          aria-label="Published Blog Posts"
          className="w-full grid md:grid-cols-2 mt-5 md:gap-4"
        >
          {blogs.map((item: BlogItem) => (
            <Card key={item._id} data={item} />
          ))}
        </section>
      </div>
    </>
  );
}