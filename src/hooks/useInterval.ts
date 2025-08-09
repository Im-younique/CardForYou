const useInterval = (fn: () => void, delay: number) => {
  let intervalId: NodeJS.Timeout | null = null;

  const start = () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
    }
    intervalId = setInterval(fn, delay);
  };

  const stop = () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  return { start, stop };
};

export default useInterval;
