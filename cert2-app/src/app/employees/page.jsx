import EmpList from "@/components/EmpList";
import styles from "./page.module.css";

export default function Employees() {
  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>Samtliga anställda</h1>
      <div className={styles.divEmpList}>
        <EmpList />
      </div>
    </main>
  );
}
