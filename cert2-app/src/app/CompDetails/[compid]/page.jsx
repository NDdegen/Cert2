"use client";

import CompDetails from "@/components/CompDetails";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import axios from "axios";

export default function DetailPage() {
  const params = useParams();
  const compid = params?.compid;
  const [comp, setComp] = useState(null);

  const getComp = async () => {
    const response = await axios.get(
      "http://localhost:8844/companies/" + compid,
    );
    setComp(response.data);
  };

  useEffect(() => {
    getComp();
  }, [compid]);

  if (!comp) return <p>Laddar...</p>;

  return (
    <main>
      <div>
        <CompDetails comp={comp} getComp={getComp} />
      </div>
    </main>
  );
}
