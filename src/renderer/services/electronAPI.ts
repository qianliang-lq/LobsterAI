/**
 * Safe wrapper for accessing window.electron API
 * Handles cases where preload script hasn't been loaded yet
 */

// Track whether the electron API is available
let electronAPI: any = null;
const waitingCallbacks: Array<() => void> = [];

// Helper to get the electron API with retries
export const getElectronAPI = (): any => {
  if (electronAPI) {
    return electronAPI;
  }
  
  electronAPI = (window as any).electron;
  if (electronAPI) {
    waitingCallbacks.forEach(cb => cb());
  }
  
  return electronAPI;
};

// Helper to wait for electron API to be ready
export const waitForElectronAPI = (timeout: number = 5000): Promise<boolean> => {
  return new Promise((resolve) => {
    if (getElectronAPI()) {
      resolve(true);
      return;
    }

    const timer = setTimeout(() => {
      resolve(false);
    }, timeout);

    const callback = () => {
      clearTimeout(timer);
      resolve(true);
    };

    waitingCallbacks.push(callback);
  });
};

// Safe access functions
export const getElectronPlatform = (): string | undefined => {
  return getElectronAPI()?.platform;
};

export const getElectronWindow = (): any => {
  return getElectronAPI()?.window;
};

export const getElectronStore = (): any => {
  return getElectronAPI()?.store;
};

export const getElectronIpcRenderer = (): any => {
  return getElectronAPI()?.ipcRenderer;
};

export const getElectronCowork = (): any => {
  return getElectronAPI()?.cowork;
};

export const getElectronShell = (): any => {
  return getElectronAPI()?.shell;
};

export const getElectronAppInfo = (): any => {
  return getElectronAPI()?.appInfo;
};

export const getElectronAutoLaunch = (): any => {
  return getElectronAPI()?.autoLaunch;
};

export const getElectronApi = (): any => {
  return getElectronAPI()?.api;
};

export const getElectronDialog = (): any => {
  return getElectronAPI()?.dialog;
};

export const getElectronNetworkStatus = (): any => {
  return getElectronAPI()?.networkStatus;
};

export const getElectronSkills = (): any => {
  return getElectronAPI()?.skills;
};

export const getElectronScheduledTasks = (): any => {
  return getElectronAPI()?.scheduledTasks;
};

export const getElectronPermissions = (): any => {
  return getElectronAPI()?.permissions;
};

export const getElectronIM = (): any => {
  return getElectronAPI()?.im;
};

// Monitor for changes (useful for detecting when preload script loads late)
export const onElectronAPIReady = (callback: () => void): (() => void) | undefined => {
  if (getElectronAPI()) {
    callback();
    return;
  }
  
  waitingCallbacks.push(callback);
  // Return unsubscribe function
  return () => {
    const index = waitingCallbacks.indexOf(callback);
    if (index > -1) {
      waitingCallbacks.splice(index, 1);
    }
  };
};
