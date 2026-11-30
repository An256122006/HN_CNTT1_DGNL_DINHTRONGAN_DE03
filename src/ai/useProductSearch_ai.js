import { useEffect, useState } from "react";
import api from "../api/axiosClient.js";

export default function useProductSearch(params) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { q = "", category = "", status = "", page = 1, limit = 10 } = params;

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const res = await api.get("/products", {
          params: { q, category, status, page, limit },
        });

        if (active) {
          setData(res.data.data);
          setTotal(res.data.total);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ??
            err.message ??
            "Không thể tải danh sách sản phẩm."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [q, category, status, page, limit]);

  return { data, total, loading, error };
}