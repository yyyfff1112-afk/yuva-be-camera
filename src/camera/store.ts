import { create } from 'zustand';
import type { CameraDevice, CameraMode, CameraPermissionState, CameraStatus, CaptureItem, StabilizationStatus, CameraRecordingSettings, FocusPoint, FocusExposureState } from './types';

interface CameraStoreState {
  mode: CameraMode;
  status: CameraStatus;
  permission: CameraPermissionState;
  devices: CameraDevice[];
  activeDeviceId: string | null;
  stream: MediaStream | null;
  isFacingModeFront: boolean;
  captures: CaptureItem[];
  error: string | null;
  stabilizationStatus: StabilizationStatus;
  recordingSettings: CameraRecordingSettings;
  focusExposure: FocusExposureState;
  setMode: (mode: CameraMode) => void;
  setStatus: (status: CameraStatus) => void;
  setPermission: (permission: CameraPermissionState) => void;
  setDevices: (devices: CameraDevice[]) => void;
  setActiveDeviceId: (deviceId: string | null) => void;
  setStream: (stream: MediaStream | null) => void;
  setFacingMode: (front: boolean) => void;
  setError: (error: string | null) => void;
  setStabilizationStatus: (status: StabilizationStatus) => void;
  setRecordingSettings: (settings: Partial<CameraRecordingSettings>) => void;
  setFocusPoint: (point: FocusPoint | null) => void;
  setExposureCompensation: (value: number) => void;
  setAEAFLocked: (locked: boolean) => void;
  setFocusExposureSupport: (focusModeSupported: boolean, exposureSupported: boolean) => void;
  addCapture: (capture: CaptureItem) => void;
  clearCaptures: () => void;
  reset: () => void;
}

const initialState = {
  mode: 'photo' as CameraMode,
  status: 'idle' as CameraStatus,
  permission: 'idle' as CameraPermissionState,
  devices: [] as CameraDevice[],
  activeDeviceId: null as string | null,
  stream: null as MediaStream | null,
  isFacingModeFront: true,
  captures: [] as CaptureItem[],
  error: null as string | null,
  stabilizationStatus: 'unsupported' as StabilizationStatus,
  recordingSettings: {
    enableStabilization: true,
    highFrameRate: true,
    highResolution: true,
    autofocus: true,
    autoExposure: true,
    autoWhiteBalance: true,
  } as CameraRecordingSettings,
  focusExposure: {
    focusPoint: null,
    exposureCompensation: 0,
    isAEAFLocked: false,
    focusModeSupported: false,
    exposureSupported: false,
  } as FocusExposureState,
};

export const useCameraStore = create<CameraStoreState>((set) => ({
  ...initialState,
  setMode: (mode) => set({ mode }),
  setStatus: (status) => set({ status }),
  setPermission: (permission) => set({ permission }),
  setDevices: (devices) => set({ devices }),
  setActiveDeviceId: (deviceId) => set({ activeDeviceId: deviceId }),
  setStream: (stream) => set({ stream }),
  setFacingMode: (front) => set({ isFacingModeFront: front }),
  setError: (error) => set({ error }),
  addCapture: (capture) =>
    set((state) => ({
      captures: [capture, ...state.captures].slice(0, 12),
    })),
  clearCaptures: () => set({ captures: [] }),
  setStabilizationStatus: (status) => set({ stabilizationStatus: status }),
  setRecordingSettings: (settings) =>
    set((state) => ({
      recordingSettings: { ...state.recordingSettings, ...settings },
    })),
  setFocusPoint: (point) =>
    set((state) => ({
      focusExposure: { ...state.focusExposure, focusPoint: point },
    })),
  setExposureCompensation: (value) =>
    set((state) => ({
      focusExposure: { ...state.focusExposure, exposureCompensation: Math.max(-2, Math.min(2, value)) },
    })),
  setAEAFLocked: (locked) =>
    set((state) => ({
      focusExposure: { ...state.focusExposure, isAEAFLocked: locked },
    })),
  setFocusExposureSupport: (focusModeSupported, exposureSupported) =>
    set((state) => ({
      focusExposure: { ...state.focusExposure, focusModeSupported, exposureSupported },
    })),
  reset: () => set(initialState),
}));
