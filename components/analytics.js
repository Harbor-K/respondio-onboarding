// Logs the measurement plan's events (README, Task 1) to the console with a timestamp,
// so a session can be timed and a reviewer can see where each event fires.
export const track = (event, props = {}) => {
  const time = new Date().toISOString();
  // eslint-disable-next-line no-console
  console.log(`[event] ${time} ${event}`, props);
};
