import type { CameraDevice } from './types';

export function resolveDefaultDevice(devices: CameraDevice[], facingFront: boolean) {
  const videoDevices = devices.filter((device) => device.kind === 'videoinput');
  if (!videoDevices.length) return null;

  const preferFront = videoDevices.find((device) => /front|user/i.test(device.label));
  const preferRear = videoDevices.find((device) => /back|environment|rear/i.test(device.label));

  if (facingFront) {
    return preferFront ?? preferRear ?? videoDevices[0] ?? null;
  }

  return preferRear ?? preferFront ?? videoDevices[0] ?? null;
}

export function createCaptureName(mode: 'photo' | 'video', createdAt: Date) {
  const suffix = mode === 'photo' ? 'photo' : 'video';
  const stamp = createdAt.toISOString().replace(/[:.]/g, '-');
  return `${suffix}-${stamp}`;
}
