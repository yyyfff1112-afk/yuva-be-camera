import type { CameraDevice, CameraMode, CaptureItem } from './types';
import { createCaptureName, resolveDefaultDevice } from './utils';

export interface CameraEngineOptions {
  mode: CameraMode;
  deviceId?: string | null;
  facingFront?: boolean;
  enableStabilization?: boolean;
}

export interface CameraEngineHandle {
  start: () => Promise<void>;
  stop: () => Promise<void>;
  switchCamera: () => Promise<void>;
  capture: () => Promise<CaptureItem | null>;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<CaptureItem | null>;
  setStabilization: (enabled: boolean) => Promise<void>;
}

/**
 * Detects if the browser supports video stabilization constraints
 */
function supportsVideoStabilization(): boolean {
  try {
    return 'videoStabilization' in MediaStreamTrack.prototype.getSettings?.call?.({} as any) || false;
  } catch {
    return false;
  }
}

/**
 * Gets the highest supported frame rate for smooth video
 */
function getOptimalFrameRate(): number {
  // Most smartphones support 30fps; some support 60fps
  // We'll request 60fps as ideal but accept lower if needed
  return 60;
}

/**
 * Builds optimized video constraints for handheld recording
 */
function buildOptimizedVideoConstraints(
  facingMode: 'user' | 'environment',
  enableStabilization: boolean,
  deviceId?: string | null,
): MediaTrackConstraints {
  const baseConstraints: any = {
    facingMode: { ideal: facingMode },
    // Handheld recording optimizations
    width: { ideal: 1920 },
    height: { ideal: 1080 },
    frameRate: { ideal: getOptimalFrameRate() },
    // Autofocus (continuous)
    focusMode: { ideal: 'continuous' },
    // Auto exposure (continuous)
    exposureMode: { ideal: 'continuous' },
    // Auto white balance
    whiteBalanceMode: { ideal: 'continuous' },
  };

  // Add device ID if specified
  if (deviceId) {
    baseConstraints.deviceId = { ideal: deviceId };
  }

  // Add video stabilization if enabled and supported
  if (enableStabilization && supportsVideoStabilization()) {
    baseConstraints.videoStabilization = { ideal: true };
  }

  return baseConstraints;
}

export async function requestCameraAccess() {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera access is not supported in this browser.');
  }

  return true;
}

export async function enumerateDevices(): Promise<CameraDevice[]> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) {
    return [];
  }

  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices
      .filter((device) => device.kind === 'videoinput')
      .map((device) => ({
        deviceId: device.deviceId,
        kind: device.kind,
        label: device.label || 'Camera',
      }));
  } catch (error) {
    console.warn('[Camera] Failed to enumerate devices:', error);
    return [];
  }
}

