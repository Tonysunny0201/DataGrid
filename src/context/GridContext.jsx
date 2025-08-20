import React, { createContext, useContext } from "react";

const GridContext = createContext(null);

export const GridProvider = ({ value, children }) => {
  return <GridContext.Provider value={value}>{children}</GridContext.Provider>;
};

export const useGrid = () => useContext(GridContext);

export default GridContext;
