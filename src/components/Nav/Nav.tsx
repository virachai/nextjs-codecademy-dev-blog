import React from "react";
import Link from "next/link";

import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link href="/">
          <span className={`${styles.accent} ${styles.spaceMono}`}>
            &lt;Dev&gt;
          </span>
        </Link>
      </div>
    </nav>
  );
}