export async function createCameraEngine(
  options: CameraEngineOptions,
  onStateChange: (state: {
    status: 'idle' | 'requesting' | 'ready' | 'recording' | 'error';
    permission: 'idle' | 'granted' | 'denied' | 'unsupported';
    devices: CameraDevice[];
    activeDeviceId: string | null;
    stream: MediaStream | null;
    isFacingModeFront: boolean;
    error: string | null;
    stabilizationStatus?: 'active' | 'disabled' | 'unsupported';
  }) => void,
): Promise<CameraEngineHandle> {
  let stream: MediaStream | null = null;
  let activeDeviceId = options.deviceId ?? null;
  let isFacingModeFront = options.facingFront ?? true;
  let mediaRecorder: MediaRecorder | null = null;
  let recordedChunks: Blob[] = [];
  let enableStabilization = options.enableStabilization ?? true;
  let stabilizationStatus: 'active' | 'disabled' | 'unsupported' = 'unsupported';

  const setState = (patch: Partial<{
    status: 'idle' | 'requesting' | 'ready' | 'recording' | 'error';
    permission: 'idle' | 'granted' | 'denied' | 'unsupported';
    devices: CameraDevice[];
    activeDeviceId: string | null;
    stream: MediaStream | null;
    isFacingModeFront: boolean;
    error: string | null;
    stabilizationStatus?: 'active' | 'disabled' | 'unsupported';
  }>) => {
    onStateChange({
      status: 'idle',
      permission: 'idle',
      devices: [],
      activeDeviceId: null,
      stream: null,
      isFacingModeFront: true,
      error: null,
      stabilizationStatus: 'unsupported',
      ...patch,
    });
  };

  const applyOptimizedConstraints = async (videoTrack: MediaStreamTrack) => {
    try {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const facingMode = isFacingModeFront ? 'user' : 'environment';

      const optimizedConstraints = buildOptimizedVideoConstraints(
        facingMode,
        enableStabilization && isMobile,
        activeDeviceId ?? undefined,
      );

      console.log('[Camera] Applying optimized constraints:', optimizedConstraints);
      await videoTrack.applyConstraints(optimizedConstraints);

      // Check if stabilization was actually applied
      const settings = videoTrack.getSettings();
      const hasStabilization = (settings as any).videoStabilization === true;

      if (enableStabilization) {
        stabilizationStatus = hasStabilization ? 'active' : 'disabled';
        console.log(`[Camera] Video stabilization: ${stabilizationStatus}`);
      } else {
        stabilizationStatus = 'disabled';
      }

      if (supportsVideoStabilization() && !hasStabilization && enableStabilization) {
        console.warn('[Camera] Video stabilization requested but not available on this device');
      }
    } catch (err) {
      console.warn('[Camera] Could not apply optimized constraints:', err);
      stabilizationStatus = 'unsupported';
    }
  };

  const start = async () => {
    setState({ status: 'requesting', error: null });

    try {
      // Check if API is supported
      const isSupported = await requestCameraAccess();
      if (!isSupported) {
        setState({
          status: 'error',
          permission: 'unsupported',
          error: 'Camera access is not supported on this device.',
          stabilizationStatus: 'unsupported',
        });
        return;
      }

      // Enumerate devices first
      const devices = await enumerateDevices();
      setState({ devices });

      // For mobile, try environment camera first (back camera)
      // For desktop, try user camera first (front camera)
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const preferredFacing = isMobile && !isFacingModeFront ? 'environment' : isFacingModeFront ? 'user' : 'environment';

      const selectedDevice = resolveDefaultDevice(devices, isFacingModeFront);
      const resolvedDeviceId = activeDeviceId ?? selectedDevice?.deviceId ?? null;

      // Build initial constraints
      const constraints: MediaStreamConstraints = {
        video: resolvedDeviceId
          ? { deviceId: { ideal: resolvedDeviceId } }
          : { facingMode: { ideal: preferredFacing } },
        audio: true,
      };

      console.log('[Camera] Requesting access with constraints:', constraints);

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      console.log('[Camera] Stream acquired successfully');

      stream = mediaStream;
      const videoTracks = mediaStream.getVideoTracks();
      if (videoTracks.length === 0) {
        throw new Error('No video tracks in the acquired stream.');
      }

      const videoTrack = videoTracks[0]!;

      // Apply optimized constraints for handheld recording
      await applyOptimizedConstraints(videoTrack);

      if (!activeDeviceId && selectedDevice) {
        activeDeviceId = selectedDevice.deviceId;
      }

      setState({
        status: 'ready',
        permission: 'granted',
        devices,
        activeDeviceId,
        stream,
        isFacingModeFront,
        error: null,
        stabilizationStatus,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unable to start the camera.';
      console.error('[Camera] Error starting camera:', errorMessage, error);

      let permission: 'denied' | 'unsupported' = 'unsupported';
      if (error instanceof DOMException) {
        if (error.name === 'NotAllowedError') {
          permission = 'denied';
        } else if (error.name === 'NotFoundError' || error.name === 'NotReadableError') {
          permission = 'unsupported';
        }
      }

      setState({
        status: 'error',
        permission,
        error: errorMessage,
        stabilizationStatus: 'unsupported',
      });
    }
  };

  const stop = async () => {
    if (mediaRecorder?.state === 'recording') {
      await stopRecording();
    }

    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    mediaRecorder = null;
    recordedChunks = [];
    setState({ status: 'idle', stream: null, error: null });
  };

  const switchCamera = async () => {
    const nextFacing = !isFacingModeFront;
    isFacingModeFront = nextFacing;
    if (stream) {
      await stop();
      isFacingModeFront = nextFacing;
      await start();
    } else {
      setState({ isFacingModeFront: nextFacing });
    }
  };

  const setStabilization = async (enabled: boolean) => {
    enableStabilization = enabled;
    if (stream) {
      const videoTracks = stream.getVideoTracks();
      if (videoTracks.length > 0) {
        await applyOptimizedConstraints(videoTracks[0]!);
      }
    }
  };

  const capture = async (): Promise<CaptureItem | null> => {
    if (!stream) return null;

    const video = document.createElement('video');
    video.srcObject = stream;
    video.muted = true;
    video.playsInline = true;
    await video.play().catch(() => undefined);

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const context = canvas.getContext('2d');
    if (!context) return null;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((value) => resolve(value), 'image/jpeg', 0.92);
    });
    if (!blob) return null;

    const url = URL.createObjectURL(blob);
    const createdAt = new Date();
    return {
      id: crypto.randomUUID(),
      kind: 'photo',
      name: createCaptureName('photo', createdAt),
      url,
      createdAt: createdAt.toISOString(),
      thumbnailUrl: url,
    };
  };

  const startRecording = async () => {
    if (!stream) return;

    try {
      recordedChunks = [];

      // Use the best available codec with optimized settings
      let mimeType = 'video/webm';
      let options: MediaRecorderOptions = {};

      if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
        mimeType = 'video/webm;codecs=vp9';
      } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) {
        mimeType = 'video/webm;codecs=vp8';
      } else if (MediaRecorder.isTypeSupported('video/mp4')) {
        mimeType = 'video/mp4';
      }

      options = {
        mimeType,
        // Optimize bitrate for smooth handheld recording
        videoBitsPerSecond: 2500000, // 2.5 Mbps for good quality
      };

      console.log('[Camera] Starting recording with mimeType:', mimeType, 'and options:', options);

      mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) recordedChunks.push(event.data);
      };
      mediaRecorder.start();
      setState({ status: 'recording', stabilizationStatus });
    } catch (error) {
      console.error('[Camera] Recording error:', error);
      setState({ status: 'error', error: 'Unable to start recording.', stabilizationStatus });
    }
  };

  const stopRecording = async (): Promise<CaptureItem | null> => {
    if (!mediaRecorder || mediaRecorder.state === 'inactive') return null;

    await new Promise<void>((resolve) => {
      mediaRecorder!.onstop = () => resolve();
      mediaRecorder!.stop();
    });

    const blob = new Blob(recordedChunks, { type: mediaRecorder!.mimeType || 'video/webm' });
    const url = URL.createObjectURL(blob);
    const createdAt = new Date();
    const item: CaptureItem = {
      id: crypto.randomUUID(),
      kind: 'video',
      name: createCaptureName('video', createdAt),
      url,
      createdAt: createdAt.toISOString(),
      thumbnailUrl: url,
    };

    mediaRecorder = null;
    recordedChunks = [];
    setState({ status: 'ready', stabilizationStatus });
    return item;
  };

  return { start, stop, switchCamera, capture, startRecording, stopRecording, setStabilization };
}
