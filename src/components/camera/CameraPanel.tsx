import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button, Card, CardDescription, CardHeader, CardTitle, ViewfinderFrame } from '@/components/ui';
import { useCameraStore } from '@/camera';
import { createCameraEngine, type CameraEngineHandle } from '@/camera/engine';
import { useTranslation } from '@/hooks/useTranslation';
import { FocusExposureControl } from './FocusExposureControl';
import type { CaptureItem } from '@/camera/types';

export function CameraPanel() {
  const { t } = useTranslation();
  const mode = useCameraStore((state) => state.mode);
  const status = useCameraStore((state) => state.status);
  const permission = useCameraStore((state) => state.permission);
  const devices = useCameraStore((state) => state.devices);
  const activeDeviceId = useCameraStore((state) => state.activeDeviceId);
  const stream = useCameraStore((state) => state.stream);
  const isFacingModeFront = useCameraStore((state) => state.isFacingModeFront);
  const error = useCameraStore((state) => state.error);
  const captures = useCameraStore((state) => state.captures);
  const setMode = useCameraStore((state) => state.setMode);
  const setStatus = useCameraStore((state) => state.setStatus);
  const setPermission = useCameraStore((state) => state.setPermission);
  const setDevices = useCameraStore((state) => state.setDevices);
  const setActiveDeviceId = useCameraStore((state) => state.setActiveDeviceId);
  const setStream = useCameraStore((state) => state.setStream);
  const setFacingMode = useCameraStore((state) => state.setFacingMode);
  const setError = useCameraStore((state) => state.setError);
  const addCapture = useCameraStore((state) => state.addCapture);

  const [engine, setEngine] = useState<CameraEngineHandle | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraPreviewRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeHandle: CameraEngineHandle | null = null;

    const init = async () => {
      const handle = await createCameraEngine(
        { mode, facingFront: isFacingModeFront },
        ({ status: nextStatus, permission: nextPermission, devices: nextDevices, activeDeviceId: nextDeviceId, stream: nextStream, isFacingModeFront: nextFacing, error: nextError }) => {
          if (cancelled) return;
          setStatus(nextStatus);
          setPermission(nextPermission);
          setDevices(nextDevices);
          setActiveDeviceId(nextDeviceId);
          setStream(nextStream);
          setFacingMode(nextFacing);
          setError(nextError);
        },
      );

      if (cancelled) {
        await handle.stop();
        return;
      }

      activeHandle = handle;
      setEngine(handle);
      await handle.start();
    };

    void init();

    return () => {
      cancelled = true;
      void activeHandle?.stop();
    };
  }, [mode, isFacingModeFront, setActiveDeviceId, setDevices, setError, setFacingMode, setPermission, setStatus, setStream]);

  useEffect(() => {
    if (!videoRef.current || !stream) return;
    videoRef.current.srcObject = stream;
  }, [stream]);

  const statusLabel = useMemo(() => {
    switch (status) {
      case 'requesting':
        return 'Requesting camera access';
      case 'ready':
        return 'Camera ready';
      case 'recording':
        return 'Recording';
      case 'error':
        return 'Camera unavailable';
      default:
        return 'Camera idle';
    }
  }, [status]);

  const permissionLabel = useMemo(() => {
    switch (permission) {
      case 'granted':
        return 'Access granted';
      case 'denied':
        return 'Access denied';
      case 'unsupported':
        return 'Unsupported device';
      default:
        return 'Awaiting access';
    }
  }, [permission]);

  const handlePrimaryAction = async () => {
    if (!engine) return;

    if (mode === 'video' && status === 'recording') {
      const capture = await engine.stopRecording();
      if (capture) {
        addCapture(capture);
      }
      return;
    }

    if (mode === 'video' && status === 'ready') {
      await engine.startRecording();
      return;
    }

    const capture = await engine.capture();
    if (capture) {
      addCapture(capture);
    }
  };

  const handleSwitchCamera = async () => {
    if (!engine) return;
    await engine.switchCamera();
  };

  const handleStop = async () => {
    if (!engine) return;
    await engine.stop();
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-[var(--color-text-primary)]">{t('nav.camera')}</h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Capture photos and videos with live camera access.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={mode === 'photo' ? 'primary' : 'secondary'} size="sm" onClick={() => setMode('photo')}>
            Photo
          </Button>
          <Button variant={mode === 'video' ? 'primary' : 'secondary'} size="sm" onClick={() => setMode('video')}>
            Video
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="relative min-h-[460px] overflow-hidden p-0">
          <div className="absolute inset-0 bg-[var(--color-surface-sunken)]" />
          <div ref={cameraPreviewRef} className="absolute inset-0">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              autoPlay
              playsInline
              muted
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <ViewfinderFrame active={status === 'ready' || status === 'recording'} className="p-4 md:p-8" />
            {/* Tap-to-Focus and Exposure Control */}
            {stream && (
              <FocusExposureControl
                containerRef={cameraPreviewRef}
                videoTrack={stream.getVideoTracks()[0] ?? null}
              />
            )}
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-paper-50">{statusLabel}</p>
                <p className="text-xs text-paper-200">{permissionLabel}</p>
              </div>
              <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-paper-50">
                {activeDeviceId ? devices.find((device) => device.deviceId === activeDeviceId)?.label ?? 'Camera' : 'Camera'}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" className="bg-white/10 text-paper-50 hover:bg-white/20" onClick={() => void handleSwitchCamera()}>
                Flip
              </Button>
              <Button variant="secondary" size="sm" className="bg-white/10 text-paper-50 hover:bg-white/20" onClick={() => void handleStop()}>
                Stop
              </Button>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Camera status</CardTitle>
              <CardDescription>{error ?? 'Your camera is ready to capture high-quality media.'}</CardDescription>
            </CardHeader>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm">
                <span className="text-[var(--color-text-secondary)]">Mode</span>
                <span className="font-medium text-[var(--color-text-primary)]">{mode === 'photo' ? 'Photo' : 'Video'}</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm">
                <span className="text-[var(--color-text-secondary)]">Devices</span>
                <span className="font-medium text-[var(--color-text-primary)]">{devices.length ? devices.length : 'No devices'}</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm">
                <span className="text-[var(--color-text-secondary)]">Status</span>
                <span className="font-medium text-[var(--color-text-primary)]">{statusLabel}</span>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Capture controls</CardTitle>
              <CardDescription>{mode === 'photo' ? 'Capture a still frame instantly.' : 'Record a short clip and stop when you are done.'}</CardDescription>
            </CardHeader>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => void handlePrimaryAction()}>
                {mode === 'photo' ? 'Capture' : status === 'recording' ? 'Stop recording' : 'Start recording'}
              </Button>
              <Button variant="secondary" onClick={() => void engine?.start()}>
                Start camera
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent captures</CardTitle>
          <CardDescription>Your latest photos and clips appear here for quick review.</CardDescription>
        </CardHeader>
        <AnimatePresence initial={false}>
          {captures.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {captures.map((capture: CaptureItem) => (
                <motion.div layout key={capture.id} className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <img src={capture.thumbnailUrl ?? capture.url} alt={capture.name} className="h-36 w-full object-cover" />
                  <div className="p-3">
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">{capture.name}</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">{capture.kind === 'photo' ? 'Photo' : 'Video'} • {new Date(capture.createdAt).toLocaleString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[var(--color-text-secondary)]">No captures yet. Start the camera and capture your first shot.</p>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
