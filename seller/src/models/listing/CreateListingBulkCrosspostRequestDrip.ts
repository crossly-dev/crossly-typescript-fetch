export interface CreateListingBulkCrosspostRequestDrip {
	perDay: number;
	startAt: string;
	tz?: string;
	/** HH:MM times of the day in tz the day's listings spread across (shared listing-schedule.ts scheduleRunTimes). */
	times?: Array<string>;
}
export function CreateListingBulkCrosspostRequestDripFromJSON(json: any): CreateListingBulkCrosspostRequestDrip {
	return CreateListingBulkCrosspostRequestDripFromJSONTyped(json, false);
}
export function CreateListingBulkCrosspostRequestDripFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostRequestDrip {
	if (json == null) return json;
	return {
		'perDay': json['perDay'],
		'startAt': json['startAt'],
		'tz': json['tz'] ?? undefined,
		'times': json['times'] ?? undefined,
	};
}
export function CreateListingBulkCrosspostRequestDripToJSON(value?: CreateListingBulkCrosspostRequestDrip | null): any {
	if (value == null) return value;
	return {
		'perDay': value.perDay,
		'startAt': value.startAt,
		'tz': value.tz,
		'times': value.times,
	};
}
