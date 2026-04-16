import Link from "next/link";
import { Card, Chip, Avatar } from "@heroui/react";

// TODO: Replace with real data from Supabase
const posts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    excerpt:
      "Learn the fundamentals of Next.js 16 and how to build modern web applications with the App Router.",
    author: { name: "Michal", avatar: "https://i.pravatar.cc/150?u=michal" },
    date: "Apr 14, 2026",
    readTime: "5 min read",
    tags: ["Next.js", "React"],
  },
  {
    id: 2,
    slug: "supabase-auth-guide",
    title: "Complete Guide to Supabase Auth",
    excerpt:
      "Everything you need to know about setting up authentication with Supabase in your Next.js project.",
    author: { name: "Michal", avatar: "https://i.pravatar.cc/150?u=michal" },
    date: "Apr 12, 2026",
    readTime: "8 min read",
    tags: ["Supabase", "Auth"],
  },
  {
    id: 3,
    slug: "tailwind-css-tips",
    title: "10 Tailwind CSS Tips You Should Know",
    excerpt:
      "Boost your productivity with these essential Tailwind CSS tips and tricks for modern UI development.",
    author: { name: "Michal", avatar: "https://i.pravatar.cc/150?u=michal" },
    date: "Apr 10, 2026",
    readTime: "4 min read",
    tags: ["CSS", "Tailwind"],
  },
  {
    id: 4,
    slug: "react-server-components",
    title: "Understanding React Server Components",
    excerpt:
      "A deep dive into React Server Components and how they change the way we build web apps.",
    author: { name: "Michal", avatar: "https://i.pravatar.cc/150?u=michal" },
    date: "Apr 8, 2026",
    readTime: "6 min read",
    tags: ["React", "RSC"],
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">👋</span>
          <Chip variant="flat" color="accent">
            <Chip.Label>Welcome</Chip.Label>
          </Chip>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Hey, I&apos;m{" "}
          <span className="text-accent">Michal</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          I write about web development, JavaScript, and everything in between.
          This is my personal blog where I share what I learn along the way.
        </p>
      </section>

      {/* Posts Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">Latest Posts</h2>
          <span className="text-sm text-muted-foreground">
            {posts.length} articles
          </span>
        </div>

        <div className="grid gap-4">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="block">
              <Card className="hover:border-accent transition-all duration-300 cursor-pointer">
                <Card.Content className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      {/* Tags */}
                      <div className="flex items-center gap-2 mb-3">
                        {post.tags.map((tag) => (
                          <Chip key={tag} variant="flat" color="accent" size="sm">
                            <Chip.Label>{tag}</Chip.Label>
                          </Chip>
                        ))}
                      </div>

                      {/* Title & Excerpt */}
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>

                      {/* Meta */}
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center gap-2">
                          <Avatar size="sm">
                            <Avatar.Image
                              src={post.author.avatar}
                              alt={post.author.name}
                            />
                            <Avatar.Fallback>
                              {post.author.name.charAt(0)}
                            </Avatar.Fallback>
                          </Avatar>
                          <span className="text-sm text-foreground">
                            {post.author.name}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {post.date}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          · {post.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card.Content>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
