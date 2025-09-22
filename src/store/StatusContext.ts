import type { Status } from "@interfaces/Status";
import { createContext } from 'react';


const StatusContext = createContext<Status>({
  status: "STOPPED",
  setStatus: () => {}
});

export default StatusContext;