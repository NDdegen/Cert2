import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <li>
          <Link href={"/"}>Startsida</Link>
        </li>
        <li>
          <Link href={"/companies"}>Företag</Link>
        </li>
        <li>
          <Link href={"/employees"}>Anställda</Link>
        </li>
      </nav>
    </header>
  );
}
