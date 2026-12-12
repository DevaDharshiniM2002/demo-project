import { useEffect, useState } from "react";
import { request } from "../api.js";

// GET helper with loading/error state. Pass null to skip the request. Cancels stale requests.
export default function useApi(path) {
  const [state, setState] = useState({ data: null, loading: !!path, error: null });

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    request(path, { signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") setState({ data: null, loading: false, error: error.message });
      });
    return () => controller.abort();
  }, [path]);

  return state;
}
