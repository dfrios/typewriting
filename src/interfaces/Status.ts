export type StatusValue = "RUNNING" | "STOPPED";

export interface Status {
  status: StatusValue;
  setStatus: (status: StatusValue) => void;
}