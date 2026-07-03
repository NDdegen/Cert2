"use client";

import { useRouter } from "next/navigation";
import axios from "axios";
import styles from "./CompDetails.module.css";

export default function CompDelete({ comp }) {
  const router = useRouter();

  const deleteComp = async () => {
    const confirmation = window.confirm(
      "Vill du verkligen radera " + comp.cname + " från sidan?",
    );
    if (!confirmation) return;
    const response = await axios.delete("http://localhost:8844/companies/" + comp._id);
    console.log(response.data);
    router.push("/");
  };

  return (
    <button className={styles.button} onClick={deleteComp}>
      Radera {comp.cname}
    </button>
  );
}

