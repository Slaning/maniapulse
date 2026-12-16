import { useEffect, useState } from 'react';
import { watchClock } from '../lib/schedule';

export function useClock(renderedAt: number) {
  const [now, setNow] = useState(renderedAt);
  useEffect(() => watchClock(setNow), []);
  return now;
}
