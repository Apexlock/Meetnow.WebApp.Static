// Simulates network latency for mock services so loading states are visible.
const LATENCIES = [200, 400, 600] as const;

export function delay<T>(value: T): Promise<T> {
  const ms = LATENCIES[Math.floor(Math.random() * LATENCIES.length)];
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
