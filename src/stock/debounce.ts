function debounce(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fn: any,
  delay: number,
  onStatusChange?: (isPending: boolean) => void,
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let timeoutId: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let lastArgs: any[];

  const debounced = (...args: any[]) => {
    lastArgs = args;
    clearTimeout(timeoutId);
    if (onStatusChange) onStatusChange(true);
    timeoutId = setTimeout(() => {
      if (onStatusChange) onStatusChange(false);
      fn(...args);
    }, delay);
  };

  debounced.flush = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      fn(...lastArgs);
      timeoutId = null;
      if (onStatusChange) onStatusChange(false);
    }
  };

  return debounced;
}

export default debounce;
