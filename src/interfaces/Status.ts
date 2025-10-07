export type StatusValues = "RUNNING" | "STOPPED";

export interface Status {
  status: StatusValues;
  setStatus: (status: StatusValues) => void;
}