import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboardServices";

export const useDashboard = () => {
  const [data, setData] = useState<any>();
  const [loading, setLoading] =
    useState(true);

  const fetchDashboard = async () => {
    try {
      const result =
        await getDashboard();

      setData(result);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return {
    data,
    loading,
    refresh: fetchDashboard,
  };
};