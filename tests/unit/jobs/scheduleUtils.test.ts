import { describe, expect, test } from 'vitest';
import { calculateCooldownUntil, calculateNextRunFromMinutes } from '#server/jobs/scheduleUtils.ts';

describe('scheduleUtils timestamp guards', () => {
	test('calculateNextRunFromMinutes adds minutes to valid SQLite UTC timestamps', () => {
		expect(calculateNextRunFromMinutes('2026-06-01 12:00:00', 30)).toBe(
			'2026-06-01T12:30:00.000Z'
		);
	});

	test('calculateNextRunFromMinutes falls back to a valid ISO timestamp on invalid input', () => {
		const fromBadDate = calculateNextRunFromMinutes('not-a-timestamp', 15);
		expect(Number.isNaN(Date.parse(fromBadDate))).toBe(false);

		const fromNonFinite = calculateNextRunFromMinutes('2026-06-01 12:00:00', Number.NaN);
		expect(Number.isNaN(Date.parse(fromNonFinite))).toBe(false);
	});

	test('calculateCooldownUntil adds minutes and returns null on invalid input', () => {
		expect(calculateCooldownUntil('2026-06-01 12:00:00', 45)).toBe('2026-06-01T12:45:00.000Z');
		expect(calculateCooldownUntil('not-a-timestamp', 45)).toBeNull();
		expect(calculateCooldownUntil('2026-06-01 12:00:00', Number.POSITIVE_INFINITY)).toBeNull();
	});
});
