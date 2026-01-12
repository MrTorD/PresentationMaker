// eslint-disable-next-line @typescript-eslint/no-explicit-any
function debounce(fn: any, delay: number) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let timeoutId: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let lastArgs: any[];

  const debounced = (...args: any[]) => {
    lastArgs = args;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };

  debounced.flush = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      fn(...lastArgs);
      timeoutId = null;
    }
  };

  return debounced;
}

export default debounce;
