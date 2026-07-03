"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import styles from "./CompDetails.module.css";
import { useEffect } from "react";

export default function CompUpdate({ comp, getComp }) {
  const params = useParams();
  const compid = params?.compid;
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (comp) {
      reset({
        cname: comp.cname,
        founded: comp.founded,
      });
    }
  }, [comp, reset]);

  const onSubmit = async (data) => {
    const confirmation = window.confirm(
      "Vill du verkligen ändra information om " + comp.cname + "?",
    );
    if (!confirmation) return;
    await axios.put("http://localhost:8844/companies/" + compid, data);
    getComp();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.divUpdateComp}>
        <div className={styles.divHeadingInputs}>
          <p className={styles.inputHeading}>Företagsnamn</p>
          <input
            className={styles.input}
            type="text"
            {...register("cname")}
            placeholder="företag"
          ></input>
        </div>
        <div className={styles.divHeadingInputs}>
          <p className={styles.inputHeading}>Grundande</p>
          <input
            className={styles.input}
            type="number"
            {...register("founded")}
            placeholder="årtal"
          ></input>
        </div>
      </div>
      <div className={styles.divButtonUpdate}>
        <button className={styles.button} type="submit">
          Uppdatera företag
        </button>
      </div>
    </form>
  );
}
