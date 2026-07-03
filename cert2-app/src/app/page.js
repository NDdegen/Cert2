"use client"

import styles from "./page.module.css";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Home() {

  const params = useParams();
  const compid = params?.compid;

  return (
      <main className={styles.main}>
        <h1 className={styles.headingBig}>Register över företag och anställda</h1>
        <div className={styles.links}>
          <Link href={"/companies"}>
            Klicka här för att se samtliga företag
          </Link>
        </div>
        <div className={styles.links}>
          <Link href={"/employees"}>
            Klicka här för att se samtliga anställda
          </Link>
        </div>    
      </main>
  );
}
