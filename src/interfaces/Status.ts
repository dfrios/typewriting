export type tStatusValues = "RUNNING" | "STOPPED";

export interface Status {
  status: tStatusValues;
  setStatus: (status: tStatusValues) => void;
}

export const StatusValues = {
  'STOPPED': 'STOPPED',
  'RUNNING': 'RUNNING',
}