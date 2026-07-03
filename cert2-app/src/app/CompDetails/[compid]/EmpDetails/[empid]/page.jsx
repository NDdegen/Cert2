"use client";

import EmpDelete from "@/components/EmpDelete";
import EmpDetails from "@/components/EmpDetails";
import EmpUpdate from "@/components/EmpUpdate";
import styles from "./page.module.css";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";

export default function EmpDetailPage() {
  const [emp, setEmp] = useState(null);
  const [comp, setComp] = useState(null);

  const params = useParams();
  const compid = params?.compid;
  const empid = params?.empid;
  const router = useRouter();

  const getEmp = async () => {
    const response = await axios.get(
      "http://localhost:8844/employees/" + empid,
    );
    setEmp(response.data);
  };

  const getComp = async () => {
    const response = await axios.get(
      "http://localhost:8844/companies/" + compid,
    );
    setComp(response.data);
  };

  useEffect(() => {
    getEmp();
    getComp();
  }, [empid, compid]);

  return (
    <main className={styles.main}>
      <EmpDetails emp={emp} comp={comp} />
      <EmpUpdate emp={emp} getEmp={getEmp} getComp={getComp}/>
      <EmpDelete emp={emp} comp={comp} />
      <button className={styles.button} onClick={() => router.back()}>
        Gå tillbaka
      </button>
    </main>
  );
}
