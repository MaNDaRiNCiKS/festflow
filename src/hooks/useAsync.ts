import { useCallback, useEffect, useRef, useState } from "react";

type AsyncStatus = "idle" | "pending" | "success" | "error";

interface AsyncState<T> {
  data: T | null;
  status: AsyncStatus;
  error: Error | null;
  isLoading: boolean;
  refetch: () => void;
}

export function useAsync<T>(
  asyncFn: () => Promise<T>,
  deps: unknown[] = [],
  immediate = true
): AsyncState<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [error, setError] = useState<Error | null>(null);
  const cancelRef = useRef(false);

  // Re-assign the latest function on each render
  const fnRef = useRef(asyncFn);
  fnRef.current = asyncFn;

  const execute = useCallback(() => {
    cancelRef.current = false;
    setStatus("pending");
    setError(null);

    fnRef
      .current()
      .then((result) => {
        if (!cancelRef.current) {
          setData(result);
          setStatus("success");
        }
      })
      .catch((err) => {
        if (!cancelRef.current) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setStatus("error");
        }
      });
  }, []);

  useEffect(() => {
    if (immediate) execute();
    return () => {
      cancelRef.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {
    data,
    status,
    error,
    isLoading: status === "pending",
    refetch: execute,
  };
}
