import React from "react";
import Link from "next/link";

// Importing the font from the shared font file
import { spaceMono } from "@/app/fonts";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link href="/">
          <span className={`${styles.accent} ${spaceMono}`}>&lt;Dev&gt;</span>
        </Link>
      </div>
    </nav>
  );
}
