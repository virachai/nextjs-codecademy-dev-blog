// "use client";

// import React, { useEffect } from "react";
// import { POSTS_BY_SLUG } from "../../../data/postData";
// import { CONTENTS_BY_SLUG } from "../../../data/postContentData";
// import DownloadButton from "../../../components/DownloadButton/DownloadButton";
// import styles from "./page.module.css";

// type PageProps = {
//   params: {
//     slug: string;
//   };
// };

// export default function Page({ params }: PageProps) {
//   const slug = params.slug;
//   const post = POSTS_BY_SLUG[slug];
//   const content = CONTENTS_BY_SLUG[slug];

//   useEffect(() => {
//     document.title = slug;
//     const metaDescription = document.createElement("meta");
//     metaDescription.title = "description";
//     metaDescription.content = slug;
//     document.head.appendChild(metaDescription);
//   }, [slug]);

//   if (!post) {
//     throw new Error(`Post not found for slug: ${slug}`);
//   }
//   return (
//     <div className={styles.container}>
//       <h1>{post.title}</h1>
//       <small>
//         {post.publishDate} | {post.author}
//       </small>
//       <p>{content?.copy}</p>
//       <DownloadButton />
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import { POSTS_BY_SLUG } from "../../../data/postData";
import { CONTENTS_BY_SLUG } from "../../../data/postContentData";
import DownloadButton from "../../../components/DownloadButton/DownloadButton";
import styles from "./page.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default function Page({ params }: PageProps) {
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    params.then((resolvedParams) => {
      setSlug(resolvedParams.slug);
    });
  }, [params]);

  useEffect(() => {
    if (slug) {
      document.title = slug;
      const metaDescription = document.createElement("meta");
      metaDescription.name = "description"; // fixed typo
      metaDescription.content = slug;
      document.head.appendChild(metaDescription);
    }
  }, [slug]);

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
