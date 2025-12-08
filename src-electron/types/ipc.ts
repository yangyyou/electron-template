export type IPCInvokeReply<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export interface IPCInvokeCall {
  hello: (caller: string) => string;
}

export interface IPCSend {
  world: (caller: string) => string;
}

export type IPCInvokeHandle = {
  [K in keyof IPCInvokeCall]: (
    ...args: Parameters<IPCInvokeCall[K]>
  ) => Promise<ReturnType<IPCInvokeCall[K]>> | ReturnType<IPCInvokeCall[K]>;
};

export type IPCInvoke = {
  [K in keyof IPCInvokeCall]: (
    ...args: Parameters<IPCInvokeCall[K]>
  ) => IPCInvokeReply<ReturnType<IPCInvokeCall[K]>>;
};
