import type { ReactNode } from "react";
import type { StatusValues } from "@interfaces/Status";
import { useState } from "react";
import StatusContext from "@store/StatusContext";


const StatusContextProvider = ({ children } : { children: ReactNode }) => {

  const [status, setState] = useState<StatusValues>('STOPPED');

  const changeStatus = (newStatus: StatusValues) => {
    console.info('New status', newStatus);
    setState(newStatus);
  }

  const statusContextValue = {
    status,
    setStatus: changeStatus
  }

  return (
    <StatusContext.Provider value={statusContextValue}>{children}</StatusContext.Provider>
  )
}

export default StatusContextProvider;