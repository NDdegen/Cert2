"use client";

import axios from "axios";
import { useForm } from "react-hook-form";
import styles from "./CompDetails.module.css";
import { useEffect, useState } from "react";

export default function EmpAdd({ comp, getEmp }) {
  const { register, handleSubmit, reset } = useForm();
  const [companies, setComp] = useState([]);

  const getComp = async () => {
    const response = await axios.get("http://localhost:8844/companies");
    setComp(response.data);
  };

  useEffect(() => {
    if(!comp) {
        getComp();
    }
  }, [comp]);

  const onSubmit = async (data) => {
    const companyId = comp ? comp._id : data.companyId;

    if (!companyId) {
      alert("Du måste välja ett företag till den anställde");
      return;
    }
    await axios.post("http://localhost:8844/employees", {
      ...data,
      companyId: companyId,
    });
    await getEmp();
    reset();
  };

  return (
    <main>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.divEmpAdd}>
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

          {!comp && (
            <div className={styles.divHeadingInputs}>
              <p className={styles.inputHeading}>Företag</p>
              <select className={styles.input} {...register("companyId")}>
                <option value="">Välj företag</option>
                {companies.map((company) => (
                  <option key={company._id} value={company._id}>
                    {company.cname}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        <div className={styles.divButtonAdd}>
          <button className={styles.button} type="submit">
            Lägg till anställd
          </button>
        </div>
      </form>
    </main>
  );
}
