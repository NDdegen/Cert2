"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import styles from "./EmpDetails.module.css";

export default function EmpDelete({ emp, comp }) {
  const router = useRouter();
  const params = useParams();
  const compid = params?.compid;

  const deleteEmp = async () => {
    const confirmation = window.confirm(
      "Vill du verkligen radera " + emp.ename + "?",
    );
    if (!confirmation) return;
    await axios.delete("http://localhost:8844/employees/" + emp._id);
    router.push("/CompDetails/" + compid);
  };

  return (
    <div className={styles.divButtonDelete}>
      <h2 className={styles.heading}>
        Radera {emp?.ename} från {comp?.cname}
      </h2>
      <button className={styles.button} onClick={deleteEmp}>
        Radera anställd
      </button>
    </div>
  );
}

/* Koden utan props

"use client"

import axios from "axios"
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./EmpDetails.module.css"

export default function EmpDelete(){

    const router = useRouter();
    const params = useParams();
    const empid = params?.empid;
    const compid = params?.compid;
    const [emp, setEmp] = useState(null);
    const [comp, setComp] = useState(null);


    const getEmp = async () => {
        const response = await axios.get("http://localhost:8844/employees/"+empid)
        setEmp(response.data)
    }

    const getComp = async () => {
        const response = await axios.get("http://localhost:8844/companies/" + compid);
        setComp(response.data);
    }

    useEffect(() => {
        getEmp();
        getComp();
    }, [empid, compid]);

    const deleteEmp = async () => {
        const confirmation = window.confirm("Vill du verkligen radera "+emp.ename+"?")
        if(!confirmation) return;
        await axios.delete("http://localhost:8844/employees/"+emp._id);
        router.push("/CompDetails/"+compid);
    }

    return(
        <div className={styles.divButtonDelete}>
            <h2 className={styles.heading}>Radera {emp?.ename} från {comp?.cname}</h2>
            <button className={styles.button} onClick = {deleteEmp} >Radera anställd</button>
        </div>
    )
}
*/
