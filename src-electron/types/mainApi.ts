import type { IPCInvokeHandle, IPCSend } from "./ipc";
import type { IpcMainInvokeEvent, IpcMainEvent } from "electron";

export interface IPCHandlers {
  invoke: {
    [K in keyof IPCInvokeHandle]: (
      event: IpcMainInvokeEvent,
      ...args: Parameters<IPCInvokeHandle[K]>
    ) => ReturnType<IPCInvokeHandle[K]>;
  };

  on: {
    [K in keyof IPCSend]: (
      event: IpcMainEvent,
      ...args: Parameters<IPCSend[K]>
    ) => void;
  };
}
