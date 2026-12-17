import { applyDecorators, SetMetadata } from '@nestjs/common';
import { SchedulerType } from '../enums/scheduler-type.enum.js';
import {
  SCHEDULER_NAME,
  SCHEDULER_TYPE,
  SCHEDULE_INTERVAL_OPTIONS,
} from '../schedule.constants.js';

/**
 * Schedules an interval (`setInterval`).
 * The delay is in milliseconds, at most 2147483647 (about 24.8 days), the
 * longest a Node timer can wait: a longer one fails at startup.
 * 
 * @publicApi
 */
export function Interval(timeout: number): MethodDecorator;
/**
 * Schedules an interval (`setInterval`).
 * The delay is in milliseconds, at most 2147483647 (about 24.8 days), the
 * longest a Node timer can wait: a longer one fails at startup.
 * 
 * @publicApi
 */
export function Interval(name: string, timeout: number): MethodDecorator;
/**
 * Schedules an interval (`setInterval`).
 * The delay is in milliseconds, at most 2147483647 (about 24.8 days), the
 * longest a Node timer can wait: a longer one fails at startup.
 * 
 * @publicApi
 */
export function Interval(
  nameOrTimeout: string | number,
  timeout?: number,
): MethodDecorator {
  const [name, intervalTimeout] =
    typeof nameOrTimeout === 'string'
      ? [nameOrTimeout, timeout]
      : [undefined, nameOrTimeout];

  return applyDecorators(
    SetMetadata(SCHEDULE_INTERVAL_OPTIONS, { timeout: intervalTimeout }),
    SetMetadata(SCHEDULER_NAME, name),
    SetMetadata(SCHEDULER_TYPE, SchedulerType.INTERVAL),
  );
}
