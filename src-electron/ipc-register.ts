import type { IpcMainEvent, IpcMainInvokeEvent } from "electron";
import { ipcMain } from "electron";
import type { IPCInvokeHandle, IPCInvoke, IPCSend } from "./types/ipc";
import type { IPCHandlers } from "./types/mainApi";

export class IPCMainRegister {
  handle<K extends keyof IPCInvokeHandle>(
    channel: K,
    listener: (
      event: IpcMainInvokeEvent,
      ...args: Parameters<IPCInvoke[K]>
    ) => ReturnType<IPCInvoke[K]>,
  ): void {
    ipcMain.handle(channel, listener);
  }

  on<K extends keyof IPCSend>(
    channel: K,
    listener: (event: IpcMainEvent, ...args: Parameters<IPCSend[K]>) => void,
  ): void {
    ipcMain.on(channel, listener);
  }

  public registerAll(handlers: IPCHandlers) {
    Object.entries(handlers.invoke).forEach(([channel, handler]) => {
      this.handle(
        channel as keyof IPCInvoke,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        handler as (event: IpcMainInvokeEvent, ...args: any[]) => any,
      );
    });

    Object.entries(handlers.on).forEach(([channel, handler]) => {
      this.on(channel as keyof IPCSend, handler);
    });
  }
}
