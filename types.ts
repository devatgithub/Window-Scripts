export interface ScriptOptions {
  cleanTemp: boolean;
  cleanWindowsOld: boolean;
  emptyRecycleBin: boolean;
  flushDNS: boolean;
  optimizeStorage: boolean;
  removeBloatware: boolean;
  disableTelemetry: boolean;
  updateApps: boolean;
  createRestorePoint: boolean;
}

export interface GeneratedScript {
  code: string;
  explanation: string;
}

export type GenerationStatus = 'idle' | 'loading' | 'success' | 'error';
