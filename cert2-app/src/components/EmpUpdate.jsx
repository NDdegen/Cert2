"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./EmpDetails.module.css";

export default function EmpUpdate({ emp, getEmp }) {
  const params = useParams();
  const empid = params?.empid;
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm();
  const [companies, setCompanies] = useState([]);

  const getCompanies = async () => {
    const response = await axios.get("http://localhost:8844/companies");
    setCompanies(response.data);
  };

  useEffect(() => {
    getCompanies();
  }, []);

  useEffect(() => {
    if (emp) {
      reset({
        ename: emp.ename,
        age: emp.age,
        salary: emp.salary,
        companyId: emp.companyId?._id || emp.companyId,
      });
    }
  }, [emp, reset]);

  const onSubmit = async (data) => {
    const confirmation = window.confirm(
      "Vill du verkligen ändra information om " + emp.ename + "?",
    );
    if (!confirmation) return;
    await axios.put("http://localhost:8844/employees/" + empid, data);
    getEmp();
    router.push("/CompDetails/"+data.companyId+"/EmpDetails/"+empid);
  };

  return (
    <main>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <h2 className={styles.headingUpdate}>
          Uppdatera profil för {emp?.ename}
        </h2>
        <div className={styles.divInput}>
          <div className={styles.divHeadingInputs}>
            <p className={styles.inputHeading}>Namn</p>
            <input
              className={styles.input}
              type="text"
              {...register("ename")}
              placeholder="namn"
            ></input>
          </div>
          <div className={styles.divHeadingInputs}>
            <p className={styles.inputHeading}>Ålder</p>
            <input
              className={styles.input}
              type="number"
              {...register("age")}
              placeholder="ålder"
            ></input>
          </div>
          <div className={styles.divHeadingInputs}>
            <p className={styles.inputHeading}>Lön</p>
            <input
              className={styles.input}
              type="number"
              {...register("salary")}
              placeholder="lön"
            ></input>
          </div>
          <div className={styles.divHeadingInputs}>
            <p className={styles.inputHeading}>Företag</p>
            <select className={styles.input} {...register("companyId")}>
              {companies.map((company) => (
                <option key={company._id} value={company._id}>
                  {company.cname}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles.divButtonUpdate}>
          <button className={styles.button} type="submit">
            Uppdatera
          </button>
        </div>
      </form>
    </main>
  );
}

/* Gå tillbaka till detaljsida företag
const onSubmit = async (data) => {
        const confirmation = window.confirm("Vill du verkligen ändra information om "+emp.ename+"?")
        if(!confirmation)return;
        await axios.put("http://localhost:8844/employees/"+empid, data);
        router.push("/CompDetails/"+emp.companyId)
    }
*/

/* Kod utan props

"use client"

import axios from "axios";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./EmpDetails.module.css"

export default function EmpUpdate(){

    const params = useParams();
    const empid = params?.empid;
    const router = useRouter();
    const {register, handleSubmit, reset} = useForm();
    const [emp, setEmp] = useState();


    const getEmp = async() => {
        const response = await axios.get("http://localhost:8844/employees/"+empid);
        setEmp(response.data);

        reset({
            ename: response.data.ename,
            age: response.data.age
        });
    }

    useEffect(()=> {
        getEmp();
    }, [empid])

    const onSubmit = async (data) => {
        await axios.put("http://localhost:8844/employees/"+empid, data);
        router.push("/CompDetails/"+emp.companyId)
    }

    return(
        <main>
        <form className={styles.form} onSubmit = {handleSubmit(onSubmit)}>
            <h2 className={styles.headingUpdate}>Uppdatera profil för {emp?.ename}</h2>
            <div className={styles.divInput}>
                <input className={styles.input} type="text" {...register("ename")} placeholder="namn"></input>
                <input className={styles.input} type="number" {...register("age")} placeholder="ålder"></input>
            </div>
            <div className={styles.divButtonUpdate}>
                <button className={styles.button} type="submit">Uppdatera</button>
            </div>
        </form>
        </main>
    )
}

*/

/* Uppdatering utan props
router.push("/CompDetails/"+emp.companyId);
*/
