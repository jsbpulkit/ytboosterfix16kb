import React, { createContext, useContext, useState } from "react";

// 1. Create the context
const SelectedRouteContext = createContext();

// 2. Create a provider component
export const SelectedRouteProvider = ({ children }) => {
  const [selectedRoute, setSelectedRoute] = useState("my-capmaign");

  return (
    <SelectedRouteContext.Provider value={{ selectedRoute, setSelectedRoute }}>
      {children}
    </SelectedRouteContext.Provider>
  );
};

// 3. Custom hook for easier usage
export const useSelectedRoute = () => {
  const context = useContext(SelectedRouteContext);
  if (!context) {
    throw new Error("useSelectedRoute must be used within a SelectedRouteProvider");
  }
  return context;
};
