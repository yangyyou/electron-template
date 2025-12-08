import type { IpcRendererEvent } from "electron";
import type { IPCInvokeCall, IPCSend } from "./ipc";

export interface IElectronAPI {
  invoke: <K extends keyof IPCInvokeCall>(
    channel: K,
    ...args: Parameters<IPCInvokeCall[K]>
  ) => Promise<ReturnType<IPCInvokeCall[K]>>;

  send: <K extends keyof IPCSend>(
    channel: K,
    ...args: Parameters<IPCSend[K]>
  ) => void;

  on: <K extends keyof IPCSend>(
    channel: K,
    listener: (
      event: IpcRendererEvent,
      ...args: Parameters<IPCSend[K]>
    ) => void,
  ) => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}
