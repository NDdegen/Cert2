"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import EmpAdd from "./EmpAdd";
import styles from "./CompDetails.module.css";
import CompDelete from "./CompDelete";
import CompUpdate from "./CompUpdate";
import { useRouter } from "next/navigation";

export default function CompDetails({ comp, getComp }) {
  const [emp, setEmp] = useState([]);
  const router = useRouter();

  const getEmp = async () => {
    const response = await axios.get(
      "http://localhost:8844/companies/" + comp._id + "/employees",
    );
    setEmp(response.data);
  };

  useEffect(() => {
    getEmp();
  }, [comp._id]);

  return (
    <main className={styles.main}>
      <h1 className={styles.headingBig}>Information om {comp.cname}</h1>
      <h2>
        Antal anställda i {comp.cname}: {emp.length}
      </h2>
      <h2>
        {comp.cname} grundades {comp.founded}
      </h2>

      <div className={styles.empList}>
        {emp.map((emp) => (
          <p key={emp._id}>
            <Link
              className={styles.list}
              href={"/CompDetails/" + comp._id + "/EmpDetails/" + emp._id}
            >
              {emp.ename} - {emp.age} år - Lön: {emp.salary}kr
            </Link>
          </p>
        ))}
      </div>

      <div className={styles.divDetails}>
        <h2 className={styles.heading}>
          Lägg till en anställd till {comp.cname}
        </h2>
        <EmpAdd comp={comp} getEmp={getEmp} />
      </div>

      <div className={styles.divDetails}>
        <h2 className={styles.heading}>
          Uppdatera information om {comp.cname}
        </h2>
        <CompUpdate comp={comp} getComp={getComp} />
      </div>

      <div className={styles.divDetails}>
        <h2 className={styles.heading}>Radera företaget {comp.cname}</h2>
        <CompDelete comp={comp} />
      </div>

      <Link className={styles.divButtonBack} href={"/companies/"}>
        <button className={styles.button} type="submit">
          Gå tillbaka
        </button>
      </Link>
    </main>
  );
}

/* Tillbakaknapp tillbaka till startsida
<Link className={styles.divButtonBack} href={"/"}>
        <button className={styles.button} type="submit">
          Gå tillbaka
        </button>
      </Link>
*/

/* Tillbakaknapp utifrån föregående sida
<button className={styles.button} onClick={() => router.back()}>Gå tillbaka</button>
*/
