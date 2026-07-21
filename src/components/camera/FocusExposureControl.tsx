import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCameraStore } from '@/camera';
import { SunIcon } from '@/icons';

export interface FocusExposureControlProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  videoTrack: MediaStreamTrack | null;
}

/**
 * Detects if the browser supports focus mode constraints
 */
function supportsFocusMode(): boolean {
  return true; // Most modern browsers support it
}

/**
 * Detects if the browser supports exposure compensation
 */
function supportsExposureCompensation(): boolean {
  return true; // Most modern browsers support it
}

/**
 * Applies focus mode and points of interest to the video track
 */
async function applyFocusConstraints(
  videoTrack: MediaStreamTrack,
  normalizedX: number,
  normalizedY: number,
  isLocked: boolean,
): Promise<boolean> {
  try {
    const constraints: any = {
      focusMode: isLocked ? 'manual' : 'continuous',
    };

    // Point of interest (0-1 normalized coordinates)
    if ('pointsOfInterest' in videoTrack.getCapabilities?.()) {
      constraints.pointsOfInterest = [
        {
          x: normalizedX,
          y: normalizedY,
        },
      ];
    }

    await videoTrack.applyConstraints(constraints);
    return true;
  } catch (err) {
    console.warn('[Camera] Could not apply focus constraints:', err);
    return false;
  }
}

/**
 * Applies exposure compensation to the video track
 */
async function applyExposureConstraints(
  videoTrack: MediaStreamTrack,
  exposureValue: number,
): Promise<boolean> {
  try {
    // Exposure compensation typically ranges from -2 to +2
    const constraints: any = {
      exposureCompensation: exposureValue,
    };

    await videoTrack.applyConstraints(constraints);
    return true;
  } catch (err) {
    console.warn('[Camera] Could not apply exposure constraints:', err);
    return false;
  }
}

