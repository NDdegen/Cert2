"use client"

import styles from "./EmpDetails.module.css"

export default function EmpDetails({emp, comp}){

    return(
        <main>
            <h1 className={styles.heading}>Information om {emp?.ename} på {comp?.cname}</h1>
            <p className={styles.headingSmall}>Anställdes namn: {emp?.ename}</p>
            <p className={styles.headingSmall}>Anställdes ålder: {emp?.age}</p>
            <p className={styles.headingSmall}>Anställdes lön: {emp?.salary}</p>
        </main>
    )
}

/* Koden utan props

"use client"

import axios from "axios"
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./EmpDetails.module.css"

export default function EmpDetails(){

    const params = useParams();
    const empid = params?.empid;
    const compid = params?.compid;
    const [emp, setEmp] = useState({});
    const [comp, setComp] = useState({});

    const getEmp = async () => {
        const response = await axios.get("http://localhost:8844/employees/"+empid);
        setEmp (response.data);
    }

    const getComp = async () => {
        const response = await axios.get("http://localhost:8844/companies/"+compid);
        setComp (response.data);
    }

    useEffect(() => {
        getEmp();
        getComp();
    }, []);

    return(
        <main>
            <h1 className={styles.heading}>Information om {emp.ename} på {comp.cname}</h1>
            <p className={styles.headingSmall}>Anställdes namn: {emp.ename}</p>
            <p className={styles.headingSmall}>Anställdes ålder: {emp.age}</p>
        </main>
    )
}

*/