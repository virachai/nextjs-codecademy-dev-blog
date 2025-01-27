"use client";

import React, { useEffect, useState } from "react";
import { POSTS_BY_SLUG } from "../../../data/postData";
import { CONTENTS_BY_SLUG } from "../../../data/postContentData";
import DownloadButton from "../../../components/DownloadButton/DownloadButton";
import styles from "./page.module.css";
import { Metadata } from "next"; // for layout.tsx and post/[slug]/page.tsx

type PageProps = {
  params: { slug: string }; // Changed this to be an immediate resolved object
};

type MetadataProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const { slug } = params;
  return {
    title: `Post: ${slug}`,
    description: `Details about the post ${slug}`,
  };
}

export default function Page({ params }: PageProps) {
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    setSlug(params.slug); // Immediately use the resolved slug
  }, [params]);

  if (!slug) {
    return <div>Loading...</div>;
  }

  const post = POSTS_BY_SLUG[slug];
  const content = CONTENTS_BY_SLUG[slug];

  if (!post) {
    throw new Error(`Post not found for slug: ${slug}`);
  }

  return (
    <div className={styles.container}>
      <h1>{post.title}</h1>
      <small>
        {post.publishDate} | {post.author}
      </small>
      <p>{content?.copy}</p>
      <DownloadButton />
    </div>
  );
}
