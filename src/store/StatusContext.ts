import type { Status } from "@interfaces/Status";
import { StatusValues } from "@interfaces/Status";
import { createContext } from 'react';


const StatusContext = createContext<Status>({
  status: StatusValues.STOPPED,
  setStatus: () => {}
});

export default StatusContext;