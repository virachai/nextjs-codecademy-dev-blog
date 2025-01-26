import React from "react";
import styles from "./Post.module.css";
import Link from "next/link";

type PostProps = {
  post: {
    slug: string;
    title: string;
    author: string;
    publishDate: string;
    summary: string;
  };
  image: string;
  local?: boolean;
};

export default function Post({
  post: { slug, title, author, publishDate, summary },
  image,
  local = false,
}: PostProps) {
  return (
    <Link className={styles.containerLink} href={`/post/${slug}`}>
      <div className={styles.imageContainer}>
        {local ? (
          <img className={styles.postImage} src={image} alt={title} />
        ) : (
          <img
            className={styles.postImage}
            src={image}
            alt={title}
            width={500}
            height={500}
          />
        )}
      </div>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.summary}>{summary}</p>
      <small className={styles.info}>
        {publishDate} | {author}
      </small>
    </Link>
  );
}
