"use client";

import Link from "next/link";
import { Avatar, Button, Card, Chip, Separator, TextArea } from "@heroui/react";
import { useState } from "react";

// TODO: Replace with real data from Supabase (fetched by slug)
const article = {
  title: "Getting Started with Next.js 16",
  content: `
    <h2>Introduction</h2>
    <p>Next.js 16 introduces several exciting features that make building web applications even more enjoyable. In this article, we'll explore the key changes and how to get started.</p>
    
    <h2>What's New</h2>
    <p>The latest version brings improvements to the App Router, better performance optimizations, and enhanced developer experience. Let's dive into each of these areas.</p>
    
    <h3>App Router Improvements</h3>
    <p>The App Router has been refined with better error handling, improved loading states, and more intuitive file-based routing conventions. Server Components are now the default, making your applications faster out of the box.</p>
    
    <blockquote>
      "Next.js 16 represents a major step forward in how we think about building for the web." — The Next.js Team
    </blockquote>
    
    <h3>Performance</h3>
    <p>Build times have been reduced significantly, and the runtime performance has been optimized. The new bundler brings faster compilation and smaller bundle sizes.</p>
    
    <h2>Getting Started</h2>
    <p>To create a new Next.js 16 project, simply run the following command in your terminal:</p>
    
    <pre><code>npx create-next-app@latest my-app</code></pre>
    
    <p>This will scaffold a new project with all the latest features and best practices baked in. From here, you can start building your application right away.</p>
    
    <h2>Conclusion</h2>
    <p>Next.js 16 is a fantastic update that continues to push the boundaries of what's possible with React and the web. Whether you're building a simple blog or a complex web application, Next.js 16 has something for everyone.</p>
  `,
  author: { name: "Michal", avatar: "https://i.pravatar.cc/150?u=michal" },
  date: "Apr 14, 2026",
  readTime: "5 min read",
  tags: ["Next.js", "React"],
};

// TODO: Replace with real comments from Supabase
const initialComments = [
  {
    id: 1,
    author: { name: "Anna", avatar: "https://i.pravatar.cc/150?u=anna" },
    content: "Great article! Really helped me understand the new features.",
    date: "Apr 14, 2026",
    replies: [
      {
        id: 11,
        author: {
          name: "Michal",
          avatar: "https://i.pravatar.cc/150?u=michal",
        },
        content: "Thanks Anna! Glad it was helpful 🙌",
        date: "Apr 14, 2026",
      },
    ],
  },
  {
    id: 2,
    author: { name: "Jake", avatar: "https://i.pravatar.cc/150?u=jake" },
    content:
      "I've been waiting for this update. The performance improvements are impressive.",
    date: "Apr 15, 2026",
    replies: [],
  },
];

function CommentCard({ comment, isReply = false }) {
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState("");

  return (
    <div className={`${isReply ? "ml-8 mt-3" : ""}`}>
      <div
        className={`flex gap-3 p-4 rounded-xl ${isReply ? "bg-surface" : "bg-surface border border-border"}`}
      >
        <Avatar size="sm" className="shrink-0">
          <Avatar.Image
            src={comment.author.avatar}
            alt={comment.author.name}
          />
          <Avatar.Fallback>{comment.author.name.charAt(0)}</Avatar.Fallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium text-foreground">
              {comment.author.name}
            </span>
            <span className="text-xs text-muted-foreground">{comment.date}</span>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {comment.content}
          </p>
          {!isReply && (
            <button
              onClick={() => setShowReplyInput(!showReplyInput)}
              className="mt-2 text-xs text-accent hover:text-accent-hover transition-colors font-medium"
            >
              {showReplyInput ? "Cancel" : "Reply"}
            </button>
          )}
        </div>
      </div>

      {/* Reply Input */}
      {showReplyInput && (
        <div className="ml-8 mt-3 flex gap-3 items-start">
          <TextArea
            placeholder="Write a reply..."
            variant="bordered"
            className="flex-1"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
          <Button
            variant="solid"
            color="accent"
            size="sm"
            className="mt-1"
            onPress={() => {
              // TODO: Send reply to Supabase
              setReplyText("");
              setShowReplyInput(false);
            }}
          >
            Reply
          </Button>
        </div>
      )}

      {/* Replies */}
      {comment.replies?.map((reply) => (
        <CommentCard key={reply.id} comment={reply} isReply />
      ))}
    </div>
  );
}

export default function BlogArticlePage() {
  const [commentText, setCommentText] = useState("");

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <span>←</span> Back to all posts
      </Link>

      {/* Article Header */}
      <header className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          {article.tags.map((tag) => (
            <Chip key={tag} variant="flat" color="accent" size="sm">
              <Chip.Label>{tag}</Chip.Label>
            </Chip>
          ))}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
          {article.title}
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Avatar size="sm">
              <Avatar.Image
                src={article.author.avatar}
                alt={article.author.name}
              />
              <Avatar.Fallback>
                {article.author.name.charAt(0)}
              </Avatar.Fallback>
            </Avatar>
            <span className="text-sm text-foreground">
              {article.author.name}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">{article.date}</span>
          <span className="text-sm text-muted-foreground">
            · {article.readTime}
          </span>
        </div>
      </header>

      {/* Article Content */}
      <article
        className="article-content mb-16"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      <Separator className="my-10" />

      {/* Comments Section */}
      <section>
        <h2 className="text-xl font-bold text-foreground mb-6">
          Comments ({initialComments.length})
        </h2>

        {/* New Comment Form */}
        <Card className="mb-8">
          <Card.Content className="p-5">
            <div className="flex gap-3 items-start">
              <Avatar size="sm" className="shrink-0 mt-1">
                <Avatar.Image
                  src="https://i.pravatar.cc/150?u=michal"
                  alt="You"
                />
                <Avatar.Fallback>M</Avatar.Fallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <TextArea
                  placeholder="Write a comment..."
                  variant="bordered"
                  fullWidth
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <div className="flex justify-end">
                  <Button
                    variant="solid"
                    color="accent"
                    size="sm"
                    onPress={() => {
                      // TODO: Send comment to Supabase
                      setCommentText("");
                    }}
                  >
                    Post Comment
                  </Button>
                </div>
              </div>
            </div>
          </Card.Content>
        </Card>

        {/* Comments List */}
        <div className="space-y-4">
          {initialComments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      </section>
    </div>
  );
}
