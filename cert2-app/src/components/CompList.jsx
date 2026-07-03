"use client";

import { useStoreComp } from "@/utils/api";
import Link from "next/link";
import { useEffect } from "react";
import styles from "./CompList.module.css";

export default function CompList() {
  const { comp, getComp } = useStoreComp();

  useEffect(() => {
    getComp();
  }, []);

  console.log(comp);

  return (
    <main className={styles.main}>
      <ul className={styles.compGrid}>
        {comp.map((comp) => (
          <li className={styles.list} key={comp._id}>
            <Link href={"/CompDetails/" + comp._id}>{comp.cname}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
