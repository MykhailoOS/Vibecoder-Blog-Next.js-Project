import { Avatar, Card, Chip, Separator } from "@heroui/react";
import Link from "next/link";

// TODO: Replace with real user data from Supabase
const user = {
  name: "Michal",
  email: "michal@example.com",
  avatar: "https://i.pravatar.cc/150?u=michal",
  bio: "Web developer learning Next.js and building cool stuff. I love open source and sharing knowledge.",
  joinedDate: "April 2026",
  postsCount: 4,
  commentsCount: 12,
};

const userPosts = [
  {
    id: 1,
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    date: "Apr 14, 2026",
    tags: ["Next.js", "React"],
  },
  {
    id: 2,
    slug: "supabase-auth-guide",
    title: "Complete Guide to Supabase Auth",
    date: "Apr 12, 2026",
    tags: ["Supabase", "Auth"],
  },
  {
    id: 3,
    slug: "tailwind-css-tips",
    title: "10 Tailwind CSS Tips You Should Know",
    date: "Apr 10, 2026",
    tags: ["CSS", "Tailwind"],
  },
];

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      {/* Profile Card */}
      <Card className="mb-10">
        <Card.Content className="p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <Avatar size="lg" className="w-20 h-20">
              <Avatar.Image src={user.avatar} alt={user.name} />
              <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-foreground mb-1">
                {user.name}
              </h1>
              <p className="text-sm text-muted-foreground mb-3">{user.email}</p>
              <p className="text-sm text-foreground leading-relaxed mb-4">
                {user.bio}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <div className="text-center">
                  <span className="block text-lg font-bold text-foreground">
                    {user.postsCount}
                  </span>
                  <span className="text-xs text-muted-foreground">Posts</span>
                </div>
                <Separator orientation="vertical" className="h-8" />
                <div className="text-center">
                  <span className="block text-lg font-bold text-foreground">
                    {user.commentsCount}
                  </span>
                  <span className="text-xs text-muted-foreground">Comments</span>
                </div>
                <Separator orientation="vertical" className="h-8" />
                <div className="text-center">
                  <span className="block text-sm font-medium text-foreground">
                    {user.joinedDate}
                  </span>
                  <span className="text-xs text-muted-foreground">Joined</span>
                </div>
              </div>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* User Posts */}
      <section>
        <h2 className="text-xl font-bold text-foreground mb-6">My Posts</h2>
        <div className="space-y-3">
          {userPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="block">
              <Card className="hover:border-accent transition-all duration-300 cursor-pointer">
                <Card.Content className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-foreground mb-2 truncate">
                        {post.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {post.tags.map((tag) => (
                          <Chip
                            key={tag}
                            variant="flat"
                            color="accent"
                            size="sm"
                          >
                            <Chip.Label>{tag}</Chip.Label>
                          </Chip>
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {post.date}
                    </span>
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
