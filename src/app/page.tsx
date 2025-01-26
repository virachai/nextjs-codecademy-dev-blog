// page.tsx
import { nunito, spaceMono } from "./fonts"; // Import the fonts from fonts.ts
import styles from "./page.module.css";
import Post from "@/components/Post/Post";
import { POSTS, Post as PostType } from "@/data/postData";
import BlogThumbnail from "../../public/blog_thumbnail.jpg";

export default function Home() {
  const featuredPost = POSTS[Math.floor(Math.random() * POSTS.length)];

  return (
    <div>
      <main className={styles.main}>
        <div className={styles.header}>
          {/* Apply the spaceMono font to the <h1> */}
          <h1 className={`${spaceMono.variable} ${styles.spaceMono}`}>
            Codecademy <span className={styles.accent}>&lt;Dev&gt;</span> Blog
          </h1>
          {/* Apply the nunito font to the <h4> */}
          <h4 className={`${nunito.variable} ${styles.nunito}`}>
            A portal for Codecademy thoughts
          </h4>
        </div>
        <div className={styles.featuredPost}>
          <h2>Featured Post</h2>
          <Post post={featuredPost} image={BlogThumbnail.src} local={true} />
        </div>
        <ul className={styles.postsList}>
          {POSTS.map((post: PostType) => (
            <li key={post.slug} className={styles.postItem}>
              <Post
                post={post}
                image="https://images.unsplash.com/photo-1621193793262-4127d9855c91?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                local={false}
              />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
