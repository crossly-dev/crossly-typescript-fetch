export interface CreateWorldStaffPostingRequestRecurrence {
	freq: CreateWorldStaffPostingRequestRecurrenceFreqEnum;
	days?: Array<number>;
	until?: string | null;
	count?: number | null;
}
export enum CreateWorldStaffPostingRequestRecurrenceFreqEnum {
	Weekly = 'weekly',
	None = 'none'
}
export function CreateWorldStaffPostingRequestRecurrenceFromJSON(json: any): CreateWorldStaffPostingRequestRecurrence {
	return CreateWorldStaffPostingRequestRecurrenceFromJSONTyped(json, false);
}
export function CreateWorldStaffPostingRequestRecurrenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestRecurrence {
	if (json == null) return json;
	return {
		'freq': json['freq'],
		'days': json['days'] ?? undefined,
		'until': json['until'] ?? undefined,
		'count': json['count'] ?? undefined,
	};
}
export function CreateWorldStaffPostingRequestRecurrenceToJSON(value?: CreateWorldStaffPostingRequestRecurrence | null): any {
	if (value == null) return value;
	return {
		'freq': value.freq,
		'days': value.days,
		'until': value.until,
		'count': value.count,
	};
}
