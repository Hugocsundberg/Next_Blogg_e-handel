import { useEffect, useState } from "react";
import client from "../client";
import { PostLight, Product } from "../generalTypes";

const useLazyLoad = (
  query: string | undefined,
  incrementBy: number,
  initialResult?: Array<Product> | Array<PostLight>
) => {
  const [result, setResult] = useState<Array<Product> | Array<PostLight>>(
    initialResult ?? []
  );
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<Array<Error>>([]);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (!hasMore || !query) return;
    let cancelled = false;
    client
      .fetch(query)
      .then((data: Array<Product> | Array<PostLight>) => {
        if (cancelled) return;
        if (data.length > incrementBy) {
          setHasMore(true);
          data.pop();
        } else {
          setHasMore(false);
        }

        setResult((prevData): Array<Product> | Array<PostLight> => {
          if (prevData.length === 0 || data.length === 0) {
            return [...prevData, ...data] as Array<Product> | Array<PostLight>;
          }
          if ("sold" in prevData[0] && "sold" in data[0]) {
            return [...prevData, ...data] as Array<Product>;
          }
          if (!("sold" in prevData[0]) && !("sold" in data[0])) {
            return [...prevData, ...data] as Array<PostLight>;
          }
          setErrors((prev) => [...prev, new Error("Multiple types in Array")]);
          return [];
        });
        setLoading(false);
      })
      .catch((e: Error) => {
        if (!cancelled) setErrors((prev) => [...prev, e]);
      });
    return () => {
      cancelled = true;
    };
  }, [query, hasMore, incrementBy]);

  useEffect(() => {
    if (errors.length > 0) console.error(errors);
  }, [errors]);

  return { result, loading, hasMore, setResult };
};

export default useLazyLoad;
