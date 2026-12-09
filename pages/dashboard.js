import styles from "../styles/Docs.module.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import config from "../utils/config.json";

export default function Dashboard() {
  return (
    <>
      <Header />
      <div className={styles.page}>
        <h1 className={styles.title}>Add the bot</h1>
        <section className={styles.section}>
          <p>
            The dashboard is no longer available. To set up the captcha, invite
            the bot to your server, then use the <code>/captcha</code> command.
          </p>
          <a href={config.invite} target="_blank" rel="noreferrer">
            <p className="button round center">Add the bot</p>
          </a>
        </section>
      </div>
      <Footer />
    </>
  );
}
