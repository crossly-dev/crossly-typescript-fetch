export interface WorldStaffPostingResponseDataRecurrence {
	freq: WorldStaffPostingResponseDataRecurrenceFreqEnum;
	/** 0 = Sunday ... 6 = Saturday, in the posting's timezone. */
	days?: Array<number> | null;
	/** Last day (YYYY-MM-DD, inclusive, in the posting's timezone). */
	until?: string | null;
	/** Or: stop after this many shifts. */
	count?: number | null;
}
export enum WorldStaffPostingResponseDataRecurrenceFreqEnum {
	Weekly = 'weekly',
	None = 'none'
}
export function WorldStaffPostingResponseDataRecurrenceFromJSON(json: any): WorldStaffPostingResponseDataRecurrence {
	return WorldStaffPostingResponseDataRecurrenceFromJSONTyped(json, false);
}
export function WorldStaffPostingResponseDataRecurrenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataRecurrence {
	if (json == null) return json;
	return {
		'freq': json['freq'],
		'days': json['days'] ?? undefined,
		'until': json['until'] ?? undefined,
		'count': json['count'] ?? undefined,
	};
}
export function WorldStaffPostingResponseDataRecurrenceToJSON(value?: WorldStaffPostingResponseDataRecurrence | null): any {
	if (value == null) return value;
	return {
		'freq': value.freq,
		'days': value.days,
		'until': value.until,
		'count': value.count,
	};
}
