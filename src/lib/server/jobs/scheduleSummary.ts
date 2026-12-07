export interface ScheduleSummaryInput {
	enabled: boolean;
	cron?: string | null;
	intervalMinutes?: number | null;
	nextRunAt?: string | null;
}

export function describeJobSchedule(input: ScheduleSummaryInput): string {
	let result = '';
	if (input.enabled) {
		if (input.cron && input.cron.trim().length > 0) {
			const trimmedCron = input.cron.trim();
			if (input.nextRunAt && input.nextRunAt.trim().length > 0) {
				const raw = input.nextRunAt.trim();
				const iso =
					/[+-]\d{2}:\d{2}$/.test(raw) || raw.endsWith('Z')
						? raw
						: raw.replace(' ', 'T') + 'Z';
				const parsed = new Date(iso);
				if (!Number.isNaN(parsed.getTime())) {
					result = `Cron (${trimmedCron}), next at ${parsed.toISOString()}`;
				} else {
					result = `Cron (${trimmedCron})`;
				}
			} else {
				result = `Cron (${trimmedCron})`;
			}
		} else {
			if (
				typeof input.intervalMinutes === 'number' &&
				Number.isFinite(input.intervalMinutes) &&
				input.intervalMinutes > 0
			) {
				if (input.intervalMinutes >= 60 && input.intervalMinutes % 60 === 0) {
					const hours = input.intervalMinutes / 60;
					const unit = hours === 1 ? 'hour' : 'hours';
					result = `Every ${hours} ${unit}`;
				} else {
					const unit = input.intervalMinutes === 1 ? 'minute' : 'minutes';
					result = `Every ${input.intervalMinutes} ${unit}`;
				}
			} else {
				result = 'Manual only';
			}
		}
	} else {
		result = 'Disabled';
	}
	return result;
}

export function describeSyncSchedule(
	sectionLabel: string,
	input: ScheduleSummaryInput
): string {
	let detail = '';
	if (input.enabled) {
		if (input.cron && input.cron.trim().length > 0) {
			const trimmedCron = input.cron.trim();
			if (input.nextRunAt && input.nextRunAt.trim().length > 0) {
				const raw = input.nextRunAt.trim();
				const iso =
					/[+-]\d{2}:\d{2}$/.test(raw) || raw.endsWith('Z')
						? raw
						: raw.replace(' ', 'T') + 'Z';
				const parsed = new Date(iso);
				if (!Number.isNaN(parsed.getTime())) {
					detail = `Cron (${trimmedCron}), next at ${parsed.toISOString()}`;
				} else {
					detail = `Cron (${trimmedCron})`;
				}
			} else {
				detail = `Cron (${trimmedCron})`;
			}
		} else {
			if (
				typeof input.intervalMinutes === 'number' &&
				Number.isFinite(input.intervalMinutes) &&
				input.intervalMinutes > 0
			) {
				if (input.intervalMinutes >= 60 && input.intervalMinutes % 60 === 0) {
					const hours = input.intervalMinutes / 60;
					const unit = hours === 1 ? 'hour' : 'hours';
					detail = `Every ${hours} ${unit}`;
				} else {
					const unit = input.intervalMinutes === 1 ? 'minute' : 'minutes';
					detail = `Every ${input.intervalMinutes} ${unit}`;
				}
			} else {
				detail = 'Manual only';
			}
		}
	} else {
		detail = 'Disabled';
	}
	return `${sectionLabel}: ${detail}`;
}
