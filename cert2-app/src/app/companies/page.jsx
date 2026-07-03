import styles from "./page.module.css";
import CompList from "@/components/CompList";
import CompForm from "@/components/CompForm";

export default function Companies() {
  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>Samtliga företag</h1>
      <div className={styles.comp}>
        <CompList />
      </div>
      <div className={styles.form}>
        <CompForm />
      </div>
    </main>
  );
}
