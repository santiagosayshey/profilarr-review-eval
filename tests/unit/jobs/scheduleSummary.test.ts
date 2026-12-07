import { describe, expect, test } from 'vitest';
import { describeJobSchedule, describeSyncSchedule } from '#server/jobs/scheduleSummary.ts';

describe('scheduleSummary', () => {
	test('formats disabled and manual schedules', () => {
		expect(describeJobSchedule({ enabled: false, cron: '*/15 * * * *' })).toBe('Disabled');
		expect(describeJobSchedule({ enabled: true })).toBe('Manual only');
	});

	test('formats cron schedules with SQLite UTC timestamps', () => {
		expect(
			describeJobSchedule({
				enabled: true,
				cron: '0 */6 * * *',
				nextRunAt: '2026-06-01 12:00:00'
			})
		).toBe('Cron (0 */6 * * *), next at 2026-06-01T12:00:00.000Z');
	});

	test('formats minute and hour intervals', () => {
		expect(describeJobSchedule({ enabled: true, intervalMinutes: 1 })).toBe('Every 1 minute');
		expect(describeJobSchedule({ enabled: true, intervalMinutes: 30 })).toBe('Every 30 minutes');
		expect(describeJobSchedule({ enabled: true, intervalMinutes: 60 })).toBe('Every 1 hour');
		expect(describeJobSchedule({ enabled: true, intervalMinutes: 180 })).toBe('Every 3 hours');
	});

	test('prefixes section label for sync schedules', () => {
		expect(
			describeSyncSchedule('Quality Profiles', {
				enabled: true,
				intervalMinutes: 120
			})
		).toBe('Quality Profiles: Every 2 hours');
	});
});