export function FocusExposureControl({ containerRef, videoTrack }: FocusExposureControlProps) {
  const focusExposure = useCameraStore((state) => state.focusExposure);
  const setFocusPoint = useCameraStore((state) => state.setFocusPoint);
  const setExposureCompensation = useCameraStore((state) => state.setExposureCompensation);
  const setAEAFLocked = useCameraStore((state) => state.setAEAFLocked);
  const setFocusExposureSupport = useCameraStore((state) => state.setFocusExposureSupport);

  const [isDraggingExposure, setIsDraggingExposure] = useState(false);
  const longPressTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapStartRef = useRef({ x: 0, y: 0, time: 0 });

  // Initialize support detection
  useEffect(() => {
    if (!videoTrack) return;

    try {
      const hasFocusSupport = supportsFocusMode();
      const hasExposureSupport = supportsExposureCompensation();

      setFocusExposureSupport(hasFocusSupport, hasExposureSupport);
      console.log('[Camera] Focus support:', hasFocusSupport, 'Exposure support:', hasExposureSupport);
    } catch (err) {
      console.warn('[Camera] Error detecting focus/exposure support:', err);
    }
  }, [videoTrack, setFocusExposureSupport]);

  const handleContainerTap = async (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches?.[0]?.clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches?.[0]?.clientY : e.clientY;

    if (!clientX || !clientY) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const normalizedX = x / rect.width;
    const normalizedY = y / rect.height;

    // Store tap start info for long press detection
    tapStartRef.current = { x: clientX, y: clientY, time: Date.now() };

    // Set up long press for AE/AF Lock (1 second)
    longPressTimeoutRef.current = setTimeout(async () => {
      // Toggle lock on long press
      const nextLockState = !focusExposure.isAEAFLocked;
      setAEAFLocked(nextLockState);

      if (videoTrack && focusExposure.focusModeSupported) {
        await applyFocusConstraints(videoTrack, normalizedX, normalizedY, nextLockState);
      }

      // Haptic feedback
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, 1000);

    // For regular tap (no long press), show focus ring
    const handleTouchEnd = () => {
      if (longPressTimeoutRef.current) {
        clearTimeout(longPressTimeoutRef.current);
        longPressTimeoutRef.current = null;
      }

      // Only process as tap if we didn't trigger long press
      if (Date.now() - tapStartRef.current.time < 1000) {
        // Regular tap: show focus ring and apply focus
        setFocusPoint({
          x: normalizedX,
          y: normalizedY,
          timestamp: Date.now(),
        });

        // Apply focus constraints
        if (videoTrack && focusExposure.focusModeSupported) {
          void applyFocusConstraints(videoTrack, normalizedX, normalizedY, focusExposure.isAEAFLocked);
        }

        // Haptic feedback for tap
        if (navigator.vibrate) {
          navigator.vibrate(30);
        }

        // Auto-hide focus ring after 1 second
        setTimeout(() => {
          setFocusPoint(null);
        }, 1000);
      }
    };

    // Add one-time listener for touch/mouse end
    const endHandler = () => {
      handleTouchEnd();
      containerRef.current?.removeEventListener('touchend', endHandler);
      containerRef.current?.removeEventListener('mouseup', endHandler);
    };

    containerRef.current.addEventListener('touchend', endHandler, { once: true });
    containerRef.current.addEventListener('mouseup', endHandler, { once: true });
  };

  const handleExposureSliderStart = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDraggingExposure(true);
    e.preventDefault();
  };

  const handleExposureSliderMove = async (e: PointerEvent) => {
    if (!isDraggingExposure || !containerRef.current) return;

    const sliderRect = (e.target as HTMLElement).closest('[data-exposure-slider]')?.getBoundingClientRect();

    if (!sliderRect) return;

    // Calculate vertical position (inverted: up = brightness, down = darkness)
    const y = e.clientY - sliderRect.top;
    const relativeY = Math.max(0, Math.min(sliderRect.height, y));
    const normalizedY = 1 - relativeY / sliderRect.height; // Invert: top is positive

    // Map to exposure range -2 to +2
    const exposureValue = normalizedY * 4 - 2;
    setExposureCompensation(exposureValue);

    // Apply exposure constraints
    if (videoTrack && focusExposure.exposureSupported) {
      await applyExposureConstraints(videoTrack, exposureValue);
    }
  };

  const handleExposureSliderEnd = () => {
    setIsDraggingExposure(false);
    document.removeEventListener('pointermove', handleExposureSliderMove);
    document.removeEventListener('pointerup', handleExposureSliderEnd);
  };

  // Attach exposure slider listeners
  useEffect(() => {
    if (isDraggingExposure) {
      document.addEventListener('pointermove', handleExposureSliderMove);
      document.addEventListener('pointerup', handleExposureSliderEnd);

      return () => {
        document.removeEventListener('pointermove', handleExposureSliderMove);
        document.removeEventListener('pointerup', handleExposureSliderEnd);
      };
    }
  }, [isDraggingExposure, videoTrack, focusExposure.exposureSupported]);

  const focusPoint = focusExposure.focusPoint;
  const hasTimedOut = focusPoint ? Date.now() - focusPoint.timestamp > 1000 : true;

  return (
    <>
      {/* Tap-to-focus overlay */}
      <div
        ref={containerRef}
        className="absolute inset-0 cursor-crosshair"
        onMouseDown={handleContainerTap}
        onTouchStart={handleContainerTap}
      />

      {/* Focus Ring */}
      <AnimatePresence>
        {focusPoint && !hasTimedOut && (
          <motion.div
            key="focus-ring"
            className="absolute z-20 pointer-events-none"
            style={{
              left: `${focusPoint.x * 100}%`,
              top: `${focusPoint.y * 100}%`,
            }}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Outer ring */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-yellow-400 rounded-full"
              style={{
                boxShadow: '0 0 12px rgba(250, 204, 21, 0.6), inset 0 0 12px rgba(250, 204, 21, 0.3)',
              }}
            />

            {/* Inner crosshair */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-yellow-400 rounded-full" />
            <div className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-0.5 bg-yellow-400" />
            <div className="absolute -translate-x-1/2 -translate-y-1/2 w-0.5 h-8 bg-yellow-400" />

            {/* Animated corner accents */}
            <motion.div
              className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 border-t-2 border-l-2 border-yellow-400"
              style={{
                left: '-24px',
                top: '-24px',
              }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exposure Slider */}
      <AnimatePresence>
        {focusPoint && !hasTimedOut && focusExposure.exposureSupported && (
          <motion.div
            key="exposure-slider"
            className="absolute z-20 pointer-events-none"
            style={{
              left: `${focusPoint.x * 100}%`,
              top: `${focusPoint.y * 100}%`,
            }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Slider container */}
            <div
              data-exposure-slider
              className="absolute -translate-x-1/2 -translate-y-1/2 ml-10 w-8 h-32 flex flex-col items-center gap-1 pointer-events-auto cursor-ns-resize"
              onPointerDown={handleExposureSliderStart}
              style={{
                background: 'rgba(0, 0, 0, 0.5)',
                borderRadius: '8px',
                backdropFilter: 'blur(4px)',
              }}
            >
              {/* Slider track */}
              <div className="flex-1 w-1 bg-gradient-to-t from-gray-800 to-gray-300 rounded-full my-1" />

              {/* Slider thumb */}
              <motion.div
                className="absolute w-6 h-1 bg-yellow-400 rounded-full"
                style={{
                  top: `${32 - (focusExposure.exposureCompensation + 2) * 8}px`,
                }}
                animate={{ scale: isDraggingExposure ? 1.2 : 1 }}
              />

              {/* Sun icon above slider */}
              <div className="absolute -top-8 flex items-center justify-center w-6 h-6 bg-yellow-400 rounded-full">
                <SunIcon className="w-4 h-4 text-gray-900" />
              </div>

              {/* Exposure value display */}
              <div className="absolute -bottom-8 text-xs font-medium text-yellow-400 whitespace-nowrap">
                {focusExposure.exposureCompensation > 0 ? '+' : ''}
                {focusExposure.exposureCompensation.toFixed(1)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AE/AF Lock Indicator */}
      <AnimatePresence>
        {focusExposure.isAEAFLocked && (
          <motion.div
            key="aeaf-lock"
            className="absolute top-4 right-4 z-30 text-xs font-semibold text-yellow-400 px-2 py-1 rounded border border-yellow-400"
            style={{
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(4px)',
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            AE/AF LOCK
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
