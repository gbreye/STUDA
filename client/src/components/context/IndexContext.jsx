import { createContext, useContext, useState, useMemo, useCallback } from "react";

const IndexContext = createContext(null);

export const IndexProvider = ({ children }) => {
  const [grabbing, setGrabbing] = useState(false);
  const [topIndex, setTopIndex] = useState(1);

  const bringToFront = useCallback(() => {
    let nextIndex;
    setTopIndex((prev) => {
      nextIndex = prev + 1;
      return nextIndex;
    });
    return nextIndex;
  }, []);

  const value = useMemo(
    () => ({ grabbing, setGrabbing, bringToFront }),
    [grabbing, bringToFront]
  );

  return (
    <IndexContext.Provider value={value}>
      {children}
    </IndexContext.Provider>
  );
};

export const useIndex = () => {
  const context = useContext(IndexContext);
  if (!context) throw new Error("useIndex must be used within an IndexProvider");
  return context;
};
