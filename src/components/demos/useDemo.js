import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Drives a demo as a sequence of steps.
 * - Advances with coarse timers (one React update per step, never per frame).
 * - Runs only while the demo is on screen and the tab is visible.
 * - Reduced motion: jumps straight to the final step; interactions still work.
 * `durations[i]` = ms spent on step i before moving on. After the last step it
 * holds for `hold` ms, then calls onCycle() and restarts.
 * Returns [rootRef, state] — put rootRef on <DemoRoot>.
 */
export const useDemo = ({ length, durations, hold = 2600, loop = true, paused = false, onCycle, debugStep } = {}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = usePrefersReducedMotion();
  const [tabVisible, setTabVisible] = useState(true);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const onCycleRef = useRef(onCycle);
  useEffect(() => {
    onCycleRef.current = onCycle;
  }, [onCycle]);

  useEffect(() => {
    const f = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, []);

  const active = inView && tabVisible;
  const last = length - 1;

  useEffect(() => {
    if (!active || reduced || paused || debugStep !== undefined) return undefined;
    const atEnd = step >= last;
    if (atEnd && !loop) return undefined;
    const wait = atEnd ? hold : (durations[step] ?? 1200);
    const id = setTimeout(() => {
      if (atEnd) {
        onCycleRef.current?.();
        setRun((r) => r + 1);
        setStep(0);
      } else {
        setStep((s) => s + 1);
      }
    }, wait);
    return () => clearTimeout(id);
  }, [active, reduced, paused, step, last, loop, hold, durations, debugStep]);

  const restart = () => {
    setRun((r) => r + 1);
    setStep(0);
  };

  const shown = debugStep !== undefined ? debugStep : reduced ? last : step;
  return [ref, { step: shown, active, run, restart, setStep, reduced }];
};

