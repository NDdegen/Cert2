import { create } from "zustand";
import axios from "axios";

export const useStoreComp = create((set) => ({
  comp: [],

  getComp: async () => {
    const response = await axios.get("http://localhost:8844/companies");
    set({ comp: response.data });
  },
}));
