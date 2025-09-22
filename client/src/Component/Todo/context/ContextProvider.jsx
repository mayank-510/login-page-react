import React, { createContext, useState } from "react";

export const updatedata = createContext();  // ye tumhara pehle ka name hi use ho

const ContextProvider = ({ children }) => {
  const [updata, setUPdata] = useState([]); // tumhara pehle ka state

  return (
    <updatedata.Provider value={{ updata, setUPdata }}>
      {children}
    </updatedata.Provider>
  );
};

export default ContextProvider;
