"use client";

import axios from "axios";
import { useForm } from "react-hook-form";
import styles from "./CompForm.module.css";
import { useStoreComp } from "@/utils/api";

export default function CompForm() {
  const { register, handleSubmit, reset } = useForm();
  const { getComp } = useStoreComp();

  const onSubmit = async (data) => {
    await axios.post("http://localhost:8844/companies/", data);
    getComp();
    reset();
  };

  return (
    <form className={styles.main} onSubmit={handleSubmit(onSubmit)}>
      <h1>Lägg till företag</h1>
      <div className={styles.row}>
        <div>
          <p className={styles.inputHeading}>Företagsnamn</p>
          <input
            className={styles.input}
            type="text"
            {...register("cname")}
            placeholder="Företag"
          ></input>
        </div>
        <div>
          <p className={styles.inputHeading}>Grundat</p>
          <input
            className={styles.input}
            type="number"
            {...register("founded")}
            placeholder="Årtal"
          ></input>
        </div>
        <button className={styles.button} type="submit">
          Lägg till företag
        </button>
      </div>
    </form>
  );
}
