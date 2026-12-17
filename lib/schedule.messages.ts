import { MAX_TIMER_DELAY } from './schedule.constants.js';

export const NO_SCHEDULER_FOUND = (schedulerName: string, name?: string) =>
  name
    ? `No ${schedulerName} was found with the given name (${name}). Check that you created one with a decorator or with the create API.`
    : `No ${schedulerName} was found. Check your configuration.`;

export const DUPLICATE_SCHEDULER = (schedulerName: string, name: string) =>
  `${schedulerName} with the given name (${name}) already exists. Ignored.`;

export const DELAY_TOO_LONG = (
  schedulerName: string,
  name: string,
  delay: number,
) =>
  `${schedulerName} with the given name (${name}) has a delay of ${delay}ms, longer than a timer can wait (${MAX_TIMER_DELAY}ms, about 24.8 days). Node.js would run it after 1ms instead.`;
