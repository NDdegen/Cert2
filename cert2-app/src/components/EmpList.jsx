"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import styles from "./EmpList.module.css";
import Link from "next/link";
import EmpAdd from "./EmpAdd";

export default function EmpList() {
  const [emp, setEmp] = useState([]);

  const getEmp = async () => {
    const response = await axios.get("http://localhost:8844/employees");
    setEmp(response.data);
  };

  useEffect(() => {
    getEmp();
  }, []);

  return (
    <main className={styles.main}>
      <ul className={styles.empGrid}>
        {emp.map((emp) => (
          <li className={styles.list} key={emp._id}>
            <Link
              href={"/CompDetails/" + emp.companyId + "/EmpDetails/" + emp._id}
            >
              {emp.ename}
            </Link>
          </li>
        ))}
      </ul>

      <h1 className={styles.headingAdd}>Lägg till anställd</h1>
      <EmpAdd getEmp={getEmp} />
    </main>
  );
}

/*
{emp.map((emp) => (
          <li className={styles.list} key={emp._id}>
            <Link
              href={"/CompDetails/" + emp.companyId + "/EmpDetails/" + emp._id}
            >
              {emp.ename}
            </Link>
          </li>
*/
