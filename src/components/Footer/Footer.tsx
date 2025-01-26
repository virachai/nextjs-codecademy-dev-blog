import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h3 className={styles.spaceMono}>
          Codecademy <span className={styles.accent}>&lt;Dev&gt;</span> Blog
        </h3>
        <h4 className={styles.nunito}>
          Like what you&apos;re reading? Subscribe to our newsletter!
        </h4>
        <form>
          <input
            className={styles.input}
            type="text"
            placeholder="email"
          ></input>
          <button className={styles.button} type="button">
            Subscribe
          </button>
        </form>
      </div>
    </footer>
  );
}
