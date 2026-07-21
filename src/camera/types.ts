export type CameraMode = 'photo' | 'video';
export type CameraStatus = 'idle' | 'requesting' | 'ready' | 'recording' | 'error';
export type CameraPermissionState = 'idle' | 'granted' | 'denied' | 'unsupported';
export type StabilizationStatus = 'active' | 'disabled' | 'unsupported';

export interface FocusPoint {
  x: number; // 0-1, left to right
  y: number; // 0-1, top to bottom
  timestamp: number;
}

export interface FocusExposureState {
  focusPoint: FocusPoint | null;
  exposureCompensation: number; // -2 to +2
  isAEAFLocked: boolean;
  focusModeSupported: boolean;
  exposureSupported: boolean;
}

export interface CameraDevice {
  deviceId: string;
  kind: MediaDeviceKind;
  label: string;
}

export interface CaptureItem {
  id: string;
  kind: 'photo' | 'video';
  name: string;
  url: string;
  createdAt: string;
  thumbnailUrl?: string;
}

export interface CameraRecordingSettings {
  enableStabilization: boolean;
  highFrameRate: boolean;
  highResolution: boolean;
  autofocus: boolean;
  autoExposure: boolean;
  autoWhiteBalance: boolean;
}