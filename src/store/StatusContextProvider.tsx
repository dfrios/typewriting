import type { ReactNode } from "react";
import type { StatusValue } from "@interfaces/Status";
import { useState } from "react";
import StatusContext from "@store/StatusContext";


const StatusContextProvider = ({ children } : { children: ReactNode }) => {

  const [status, setState] = useState<StatusValue>('STOPPED');

  const changeStatus = (newStatus: StatusValue) => {
    console.info('New status', newStatus);
    setState(newStatus);
  }

  const statusContextValue = {
    status,
    setState: changeStatus
  }

  return (
    <StatusContext.Provider value={statusContextValue}>{children}</StatusContext.Provider>
  )
}

export default StatusContextProvider;