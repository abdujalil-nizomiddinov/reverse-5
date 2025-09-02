import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/config";

export const useCollection = (collectionName) => {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const unsubscribe = onSnapshot(
        collection(db, collectionName),
        (snapshot) => {
          let docs = [];
          snapshot.forEach((doc) => docs.push({ id: doc.id, ...doc.data() }));
          setData(docs);
          setIsPending(false);
        },
        (err) => {
          console.log(err.message);
          setError(err);
          setIsPending(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      setError(err);
      setIsPending(false);
    }
  }, [collectionName]);

  return { data, isPending, error };
};
