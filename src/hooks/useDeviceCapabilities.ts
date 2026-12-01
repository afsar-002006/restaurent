import { useEffect, useState } from 'react';

interface DeviceCapabilities {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  isLowEndDevice: boolean;
  shouldSimplifyHeavyEffects: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [state, setState] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        prefersReducedMotion: false,
        isLowEndDevice: false,
        shouldSimplifyHeavyEffects: false,
      };
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 8;
    const mem = typeof navigator !== 'undefined' && 'deviceMemory' in navigator
      ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
      : 8;
    const isLowEndDevice = cores <= 4 || mem <= 4;

    return {
      isMobile,
      prefersReducedMotion,
      isLowEndDevice,
      shouldSimplifyHeavyEffects: prefersReducedMotion || (isMobile && isLowEndDevice),
    };
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isMobile = mobileQuery.matches;
      const prefersReducedMotion = motionQuery.matches;
      const cores = navigator.hardwareConcurrency || 8;
      const mem = 'deviceMemory' in navigator
        ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
        : 8;
      const isLowEndDevice = cores <= 4 || mem <= 4;

      setState({
        isMobile,
        prefersReducedMotion,
        isLowEndDevice,
        shouldSimplifyHeavyEffects: prefersReducedMotion || (isMobile && isLowEndDevice),
      });
    };

    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return state;
}
